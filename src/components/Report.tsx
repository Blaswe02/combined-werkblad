import { PageResult } from '../types';
import { CheckCircle2, Star, ArrowLeft, BookOpen, HelpCircle, MessageSquareText, BarChart3, Trophy } from 'lucide-react';

const PAGE_ICONS = [BookOpen, CheckCircle2, HelpCircle, MessageSquareText, BarChart3];

function scoreColor(pct: number) {
  if (pct >= 80) return 'text-emerald-600';
  if (pct >= 60) return 'text-yellow-600';
  return 'text-rose-600';
}

function scoreBg(pct: number) {
  if (pct >= 80) return 'bg-emerald-50 border-emerald-200';
  if (pct >= 60) return 'bg-yellow-50 border-yellow-200';
  return 'bg-rose-50 border-rose-200';
}

function feedback(results: PageResult[]) {
  const scored = results.filter(r => r.score !== undefined && r.total !== undefined);
  if (scored.length === 0) return "You completed the lesson!";
  const totalScore = scored.reduce((a, r) => a + (r.score ?? 0), 0);
  const totalMax = scored.reduce((a, r) => a + (r.total ?? 0), 0);
  const pct = Math.round((totalScore / totalMax) * 100);
  if (pct >= 90) return "Excellent work! You really understand this article.";
  if (pct >= 75) return "Great job! You understood most of the text.";
  if (pct >= 60) return "Good effort! Read the article again to improve your score.";
  return "Keep practising! Re-read the article carefully and try again.";
}

interface Props {
  lessonLabel: string;
  results: PageResult[];
  onBack: () => void;
}

export default function Report({ lessonLabel, results, onBack }: Props) {
  const scoredResults = results.filter(r => r.score !== undefined && r.total !== undefined);
  const totalScore = scoredResults.reduce((a, r) => a + (r.score ?? 0), 0);
  const totalMax = scoredResults.reduce((a, r) => a + (r.total ?? 0), 0);
  const overallPct = totalMax > 0 ? Math.round((totalScore / totalMax) * 100) : null;

  return (
    <div className="min-h-screen bg-brand-bg flex flex-col items-center justify-start py-16 px-4">
      <div className="max-w-2xl w-full space-y-8">

        {/* Header */}
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto bg-yellow-400 rounded-[2rem] flex items-center justify-center text-indigo-950 rotate-3 shadow-xl">
            <Trophy size={40} />
          </div>
          <h1 className="text-5xl font-black text-indigo-950 uppercase tracking-tight">Your Report</h1>
          <p className="text-slate-500 font-bold text-lg">{lessonLabel}</p>
        </div>

        {/* Overall score */}
        {overallPct !== null && (
          <div className={`vibrant-card p-8 text-center border-4 ${scoreBg(overallPct)}`}>
            <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Overall score</p>
            <p className={`text-7xl font-black ${scoreColor(overallPct)}`}>{overallPct}%</p>
            <p className="text-slate-600 font-bold mt-4 text-lg">{feedback(results)}</p>
          </div>
        )}

        {/* Per-page results */}
        <div className="space-y-4">
          {results.map((result, i) => {
            const Icon = PAGE_ICONS[i] ?? Star;
            const hasPct = result.score !== undefined && result.total !== undefined;
            const pct = hasPct ? Math.round(((result.score ?? 0) / (result.total ?? 1)) * 100) : null;

            return (
              <div key={i} className={`vibrant-card p-6 flex items-center gap-5 border-4 ${pct !== null ? scoreBg(pct) : 'border-indigo-100'}`}>
                <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0">
                  <Icon size={22} />
                </div>
                <div className="flex-1">
                  <p className="font-black text-indigo-950 text-lg uppercase tracking-tight">{result.label}</p>
                  {hasPct && (
                    <p className="text-slate-500 font-bold text-sm mt-0.5">
                      {result.score} / {result.total} correct
                    </p>
                  )}
                  {result.answered !== undefined && result.total !== undefined && (
                    <p className="text-slate-500 font-bold text-sm mt-0.5">
                      {result.answered} / {result.total} answered
                    </p>
                  )}
                  {result.detail && (
                    <p className="text-slate-500 font-bold text-sm mt-0.5">{result.detail}</p>
                  )}
                </div>
                {pct !== null && (
                  <span className={`font-black text-2xl ${scoreColor(pct)}`}>{pct}%</span>
                )}
                {pct === null && (
                  <CheckCircle2 size={24} className="text-emerald-500 shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Back button */}
        <button
          onClick={onBack}
          className="w-full py-5 bg-indigo-950 text-white rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-[0_4px_0_#facc15] hover:translate-y-1 hover:shadow-none transition-all"
        >
          <ArrowLeft size={22} />
          Back to lesson overview
        </button>
      </div>
    </div>
  );
}
