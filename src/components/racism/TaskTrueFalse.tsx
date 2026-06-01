import { useState } from 'react';
import { TRUE_FALSE } from '../../data/racism';
import { ArrowRight, AlertCircle } from 'lucide-react';
import { PageResult } from '../../types';

interface Props { onNext: (result: PageResult) => void; }

export default function TaskTrueFalse({ onNext }: Props) {
  const [answers, setAnswers] = useState<Record<number, boolean | null>>({});
  const [showWarning, setShowWarning] = useState(false);

  const toggleTF = (id: number, val: boolean) => {
    setAnswers(prev => ({ ...prev, [id]: prev[id] === val ? null : val }));
    setShowWarning(false);
  };

  const answeredCount = TRUE_FALSE.filter(item => answers[item.id] !== undefined && answers[item.id] !== null).length;
  const allDone = answeredCount === TRUE_FALSE.length;

  const handleNext = () => {
    if (!allDone) { setShowWarning(true); return; }
    onNext({ label: 'True or False', answered: answeredCount, total: TRUE_FALSE.length });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-12 animate-in slide-in-from-bottom duration-500 pb-12">
      <section className="bg-indigo-950 rounded-[2rem] p-10 text-white shadow-2xl border-t-8 border-yellow-400">
        <div className="flex items-center gap-4 mb-10">
          <div className="w-14 h-14 bg-yellow-400 rounded-2xl flex items-center justify-center text-indigo-900 font-black text-2xl shadow-lg rotate-3">2</div>
          <div>
            <h2 className="text-3xl font-black tracking-tight leading-none uppercase">True or False?</h2>
            <p className="text-indigo-300 font-bold text-sm mt-2">Read the article and decide if the statements are true or false.</p>
          </div>
          <div className="ml-auto text-right">
            <span className="text-indigo-400 text-xs font-black uppercase tracking-widest block">Answered</span>
            <span className="text-3xl font-black text-white">{answeredCount}<span className="text-indigo-400">/{TRUE_FALSE.length}</span></span>
          </div>
        </div>
        <div className="grid gap-6">
          {TRUE_FALSE.map((item) => (
            <div key={item.id} className="space-y-4 bg-white/5 p-6 rounded-[2rem] border border-white/10 hover:bg-white/10 transition-all">
              <p className="text-lg font-bold text-indigo-50 flex gap-4">
                <span className="text-yellow-400 shrink-0 font-black">{item.id}.</span>{item.text}
              </p>
              <div className="flex gap-3">
                <button onClick={() => toggleTF(item.id, true)} className={`flex-1 py-4 rounded-2xl font-black text-sm transition-all ${answers[item.id] === true ? "bg-emerald-500 text-white shadow-[0_4px_0_#065f46]" : "bg-white/5 text-white hover:bg-white/20 border border-white/10"}`}>TRUE</button>
                <button onClick={() => toggleTF(item.id, false)} className={`flex-1 py-4 rounded-2xl font-black text-sm transition-all ${answers[item.id] === false ? "bg-rose-500 text-white shadow-[0_4px_0_#9f1239]" : "bg-white/5 text-white hover:bg-white/20 border border-white/10"}`}>FALSE</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {showWarning && (
        <div className="flex items-center gap-3 bg-amber-50 border-4 border-amber-300 rounded-2xl p-5 text-amber-800 font-black">
          <AlertCircle size={22} className="shrink-0" />
          Answer all {TRUE_FALSE.length} statements before continuing. ({TRUE_FALSE.length - answeredCount} remaining)
        </div>
      )}

      <button onClick={handleNext} className={`w-full py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all ${allDone ? "bg-indigo-950 text-white shadow-[0_4px_0_#facc15] hover:translate-y-1 hover:shadow-none" : "bg-slate-200 text-slate-400 cursor-not-allowed"}`}>
        Next: Quiz <ArrowRight size={22} />
      </button>
    </div>
  );
}
