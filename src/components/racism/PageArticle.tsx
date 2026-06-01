import { ARTICLE } from '../../data/racism';
import { BookOpen, Calendar, ArrowRight } from 'lucide-react';
import { PageResult } from '../../types';

interface Props { onNext: (result: PageResult) => void; }

export default function PageArticle({ onNext }: Props) {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700">
      <header className="vibrant-card p-10 bg-white">
        <div className="flex items-center gap-3 text-indigo-400 mb-4 font-black text-xs uppercase tracking-widest">
          <Calendar size={14} className="text-pink-500" />
          <span>{ARTICLE.date}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-indigo-950 leading-tight mb-8 tracking-tight">{ARTICLE.title}</h1>
        <div className="flex flex-wrap gap-3">
          <span className="vibrant-label">Reading Task</span>
          <span className="px-4 py-1 bg-yellow-100 text-yellow-700 rounded-md text-xs font-black uppercase tracking-widest border border-yellow-200">Level A2-B1</span>
          <span className="px-4 py-1 bg-rose-100 text-rose-700 rounded-md text-xs font-black uppercase tracking-widest border border-rose-200">Sport &amp; Society</span>
        </div>
      </header>

      <div className="flex flex-col lg:flex-row gap-8">
        <section className="flex-1 vibrant-card p-10 leading-relaxed text-slate-700 space-y-6 text-xl shadow-2xl">
          {ARTICLE.paragraphs.map((p, i) => (
            <p key={i} className={i === 3 ? "bg-yellow-50 p-6 border-l-8 border-yellow-400 italic font-medium text-indigo-900 rounded-r-xl" : ""}>{p}</p>
          ))}
        </section>
        <aside className="lg:w-[350px] space-y-6">
          <section className="bg-indigo-900 text-white p-8 rounded-[2rem] shadow-2xl border-b-8 border-indigo-950">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center text-indigo-900 shadow-lg"><BookOpen size={20} /></div>
              <h2 className="text-2xl font-black tracking-tight">Key Words</h2>
            </div>
            <p className="mb-6 text-indigo-200 text-sm font-bold">Learn these words before you start:</p>
            <div className="space-y-4">
              {ARTICLE.vocabulary.map((v, i) => (
                <div key={i} className="bg-white/10 rounded-xl p-4 border border-white/10">
                  <span className="text-yellow-300 font-black text-sm uppercase tracking-widest block mb-1">{v.word}</span>
                  <p className="text-indigo-200 text-sm leading-relaxed">{v.definition}</p>
                </div>
              ))}
            </div>
          </section>
          <div className="vibrant-card overflow-hidden">
            <img src="https://images.unsplash.com/photo-1551958219-acbc595d5b14?q=80&w=1470&auto=format&fit=crop" alt="Football stadium" className="w-full h-auto object-cover grayscale opacity-80" />
          </div>
        </aside>
      </div>

      <div className="max-w-4xl mx-auto pt-4 pb-12">
        <button onClick={() => onNext({ label: 'Article' })} className="w-full py-5 bg-indigo-950 text-white rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-[0_4px_0_#facc15] hover:translate-y-1 hover:shadow-none transition-all">
          Next: True or False <ArrowRight size={22} />
        </button>
      </div>
    </div>
  );
}
