import { useState } from 'react';
import { TRUE_FALSE } from '../../data/japan';
import { ArrowRight, CheckCircle2, XCircle, AlertTriangle, BookOpen } from 'lucide-react';
import { PageResult } from '../../types';

const MIN_CORRECT = 6;
interface Props { onNext: (result: PageResult) => void; }

export default function TaskTrueFalse({ onNext }: Props) {
  const [answers, setAnswers] = useState<Record<number, boolean | null>>({});
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const toggleTF = (id: number, val: boolean) => {
    if (checked && score >= MIN_CORRECT) return; // locked after passing
    setAnswers(prev => ({ ...prev, [id]: prev[id] === val ? null : val }));
    if (checked) { setChecked(false); } // reset check when editing
  };

  const answeredCount = TRUE_FALSE.filter(item => answers[item.id] !== undefined && answers[item.id] !== null).length;
  const allFilled = answeredCount === TRUE_FALSE.length;

  const handleCheck = () => {
    const correct = TRUE_FALSE.filter(item => answers[item.id] === item.isTrue).length;
    setScore(correct);
    setChecked(true);
  };

  const passed = checked && score >= MIN_CORRECT;

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in slide-in-from-bottom duration-500 pb-12">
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
          {TRUE_FALSE.map((item) => {
            const answer = answers[item.id];
            const isCorrect = answer === item.isTrue;
            const showResult = passed; // only show correct/wrong after passing

            return (
              <div
                key={item.id}
                className={`space-y-4 p-6 rounded-[2rem] border transition-all ${
                  showResult
                    ? isCorrect
                      ? 'bg-emerald-900/40 border-emerald-500/40'
                      : 'bg-rose-900/40 border-rose-500/40'
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
              >
                <div className="flex items-start gap-3">
                  {showResult && (
                    <span className="shrink-0 mt-0.5">
                      {isCorrect
                        ? <CheckCircle2 size={20} className="text-emerald-400" />
                        : <XCircle size={20} className="text-rose-400" />}
                    </span>
                  )}
                  <p className="text-lg font-bold text-indigo-50 flex gap-4 flex-1">
                    <span className="text-yellow-400 shrink-0 font-black">{item.id}.</span>
                    {item.text}
                  </p>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => toggleTF(item.id, true)}
                    className={`flex-1 py-4 rounded-2xl font-black text-sm transition-all ${
                      answer === true
                        ? 'bg-emerald-500 text-white shadow-[0_4px_0_#065f46]'
                        : 'bg-white/5 text-white hover:bg-white/20 border border-white/10'
                    }`}
                  >TRUE</button>
                  <button
                    onClick={() => toggleTF(item.id, false)}
                    className={`flex-1 py-4 rounded-2xl font-black text-sm transition-all ${
                      answer === false
                        ? 'bg-rose-500 text-white shadow-[0_4px_0_#9f1239]'
                        : 'bg-white/5 text-white hover:bg-white/20 border border-white/10'
                    }`}
                  >FALSE</button>
                </div>

                {/* Show explanation only after passing, and only for wrong answers */}
                {showResult && !isCorrect && (
                  <div className="bg-white/10 rounded-2xl p-4 space-y-2 border border-white/10">
                    <p className="text-rose-200 font-bold text-sm">{item.explanation}</p>
                    <div className="flex items-center gap-2 text-yellow-300 text-xs font-black uppercase tracking-widest">
                      <BookOpen size={14} />
                      <span>{item.hint}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Feedback after checking */}
      {checked && !passed && (
        <div className="flex items-start gap-4 bg-amber-50 border-4 border-amber-300 rounded-2xl p-6">
          <AlertTriangle size={24} className="text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-black text-amber-900 text-lg">You got {score} out of {TRUE_FALSE.length}.</p>
            <p className="text-amber-800 font-bold mt-1">You need at least {MIN_CORRECT} correct. Read the text again and try once more.</p>
          </div>
        </div>
      )}

      {passed && (
        <div className="flex items-start gap-4 bg-emerald-50 border-4 border-emerald-300 rounded-2xl p-6">
          <CheckCircle2 size={24} className="text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-black text-emerald-900 text-lg">Well done! You got {score} out of {TRUE_FALSE.length} correct.</p>
            {score < TRUE_FALSE.length && <p className="text-emerald-700 font-bold mt-1">Check the highlighted statements above to see where you went wrong.</p>}
          </div>
        </div>
      )}

      {/* Check button — only when all filled and not yet passed */}
      {!passed && (
        <button
          onClick={handleCheck}
          disabled={!allFilled}
          className={`w-full py-5 rounded-2xl font-black text-xl transition-all ${
            allFilled
              ? 'bg-yellow-400 text-indigo-950 shadow-[0_4px_0_#ca8a04] hover:translate-y-1 hover:shadow-none'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
        >
          {allFilled ? 'Check my answers' : `Answer all ${TRUE_FALSE.length} statements first (${TRUE_FALSE.length - answeredCount} remaining)`}
        </button>
      )}

      {/* Next button — only after passing */}
      {passed && (
        <button
          onClick={() => onNext({ label: 'True or False', score, total: TRUE_FALSE.length })}
          className="w-full py-5 bg-indigo-950 text-white rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-[0_4px_0_#facc15] hover:translate-y-1 hover:shadow-none transition-all"
        >
          Next: Questions
          <ArrowRight size={22} />
        </button>
      )}
    </div>
  );
}
