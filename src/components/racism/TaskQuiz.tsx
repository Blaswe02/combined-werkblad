import { useState } from 'react';
import { QUIZ_QUESTIONS } from '../../data/racism';
import { CheckCircle2, XCircle, ArrowRight, AlertCircle } from 'lucide-react';
import { PageResult } from '../../types';

interface Props { onNext: (result: PageResult) => void; }

export default function TaskQuiz({ onNext }: Props) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showWarning, setShowWarning] = useState(false);

  const question = QUIZ_QUESTIONS[currentIdx];
  const selectedIdx = answers[currentIdx] ?? null;
  const isAnswered = selectedIdx !== null;

  const handleAnswer = (idx: number) => {
    if (isAnswered) return;
    setAnswers(prev => ({ ...prev, [currentIdx]: idx }));
  };

  const answeredCount = Object.keys(answers).length;
  const allDone = answeredCount === QUIZ_QUESTIONS.length;

  const score = Object.entries(answers).reduce((acc, [idx, ansIdx]) =>
    acc + (ansIdx === QUIZ_QUESTIONS[parseInt(idx)].correctAnswer ? 1 : 0), 0);

  const handleNext = () => {
    if (!allDone) { setShowWarning(true); return; }
    onNext({ label: 'Quiz', score, total: QUIZ_QUESTIONS.length });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500 pb-12">
      <section className="vibrant-card p-12 bg-white shadow-2xl">
        <div className="flex items-center gap-5 mb-10 pb-8 border-b-8 border-indigo-50">
          <div className="w-14 h-14 bg-rose-500 rounded-[2rem] flex items-center justify-center text-white font-black text-2xl shadow-xl rotate-[-3deg]">3</div>
          <div>
            <h2 className="text-4xl font-black text-indigo-950 tracking-tight leading-none uppercase">Quiz</h2>
            <p className="text-slate-400 font-black text-xs uppercase tracking-[0.3em] mt-3 italic">Choose the correct answer.</p>
          </div>
          <div className="ml-auto text-right">
            <span className="text-indigo-300 font-black text-xs uppercase tracking-widest block">Question</span>
            <span className="text-3xl font-black text-indigo-950">{currentIdx + 1}<span className="text-indigo-300">/{QUIZ_QUESTIONS.length}</span></span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {QUIZ_QUESTIONS.map((_, idx) => {
            const ans = answers[idx];
            const isCurrent = idx === currentIdx;
            const isCorrect = ans !== undefined && ans === QUIZ_QUESTIONS[idx].correctAnswer;
            const isWrong = ans !== undefined && ans !== QUIZ_QUESTIONS[idx].correctAnswer;
            return (
              <button key={idx} onClick={() => setCurrentIdx(idx)}
                className={`w-10 h-10 rounded-full border-4 font-black text-sm transition-all ${isCurrent ? "border-indigo-900 bg-indigo-900 text-white scale-110" : isCorrect ? "border-emerald-500 bg-emerald-50 text-emerald-600" : isWrong ? "border-rose-500 bg-rose-50 text-rose-600" : "border-indigo-100 bg-white text-indigo-300 hover:border-indigo-300"}`}>
                {idx + 1}
              </button>
            );
          })}
        </div>

        <h3 className="text-2xl font-black text-indigo-950 leading-tight mb-8">{question.question}</h3>

        <div className="space-y-4">
          {question.options.map((option, idx) => {
            const isCorrectAnswer = idx === question.correctAnswer;
            const isSelected = idx === selectedIdx;
            let cls = "w-full text-left p-5 rounded-2xl border-4 font-bold text-lg transition-all flex items-center justify-between ";
            if (!isAnswered) cls += "border-indigo-100 bg-slate-50 hover:border-indigo-300 hover:bg-indigo-50 text-indigo-950";
            else if (isCorrectAnswer) cls += "border-emerald-400 bg-emerald-50 text-emerald-800";
            else if (isSelected) cls += "border-rose-400 bg-rose-50 text-rose-800";
            else cls += "border-indigo-50 bg-slate-50 text-slate-300";
            return (
              <button key={idx} disabled={isAnswered} onClick={() => handleAnswer(idx)} className={cls}>
                <span>{option}</span>
                {isAnswered && isCorrectAnswer && <CheckCircle2 className="text-emerald-500 shrink-0" size={24} />}
                {isAnswered && isSelected && !isCorrectAnswer && <XCircle className="text-rose-500 shrink-0" size={24} />}
              </button>
            );
          })}
        </div>

        {isAnswered && (
          <div className="mt-8 p-6 bg-indigo-50 rounded-[2rem] border-4 border-indigo-100 space-y-4">
            <p className="font-black text-indigo-900 text-sm uppercase tracking-widest">Explanation:</p>
            <p className="text-indigo-800 font-bold leading-relaxed">{question.explanation}</p>
            {currentIdx + 1 < QUIZ_QUESTIONS.length && (
              <button onClick={() => setCurrentIdx(i => i + 1)} className="mt-4 w-full py-3 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-colors">
                Next question →
              </button>
            )}
          </div>
        )}
      </section>

      {allDone && (
        <div className="vibrant-card p-6 bg-white flex items-center justify-between">
          <span className="font-black text-indigo-950 text-lg">Your score: <span className="text-emerald-600">{score}</span> / {QUIZ_QUESTIONS.length}</span>
        </div>
      )}

      {showWarning && (
        <div className="flex items-center gap-3 bg-amber-50 border-4 border-amber-300 rounded-2xl p-5 text-amber-800 font-black">
          <AlertCircle size={22} className="shrink-0" />
          Answer all {QUIZ_QUESTIONS.length} questions before continuing. ({QUIZ_QUESTIONS.length - answeredCount} remaining)
        </div>
      )}

      <button onClick={handleNext} className={`w-full py-5 rounded-2xl font-black text-xl flex items-center justify-center gap-3 transition-all ${allDone ? "bg-indigo-950 text-white shadow-[0_4px_0_#facc15] hover:translate-y-1 hover:shadow-none" : "bg-slate-200 text-slate-400 cursor-not-allowed"}`}>
        Next: Discussion <ArrowRight size={22} />
      </button>
    </div>
  );
}
