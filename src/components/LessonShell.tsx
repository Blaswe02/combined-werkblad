import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { LessonId } from '../App';
import { PageResult } from '../types';
import Report from './Report';

import JapanArticle from './japan/PageArticle';
import JapanTrueFalse from './japan/TaskTrueFalse';
import JapanComprehension from './japan/TaskComprehension';
import JapanDiscussion from './japan/TaskDiscussion';
import JapanRanking from './japan/TaskRanking';

import RacismArticle from './racism/PageArticle';
import RacismTrueFalse from './racism/TaskTrueFalse';
import RacismQuiz from './racism/TaskQuiz';
import RacismDiscussion from './racism/TaskDiscussion';
import RacismRanking from './racism/TaskRanking';

const LESSON_META = {
  japan:  { label: "Japan's Population", badgeColor: "bg-indigo-600" },
  racism: { label: "Racism in Sport",    badgeColor: "bg-rose-600" },
};

interface Props {
  lessonId: Exclude<LessonId, null>;
  onBack: () => void;
}

export default function LessonShell({ lessonId, onBack }: Props) {
  const [currentPage, setCurrentPage] = useState(1);
  const [results, setResults] = useState<PageResult[]>([]);
  const [finished, setFinished] = useState(false);
  const totalPages = 5;
  const meta = LESSON_META[lessonId];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage, finished]);

  const goNext = (result: PageResult) => {
    setResults(prev => {
      const updated = [...prev];
      updated[currentPage - 1] = result;
      return updated;
    });
    if (currentPage < totalPages) {
      setCurrentPage(p => p + 1);
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return <Report lessonLabel={meta.label} results={results} onBack={onBack} />;
  }

  const renderPage = () => {
    if (lessonId === 'japan') {
      switch (currentPage) {
        case 1: return <JapanArticle onNext={goNext} />;
        case 2: return <JapanTrueFalse onNext={goNext} />;
        case 3: return <JapanComprehension onNext={goNext} />;
        case 4: return <JapanDiscussion onNext={goNext} />;
        case 5: return <JapanRanking onNext={goNext} />;
      }
    } else {
      switch (currentPage) {
        case 1: return <RacismArticle onNext={goNext} />;
        case 2: return <RacismTrueFalse onNext={goNext} />;
        case 3: return <RacismQuiz onNext={goNext} />;
        case 4: return <RacismDiscussion onNext={goNext} />;
        case 5: return <RacismRanking onNext={goNext} />;
      }
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-indigo-950 font-sans selection:bg-yellow-200 selection:text-indigo-900">
      <nav className="sticky top-0 z-50 bg-white border-b-8 border-yellow-400 p-6 mb-8 flex flex-col sm:flex-row items-center justify-between shadow-sm gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl border-2 border-indigo-100 flex items-center justify-center text-indigo-400 hover:bg-indigo-50 hover:text-indigo-700 transition-all"
          >
            <ArrowLeft size={18} />
          </button>
          <div className={`${meta.badgeColor} text-white font-black text-2xl w-12 h-12 flex items-center justify-center rounded-xl rotate-3 shadow-md`}>
            3
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-indigo-950 tracking-tight leading-none uppercase">
              English 3 Kader / Mavo
            </h1>
            <span className="text-[10px] font-black text-indigo-400 tracking-[0.2em] uppercase">
              {meta.label}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            const isDone = results[page - 1] !== undefined;
            const isCurrent = page === currentPage;
            return (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-12 h-12 rounded-full border-4 font-black text-xl transition-all duration-200 ${
                  isCurrent
                    ? 'border-indigo-900 bg-indigo-900 text-white shadow-[4px_4px_0px_#facc15]'
                    : isDone
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                    : 'border-slate-200 bg-white text-slate-400 hover:border-indigo-300 hover:text-indigo-600'
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <div className="bg-emerald-100 text-emerald-700 px-5 py-2 rounded-full font-black border-2 border-emerald-200 text-sm hidden lg:block">
          Progress: {Math.round((currentPage / totalPages) * 100)}%
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>
    </div>
  );
}
