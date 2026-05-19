"use client";

type VictoryBannerProps = {
  moves: number;
  seconds: number;
  onRestart: () => void;
};

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const secondsLeft = seconds % 60;
  return `${minutes}:${secondsLeft.toString().padStart(2, "0")}`;
};

export default function VictoryBanner({ moves, seconds, onRestart }: VictoryBannerProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4">
      <div className="w-full max-w-lg rounded-[2rem] border border-white/10 bg-zinc-950/95 p-8 text-center shadow-2xl shadow-black/80">
        <div className="mb-6 inline-flex rounded-full bg-rose-500/15 px-4 py-2 text-sm uppercase tracking-[0.35em] text-rose-200">
          百鬼勝利
        </div>
        <h2 className="text-3xl font-semibold text-white sm:text-4xl">你已征服百鬼夜行！</h2>
        <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">
          成功揭開所有妖怪卡片，記錄你的時間與步數，繼續挑戰更快的配對！
        </p>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <div className="rounded-3xl border border-zinc-800/80 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.24em] text-zinc-400">時間</p>
            <p className="mt-3 text-3xl font-semibold text-white">{formatTime(seconds)}</p>
          </div>
          <div className="rounded-3xl border border-zinc-800/80 bg-white/5 p-5">
            <p className="text-sm uppercase tracking-[0.24em] text-zinc-400">步數</p>
            <p className="mt-3 text-3xl font-semibold text-white">{moves}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-8 inline-flex items-center justify-center rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-rose-400"
        >
          再來一局
        </button>
      </div>
    </div>
  );
}
