import { useEffect, useState } from 'react';

export type CelebrationKind =
  | 'pikachu'
  | 'pikachu-level2'
  | 'football-win'
  | 'football-loss';

interface Props {
  kind: CelebrationKind;
  score?: { you: number; opp: number };
  onDone: () => void;
}

const DURATION = 2800;

export default function CelebrationModal({ kind, score, onDone }: Props) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 300);
    }, DURATION);
    return () => clearTimeout(t);
  }, [onDone]);

  if (!visible) return null;

  /* ── Football ── */
  if (kind === 'football-win' || kind === 'football-loss') {
    const win = kind === 'football-win';
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center"
        style={{ background: 'rgba(0,0,0,0.75)' }}>
        <div className="flex flex-col items-center gap-6"
          style={{ animation: 'score-in 0.5s ease-out forwards' }}>

          {/* Scoreboard */}
          <div className="bg-indigo-950 text-white rounded-3xl px-12 py-8 shadow-2xl border-4 border-yellow-400 text-center space-y-2">
            <p className="text-xs font-black uppercase tracking-[0.3em] text-yellow-400">Final Score</p>
            <div className="flex items-center gap-6 text-7xl font-black">
              <div className="text-center">
                <p className="text-2xl font-black text-indigo-300 mb-1">YOU</p>
                <p className={win ? 'text-emerald-400' : 'text-slate-400'}>{score?.you ?? (win ? 1 : 0)}</p>
              </div>
              <p className="text-indigo-500 text-4xl">—</p>
              <div className="text-center">
                <p className="text-2xl font-black text-indigo-300 mb-1">OPP</p>
                <p className={!win ? 'text-rose-400' : 'text-slate-400'}>{score?.opp ?? (win ? 0 : 1)}</p>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="text-center space-y-2"
            style={{ animation: 'celebrate-bounce 0.6s ease-in-out infinite' }}>
            <p className="text-6xl">{win ? '⚽' : '😬'}</p>
            <p className="text-white font-black text-2xl uppercase tracking-tight">
              {win ? 'GOAL! Great work!' : 'The opponent scored!'}
            </p>
            <p className="text-indigo-300 font-bold text-sm">
              {win ? 'You answered well — keep it up!' : 'Study the article again to improve your score.'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  /* ── Pikachu ── */
  const isLevel2 = kind === 'pikachu-level2';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden"
      style={{ background: 'rgba(0,0,0,0.6)', animation: 'pika-flash 0.4s ease-in-out 3' }}>

      {/* Pokeball — only level 2 */}
      {isLevel2 && (
        <div className="absolute text-6xl select-none pointer-events-none"
          style={{ bottom: '20%', left: '15%', animation: 'pokeball-fly 1.2s ease-in forwards' }}>
          🔴
        </div>
      )}

      <div className="flex flex-col items-center gap-4 text-center px-8"
        style={{ animation: 'score-in 0.4s ease-out forwards' }}>

        <p className="text-8xl select-none" style={{ animation: 'celebrate-bounce 0.5s ease-in-out infinite' }}>
          ⚡
        </p>

        <div className="bg-yellow-400 rounded-3xl px-10 py-6 shadow-2xl border-4 border-yellow-600 space-y-2">
          <p className="text-indigo-950 font-black text-3xl uppercase tracking-tight">
            {isLevel2 ? 'PIKA PIKAAA! ⚡' : 'Pika Pika! ⚡'}
          </p>
          {isLevel2 ? (
            <p className="text-indigo-900 font-bold text-lg">Go catch 'em all! Level 2 unlocked! 🔴⚪</p>
          ) : (
            <p className="text-indigo-900 font-bold text-lg">Well done! Keep going!</p>
          )}
        </div>

        {isLevel2 && (
          <div className="flex gap-2 text-4xl select-none">
            {['🔴', '⚡', '🔴', '⚡', '🔴'].map((e, i) => (
              <span key={i} style={{ animation: `celebrate-bounce 0.5s ${i * 0.1}s ease-in-out infinite` }}>{e}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
