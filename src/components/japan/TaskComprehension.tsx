import { useState } from 'react';
import { COMPREHENSION_QUESTIONS } from '../../data/japan';
import { HelpCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { PageResult } from '../../types';

interface Props { onNext: (result: PageResult) => void; }

export default function TaskComprehension({ onNext }: Props) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showWarning, setShowWarning] = useState(false);

  const answeredCount = COMPREHENSION_QUESTIONS.filter(q => (answers[q.id] || '').trim().length > 0).length;
  const allDone = answeredCount === COMPREHENSION_QUESTIONS.length;

  const handleNext = () => {
    if (!allDone) { setShowWarning(true); return; }
    onNext({ label: 'Questions', answered: answeredCount, total: COMPREHENSION_QUESTIONS.length });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500 pb-12">
      <section className="vibrant-card p-12 bg-white shadow-2xl">
        <div className="flex items-center gap-5 mb-12 pb-8 border-b-8 border-indigo-50">
          <div className="w-16 h-16 bg-indigo-600 rounded-[2rem] flex items-center justify-center text-white rotate-[-5deg] shadow-xl"><HelpCircle size={32} /></div>
          <div>
            <h2 className="text-4xl font-black text-indigo-950 tracking-tight leading-none uppercase">Questions</h2>
            <p className="text-slate-400 font-black text-xs uppercase tracking-[0.3em] mt-3 italic">Answer the questions in English.</p>
          </div>
          <div className="ml-auto text-right">
            <span className="text-indigo-300 text-xs font-black uppercase tracking-widest block">Answered</span>
            <span className="text-3xl font-black text-indigo-950">{answeredCount}<span className="text-indigo-300">/{COMPREHENSION_QUESTIONS.length}</span></span>
          </div>
        </div>
        <div className="space-y-12">
          {COMPREHENSION_QUESTIONS.map((q) => (
            <div key={q.id} className="space-y-4 relative">
              <div className="absolute -left-6 top-1 w-1 h-full bg-indigo-100 rounded-full" />
              <label className="block text-indigo-950 font-black text-2xl tracking-tight leading-tight">
                <span className="text-indigo-300 mr-3 italic">Q{q.id}.</span>{q.text}
              </label>
              <textarea
                value={answers[q.id] || ""}
                onChange={(e) => { setAnswers({ ...answers, [q.id]: e.target.value }); setShowWarning(false); }}
                className="w-full bg-slate-50 border-4 border-indigo-50 rounded-[2rem] p-8 text-xl font-medium text-indigo-950 placeholder:text-slate-200 min-h-[140px] focus:outline-none focus:border-indigo-200 focus:bg-white transition-all shadow-inner"
                placeholder="Write your answer here..."
              />
            </div>
          ))}
        </div>
      </section>

      {showWarning && (
        <div className="flex items-center gap-3 bg-amber-50 border-4 border-amber-300 rounded-2xl p-5 text-amber-800 font-black">
          <AlertCircle size={22} className="shrink-0" />
          Answer all {COMPREHENSION_QUESTIONS.length} questions before continuing. ({COMPREHENSION_QUESTIONS.length - answeredCount} remaining)
        </div>
      )}

      <button onClick={handleNext} className={`w-full py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all ${allDone ? "bg-indigo-950 text-white shadow-[0_4px_0_#facc15] hover:translate-y-1 hover:shadow-none" : "bg-slate-200 text-slate-400 cursor-not-allowed"}`}>
        Next: Discussion <ArrowRight size={22} />
      </button>
    </div>
  );
}
