import { RANKING_ITEMS } from '../../data/racism';
import { BarChart3, ArrowRight } from 'lucide-react';
import { PageResult } from '../../types';

interface Props { onNext: (result: PageResult) => void; }

export default function TaskRanking({ onNext }: Props) {
  return (
    <div className="max-w-5xl mx-auto animate-in zoom-in-95 duration-500 pb-20">
      <section className="vibrant-card p-12 bg-white shadow-2xl relative">
        <div className="absolute top-8 right-8 w-16 h-16 bg-rose-600 rounded-3xl flex items-center justify-center text-white font-black text-3xl shadow-xl rotate-12">5</div>
        <div className="flex items-center gap-5 mb-10">
          <div className="w-16 h-16 bg-rose-100 rounded-[2rem] flex items-center justify-center text-rose-600 shadow-inner"><BarChart3 size={32} /></div>
          <div>
            <h2 className="text-4xl font-black text-indigo-950 uppercase tracking-tighter">Ranking Task</h2>
            <p className="text-rose-400 font-black text-xs uppercase tracking-widest mt-2 italic">What is most worrying about racism in sport?</p>
          </div>
        </div>
        <p className="text-indigo-900 font-black text-2xl mb-12 max-w-2xl leading-tight border-l-8 border-rose-400 pl-8 italic">
          Rank these items with your partner. Put the most worrying thing at number 1.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {RANKING_ITEMS.map((item, i) => (
            <div key={i} className="group relative bg-slate-50 p-10 rounded-[2.5rem] border-4 border-indigo-50 hover:border-rose-400 hover:bg-rose-50 transition-all text-center shadow-md active:translate-y-2">
              <span className="absolute -top-4 -left-4 w-12 h-12 bg-indigo-950 text-white rounded-2xl flex items-center justify-center text-base font-black shadow-xl group-hover:bg-rose-600">?</span>
              <p className="font-black text-indigo-950 text-xl uppercase tracking-tighter leading-none pt-2">{item}</p>
              <div className="mt-10 flex justify-center gap-2">
                {[1,2,3,4,5].map(n => <div key={n} className="w-2.5 h-2.5 rounded-full bg-slate-200 group-hover:bg-rose-300 transition-colors" />)}
              </div>
            </div>
          ))}
        </div>
      </section>
      <div className="mt-12">
        <button onClick={() => onNext({ label: 'Ranking', detail: 'Completed' })} className="w-full py-5 bg-emerald-600 text-white rounded-2xl font-black text-xl flex items-center justify-center gap-3 shadow-[0_4px_0_#065f46] hover:translate-y-1 hover:shadow-none transition-all">
          See my results <ArrowRight size={22} />
        </button>
      </div>
    </div>
  );
}
