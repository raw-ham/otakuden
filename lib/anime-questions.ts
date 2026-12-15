export interface AnimeQuestion {
  id: string
  anime: string
  difficulty: 'GENIN' | 'CHUNIN' | 'JONIN'
  points: number
  question: string
  options: [string, string, string, string]
  correctIndex: 0 | 1 | 2 | 3
}

export type PublicAnimeQuestion = Omit<AnimeQuestion, 'correctIndex'>

export const ANIME_QUESTION_BANK: readonly AnimeQuestion[] = [
  {
    id: 'q-naruto-01',
    anime: 'Naruto Shippuden',
    difficulty: 'GENIN',
    points: 100,
    question: 'Which Akatsuki member was the original partner of Itachi Uchiha before Kisame Hoshigaki?',
    options: ['Juzo Biwa', 'Deidara', 'Sasori', 'Kakuzu'],
    correctIndex: 0,
  },
  {
    id: 'q-onepiece-01',
    anime: 'One Piece',
    difficulty: 'CHUNIN',
    points: 150,
    question: 'What is the name of the shipwright who built the Oro Jackson for Gol D. Roger?',
    options: ['Iceburg', 'Tom', 'Franky', 'Cutty Flam'],
    correctIndex: 1,
  },
  {
    id: 'q-aot-01',
    anime: 'Attack on Titan',
    difficulty: 'GENIN',
    points: 100,
    question: 'Which district was breached first by the Colossal Titan in Episode 1?',
    options: ['Trost District', 'Karanes District', 'Shiganshina District', 'Stohess District'],
    correctIndex: 2,
  },
  {
    id: 'q-jjk-01',
    anime: 'Jujutsu Kaisen',
    difficulty: 'CHUNIN',
    points: 150,
    question: 'What is the name of Suguru Geto’s Maximum Technique used during the Night Parade of a Hundred Demons?',
    options: ['Hollow Purple', 'Uzumaki', 'Chimera Shadow Garden', 'Idle Transfiguration'],
    correctIndex: 1,
  },
  {
    id: 'q-ds-01',
    anime: 'Demon Slayer',
    difficulty: 'GENIN',
    points: 100,
    question: 'Which Hashira uses Sound Breathing and wields twin nichirin cleavers?',
    options: ['Kyojuro Rengoku', 'Giyu Tomioka', 'Tengen Uzui', 'Sanemi Shinazugawa'],
    correctIndex: 2,
  },
  {
    id: 'q-dn-01',
    anime: 'Death Note',
    difficulty: 'CHUNIN',
    points: 150,
    question: 'What is the alias L uses when investigating the Yotsuba Group alongside Light?',
    options: ['Hideki Ryuga', 'Eraldo Coil', 'Deneuve', 'Ryuzaki'],
    correctIndex: 3,
  },
  {
    id: 'q-fma-01',
    anime: 'Fullmetal Alchemist: Brotherhood',
    difficulty: 'JONIN',
    points: 200,
    question: 'Which Homunculus was the very first one created by Father?',
    options: ['Envy', 'Pride', 'Lust', 'Wrath'],
    correctIndex: 1,
  },
  {
    id: 'q-bleach-01',
    anime: 'Bleach',
    difficulty: 'CHUNIN',
    points: 150,
    question: 'What is the release command for Shunsui Kyoraku’s Zanpakuto, Katen Kyokotsu?',
    options: [
      'Flower Wind Rages, Flower God Roars',
      'Scatter, Senbonzakura',
      'Roar, Zabimaru',
      'Drink, Nozarashi',
    ],
    correctIndex: 0,
  },
  {
    id: 'q-csm-01',
    anime: 'Chainsaw Man',
    difficulty: 'GENIN',
    points: 100,
    question: 'Which Devil did Aki Hayakawa sacrifice years of his lifespan to form a contract with?',
    options: ['Future Devil', 'Curse Devil', 'Fox Devil', 'Angel Devil'],
    correctIndex: 1,
  },
  {
    id: 'q-hxh-01',
    anime: 'Hunter x Hunter',
    difficulty: 'JONIN',
    points: 200,
    question: 'What Nen category does Kurapika belong to when his eyes turn scarlet?',
    options: ['Conjurer', 'Manipulator', 'Specialist', 'Transmuter'],
    correctIndex: 2,
  },
]

export function toPublicQuestion(question: AnimeQuestion): PublicAnimeQuestion {
  const { correctIndex: _omitted, ...publicPart } = question
  return publicPart
}

export function formatQuestionForWhatsApp(question: PublicAnimeQuestion): string {
  const letters = ['A', 'B', 'C', 'D'] as const
  const lines = question.options.map((opt, idx) => `${letters[idx]}. ${opt}`)
  return [
    `*[${question.anime}]* (${question.difficulty} · +${question.points} XP)`,
    ``,
    question.question,
    ``,
    ...lines,
    ``,
    `Reply with *A*, *B*, *C*, or *D* within 20s to claim XP!`,
  ].join('\n')
}

export function formatGroupDropAlert(arenaUrl: string): string {
  return [
    `🔥 *OTAKU'S / DEN — ANIME DUEL DROP!* 🔥`,
    ``,
    `A new ranked trivia challenge is open for NITRR fighters.`,
    `⏳ *Fair-Play Timer:* Your 15s clock starts *ONLY when you tap Start Duel*!`,
    ``,
    `👉 Enter Duel: ${arenaUrl}`,
    `_(Or DM me *QUIZ* when you're ready to start your 20s personal timer!)_`,
  ].join('\n')
}
