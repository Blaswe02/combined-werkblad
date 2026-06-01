import { BookOpen, Trophy, ArrowRight } from 'lucide-react';
import { LessonId } from '../App';

interface Props {
  onSelect: (id: LessonId) => void;
}

export default function HomeScreen({ onSelect }: Props) {
  return (
    <div className="min-h-screen bg-brand-bg flex flex-col">
      <header className="bg-white border-b-8 border-yellow-400 px-8 py-6 flex items-center gap-4">
        <div className="bg-indigo-600 text-white font-black text-2xl w-12 h-12 flex items-center justify-center rounded-xl rotate-3 shadow-md">
          3
        </div>
        <div>
          <h1 className="text-2xl font-black text-indigo-950 tracking-tight leading-none uppercase">
            English 3 Kader / Mavo
          </h1>
          <span className="text-[10px] font-black text-indigo-400 tracking-[0.2em] uppercase">
            Reading Practice
          </span>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center mb-16">
          <span className="vibrant-label inline-block mb-4">Choose a text</span>
          <h2 className="text-5xl font-black text-indigo-950 tracking-tight leading-tight">
            Which text do you want to read?
          </h2>
          <p className="text-slate-400 font-bold mt-4 text-lg">
            Each lesson has 5 parts: reading, true/false, questions, discussion and a ranking task.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Japan card */}
          <div className="vibrant-card overflow-hidden flex flex-col">
            <div className="bg-indigo-950 p-6 relative overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-yellow-400/20 rounded-full" />
              <img
                src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop"
                alt="Japan"
                className="w-full h-40 object-cover rounded-2xl opacity-60 grayscale"
              />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600">
                  <BookOpen size={20} />
                </div>
                <span className="text-xs font-black text-indigo-400 uppercase tracking-widest">Text 1</span>
              </div>
              <h3 className="text-2xl font-black text-indigo-950 leading-tight tracking-tight mb-3">
                Japan's Population
              </h3>
              <p className="text-slate-500 font-medium leading-relaxed text-sm mb-6 flex-1">
                Japan's population has fallen by three million people in five years — the biggest drop since records began.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black uppercase">True/False</span>
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black uppercase">Questions</span>
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black uppercase">Discussion</span>
                <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-black uppercase">Ranking</span>
              </div>
              <button
                onClick={() => onSelect('japan')}
                className="flex items-center justify-center gap-3 w-full py-4 bg-indigo-950 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition-colors shadow-[0_4px_0_#facc15] active:translate-y-1 active:shadow-none"
              >
                Start this lesson
                <ArrowRight size={20} />
              </button>
            </div>
          </div>

          {/* Racism card */}
          <div className="vibrant-card overflow-hidden flex flex-col">
            <div className="bg-rose-950 p-6 relative overflow-hidden">
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-yellow-400/20 rounded-full" />
              <img
                src="https://images.unsplash.com/photo-1551958219-acbc595d5b14?q=80&w=600&auto=format&fit=crop"
                alt="Football stadium"
                className="w-full h-40 object-cover rounded-2xl opacity-60 grayscale"
              />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-rose-100 rounded-xl flex items-center justify-center text-rose-600">
                  <Trophy size={20} />
                </div>
                <span className="text-xs font-black text-rose-400 uppercase tracking-widest">Text 2</span>
              </div>
              <h3 className="text-2xl font-black text-indigo-950 leading-tight tracking-tight mb-3">
                Racism in Sport
              </h3>
              <p className="text-slate-500 font-medium leading-relaxed text-sm mb-6 flex-1">
                FIFA wants to introduce a new rule: a red card for players who make racist comments on the pitch.
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-xs font-black uppercase">True/False</span>
                <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-xs font-black uppercase">Quiz</span>
                <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-xs font-black uppercase">Discussion</span>
                <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-xs font-black uppercase">Ranking</span>
              </div>
              <button
                onClick={() => onSelect('racism')}
                className="flex items-center justify-center gap-3 w-full py-4 bg-rose-600 text-white rounded-2xl font-black text-lg hover:bg-rose-500 transition-colors shadow-[0_4px_0_#9f1239] active:translate-y-1 active:shadow-none"
              >
                Start this lesson
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>

      <footer className="px-10 py-6 bg-white border-t-8 border-indigo-100 text-center text-slate-400 text-sm font-black uppercase tracking-widest">
        Teacher: English 3 Kader / Mavo
      </footer>
    </div>
  );
}
