"use client";

import { useEffect, useState } from "react";
import MemoryCard from "./components/MemoryCard";
import VictoryBanner from "./components/VictoryBanner";
import { createShuffledDeck, MemoryCard as MemoryCardType } from "./game/cards";

const formatTime = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  return `${minutes}:${remaining.toString().padStart(2, "0")}`;
};

export default function Home() {
  const [deck, setDeck] = useState<MemoryCardType[]>(createShuffledDeck);
  const [selected, setSelected] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!started || finished) return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [started, finished]);

  useEffect(() => {
    if (deck.length > 0 && deck.every((card) => card.matched) && started) {
      setFinished(true);
    }
  }, [deck, started]);

  useEffect(() => {
    if (selected.length !== 2) return;

    const [firstId, secondId] = selected;
    const firstCard = deck.find((card) => card.id === firstId);
    const secondCard = deck.find((card) => card.id === secondId);

    if (!firstCard || !secondCard) return;

    setMoves((value) => value + 1);

    if (firstCard.pairId === secondCard.pairId) {
      setDeck((current) =>
        current.map((card) =>
          card.pairId === firstCard.pairId
            ? { ...card, matched: true }
            : card
        )
      );
      setSelected([]);
      return;
    }

    setBusy(true);
    const timeout = window.setTimeout(() => {
      setDeck((current) =>
        current.map((card) =>
          selected.includes(card.id) ? { ...card, flipped: false } : card
        )
      );
      setSelected([]);
      setBusy(false);
    }, 900);

    return () => window.clearTimeout(timeout);
  }, [selected, deck]);

  const handleFlip = (cardId: string) => {
    if (busy || finished) return;

    const card = deck.find((item) => item.id === cardId);
    if (!card || card.flipped || card.matched) return;

    if (!started) {
      setStarted(true);
    }

    setDeck((current) =>
      current.map((item) =>
        item.id === cardId ? { ...item, flipped: true } : item
      )
    );

    setSelected((current) => [...current, cardId]);
  };

  const resetGame = () => {
    setDeck(createShuffledDeck());
    setSelected([]);
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setFinished(false);
    setBusy(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:p-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.35em] text-rose-300/80">百鬼夜行</p>
              <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                妖怪翻牌記憶遊戲
              </h1>
              <p className="max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
                在深色日式風格的百鬼夜行中翻開 16 張神秘妖怪卡片，挑戰最少步數與最快時間。
              </p>
            </div>

            <button
              type="button"
              onClick={resetGame}
              className="inline-flex items-center justify-center rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-rose-400"
            >
              重新開始
            </button>
          </div>
        </header>

        <main className="grid flex-1 gap-6 xl:grid-cols-[1.5fr_0.9fr]">
          <section className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] sm:p-6">
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.26em] text-zinc-400">翻牌區</p>
                <p className="text-xs text-zinc-500">點擊卡片，記住妖怪位置並找到配對。</p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                {busy ? "判定中..." : "遊戲進行中"}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {deck.map((card) => (
                <MemoryCard
                  key={card.id}
                  card={card}
                  onFlip={handleFlip}
                  disabled={busy}
                />
              ))}
            </div>
          </section>

          <aside className="space-y-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)]">
            <div className="rounded-[1.75rem] border border-white/10 bg-zinc-950/80 p-6">
              <p className="text-sm uppercase tracking-[0.2em] text-zinc-400">遊戲資訊</p>
              <div className="mt-6 grid gap-4">
                <div className="rounded-3xl bg-[#111111]/90 px-5 py-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">時間</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{formatTime(seconds)}</p>
                </div>
                <div className="rounded-3xl bg-[#111111]/90 px-5 py-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">步數</p>
                  <p className="mt-2 text-3xl font-semibold text-white">{moves}</p>
                </div>
                <div className="rounded-3xl bg-[#111111]/90 px-5 py-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-zinc-500">配對</p>
                  <p className="mt-2 text-3xl font-semibold text-white">
                    {deck.filter((card) => card.matched).length / 2}/8 對
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-white/10 bg-[#111111]/80 p-6 text-sm text-zinc-300">
              <p className="mb-3 text-sm uppercase tracking-[0.22em] text-zinc-500">妖怪圖鑑</p>
              <div className="grid gap-3">
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">👺 赤鬼 AI</p>
                  <p className="mt-1 text-xs text-zinc-400">烈焰之怒的山中巨鬼。</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">🦊 妖狐 AI</p>
                  <p className="mt-1 text-xs text-zinc-400">月下幻影，耳語無常。</p>
                </div>
                <div className="rounded-3xl bg-white/5 p-4">
                  <p className="text-sm font-semibold text-white">👻 白鬼 AI</p>
                  <p className="mt-1 text-xs text-zinc-400">朦朧白霧中的幽靈之影。</p>
                </div>
              </div>
            </div>
          </aside>
        </main>
      </div>

      {finished && <VictoryBanner moves={moves} seconds={seconds} onRestart={resetGame} />}
    </div>
  );
}
