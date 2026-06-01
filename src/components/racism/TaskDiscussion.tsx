import { useState } from 'react';
import { DISCUSSION_QUESTIONS } from '../../data/racism';
import { MessageSquareText, ArrowRight, AlertCircle } from 'lucide-react';
import { PageResult } from '../../types';

const MIN_ANSWERED = 3;
interface Props { onNext: (result: PageResult) => void; }

export default function TaskDiscussion({ onNext }: Props) {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showWarning, setShowWarning] = useState(false);

  const answeredCount = DISCUSSION_QUESTIONS.filter((_, i) => (answers[i] || '').trim().length > 0).length;
  const canProceed = answeredCount >= MIN_ANSWERED;

  const handleNext = () => {
    if (!canProceed) { setShowWarning(true); return; }
    onNext({ label: 'Discussion', answered: answeredCount, total: DISCUSSION_QUESTIONS.length });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in slide-in-from-right duration-500 pb-12">
      <section className="vibrant-card p-12 bg-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-bl-[10rem] -mr-20 -mt-20 z-0 opacity-50" />
        <div className="relative z-10">
          <div className="flex items-center gap-6 mb-12 border-b-8 border-indigo-50 pb-8">
            <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center text-indigo-950 font-black text-3xl shadow-xl rotate-[-5deg]">4</div>
            <div>
              <h2 className="text-4xl font-black text-indigo-950 uppercase tracking-tight">Discussion Questions</h2>
              <p className="text-indigo-400 font-bold text-sm mt-3 uppercase tracking-widest">Answer at least {MIN_ANSWERED} questions in English.</p>
            </div>
            <div className="ml-auto text-right">
              <span className="text-indigo-300 text-xs font-black uppercase tracking-widest block">Answered</span>
              <span className={`text-3xl font-black ${canProceed ? 'text-emerald-600' : 'text-indigo-950'}`}>{answeredCount}<span className="text-indigo-300">/{DISCUSSION_QUESTIONS.length}</span></span>
            </div>
          </div>
          <div className="space-y-10">
            {DISCUSSION_QUESTIONS.map((q, i) => (
              <div key={i} className="space-y-4 group">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 shadow-md transition-all ${(answers[i] || '').trim().length > 0 ? 'bg-emerald-500 text-white' : 'bg-indigo-600 text-white group-hover:scale-110'}`}>
                    {String.fromCharCode(97 + i).toUpperCase()}
                  </div>
                  <label className="text-indigo-950 font-black text-2xl leading-tight uppercase tracking-tight pt-1">{q}</label>
                </div>
                <textarea
                  value={answers[i] || ""}
                  onChange={(e) => { setAnswers({ ...answers, [i]: e.target.value }); setShowWarning(false); }}
                  className="w-full bg-slate-50 border-4 border-indigo-50 rounded-[2rem] p-8 text-xl font-medium text-indigo-950 placeholder:text-slate-200 min-h-[160px] focus:outline-none focus:border-indigo-400 focus:bg-white transition-all shadow-inner"
                  placeholder="Type your answer here..."
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {showWarning && (
        <div className="flex items-center gap-3 bg-amber-50 border-4 border-amber-300 rounded-2xl p-5 text-amber-800 font-black">
          <AlertCircle size={22} className="shrink-0" />
          Answer at least {MIN_ANSWERED} questions before continuing. ({MIN_ANSWERED - answeredCount} more needed)
        </div>
      )}

      <button onClick={handleNext} className={`w-full py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all ${canProceed ? "bg-indigo-950 text-white shadow-[0_4px_0_#facc15] hover:translate-y-1 hover:shadow-none" : "bg-slate-200 text-slate-400 cursor-not-allowed"}`}>
        Next: Ranking Task <ArrowRight size={22} />
      </button>
    </div>
  );
}
