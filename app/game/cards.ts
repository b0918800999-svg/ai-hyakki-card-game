export type YokaiCardData = {
  pairId: string;
  label: string;
  emoji: string;
  description: string;
  accent: string;
};

export type MemoryCard = YokaiCardData & {
  id: string;
  flipped: boolean;
  matched: boolean;
};

const yokaiCards: YokaiCardData[] = [
  {
    pairId: "akaoni",
    label: "赤鬼 AI",
    emoji: "👺",
    description: "烈焰之怒的山中巨鬼",
    accent: "#dc2626",
  },
  {
    pairId: "yako",
    label: "妖狐 AI",
    emoji: "🦊",
    description: "月下幻影，耳語無常",
    accent: "#f59e0b",
  },
  {
    pairId: "shirooni",
    label: "白鬼 AI",
    emoji: "👻",
    description: "朦朧白霧中的幽靈之影",
    accent: "#e2e8f0",
  },
  {
    pairId: "hebihime",
    label: "蛇姬 AI",
    emoji: "🐍",
    description: "妖媚蛇靈，魅惑翻騰",
    accent: "#10b981",
  },
  {
    pairId: "jorogumo",
    label: "絡新婦 AI",
    emoji: "🕷️",
    description: "蛛絲織夢的深夜妖姬",
    accent: "#7c3aed",
  },
  {
    pairId: "karasutengu",
    label: "烏天狗 AI",
    emoji: "🐦‍⬛",
    description: "飛舞於夜空的黑羽神祇",
    accent: "#0f172a",
  },
  {
    pairId: "mekkyo",
    label: "眼球怪 AI",
    emoji: "🧿",
    description: "覺察一切的妖異目光",
    accent: "#38bdf8",
  },
  {
    pairId: "bakeneko",
    label: "化貓 AI",
    emoji: "🐈‍⬛",
    description: "夜行貓靈，靈巧偷心",
    accent: "#8b5cf6",
  },
];

const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);

const buildDeck = (): MemoryCard[] =>
  yokaiCards.flatMap((card) => [
    { ...card, id: `${card.pairId}-a`, flipped: false, matched: false },
    { ...card, id: `${card.pairId}-b`, flipped: false, matched: false },
  ]);

export const createShuffledDeck = (): MemoryCard[] => shuffle(buildDeck());
