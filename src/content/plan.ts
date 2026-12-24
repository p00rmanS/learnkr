/** A 12-week path. Lesson ids come from the road; stories from the Stories page. */

const range = (stage: number, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `${stage}.${from + i}`);

export interface PlanWeek {
  week: number;
  title: string;
  goal: string;
  lessons: string[];
  stories: string[];
  checkpoint: string;
  tip: string;
}

export const PLAN_WEEKS: PlanWeek[] = [
  {
    week: 1,
    title: 'Read every letter',
    goal: 'Recognise all the letters and read simple syllables aloud.',
    lessons: range(0, 1, 11),
    stories: ['hello-minsu'],
    checkpoint: 'Read 30 random syllables aloud without the romanization.',
    tip: 'Say each letter out loud as you trace it. Your mouth learns the shape along with your eyes.',
  },
  {
    week: 2,
    title: 'First real words',
    goal: 'Learn the words for food, the body, the home, and the clock.',
    lessons: range(0, 12, 19),
    stories: ['my-family', 'my-day'],
    checkpoint: 'Name 20 things around you in Korean.',
    tip: 'Label your room with sticky notes. Real objects beat flashcards.',
  },
  {
    week: 3,
    title: 'Greetings and survival',
    goal: 'Introduce yourself and handle a simple café visit.',
    lessons: range(1, 1, 4),
    stories: ['at-the-cafe', 'favorite-food'],
    checkpoint: 'Introduce yourself in three sentences without reading.',
    tip: 'Practise the first line of every story out loud until it feels automatic.',
  },
  {
    week: 4,
    title: 'Numbers and asking for things',
    goal: 'Use numbers, prices, and polite requests in a shop.',
    lessons: range(1, 5, 8),
    stories: ['at-the-market', 'booking-a-table'],
    checkpoint: 'Order a drink and pay a price in Korean, out loud.',
    tip: 'Take a real trip to a shop and use one Korean sentence there.',
  },
  {
    week: 5,
    title: 'Building sentences',
    goal: 'Use particles, the polite present, and simple negatives.',
    lessons: range(2, 1, 5),
    stories: ['my-weekend', 'taxi-ride'],
    checkpoint: 'Describe what you ate today in five sentences.',
    tip: 'Write one short diary line a day in Korean. Keep it simple.',
  },
  {
    week: 6,
    title: 'Past, future and wants',
    goal: 'Talk about yesterday, tomorrow, and what you want.',
    lessons: range(2, 6, 10),
    stories: ['birthday-party', 'rainy-day'],
    checkpoint: 'Tell a short story about last weekend, past tense only.',
    tip: 'From here on, start watching a drama with Korean subtitles for ten minutes a day.',
  },
  {
    week: 7,
    title: 'Real conversations, part 1',
    goal: 'Handle a restaurant, a pharmacy, and asking directions.',
    lessons: range(3, 1, 10),
    stories: ['at-the-restaurant', 'at-the-pharmacy'],
    checkpoint: 'Order a full meal and ask where the restroom is.',
    tip: 'Shadow the dialogue: pause the audio after each line and repeat it.',
  },
  {
    week: 8,
    title: 'Real conversations, part 2',
    goal: 'Get around a city and talk about your day.',
    lessons: range(3, 11, 20),
    stories: ['lost-in-seoul'],
    checkpoint: 'Ask for directions to a place and understand the answer.',
    tip: 'Make a small Korean note on your phone every time you get lost.',
  },
  {
    week: 9,
    title: 'Life and plans',
    goal: 'Talk about moving, studying, and making plans.',
    lessons: range(3, 21, 32),
    stories: ['moving-day', 'study-at-the-cafe'],
    checkpoint: 'Make a plan with a friend: when, where, and what to eat.',
    tip: 'Use the Review page daily. Forgetting is normal; the review brings it back.',
  },
  {
    week: 10,
    title: 'Opinions and feelings',
    goal: 'Say what you think, what you feel, and why.',
    lessons: range(3, 33, 44),
    stories: ['trip-to-seoul'],
    checkpoint: 'Give an opinion about a film and say why.',
    tip: 'Watch a short scene and say what you think of it in Korean, even if it is simple.',
  },
  {
    week: 11,
    title: 'Fuller sentences',
    goal: 'Combine reasons, contrasts, and linking words.',
    lessons: range(3, 45, 53),
    stories: ['the-lost-wallet', 'my-morning'],
    checkpoint: 'Retell a story in your own words with at least two linking words.',
    tip: 'Speak to yourself for two minutes a day about your routine.',
  },
  {
    week: 12,
    title: 'Put it together',
    goal: 'Hold a short, natural conversation about everyday life.',
    lessons: range(4, 1, 6),
    stories: ['booking-a-table'],
    checkpoint: 'Hold a three-minute chat about your week without reading.',
    tip: 'Find a language partner or a Korean-speaking friend for one call this week.',
  },
  {
    week: 13,
    title: 'Level up, part 1',
    goal: 'Start the advanced grammar: almost, found-out, since, and the more, the more.',
    lessons: range(4, 7, 17),
    stories: [],
    checkpoint: 'Make one sentence with each new grammar point, out loud, without the lesson open.',
    tip: 'Keep a grammar notebook: one line per pattern, with a sentence you would actually say.',
  },
  {
    week: 14,
    title: 'Level up, part 2',
    goal: 'Reasons, contrasts and linking words at a fuller level.',
    lessons: range(4, 18, 28),
    stories: [],
    checkpoint: 'Explain a decision you made, with a reason, using two of the new patterns.',
    tip: 'Read one long sentence aloud each day and find the linking word that holds it together.',
  },
  {
    week: 15,
    title: 'Level up, part 3',
    goal: 'Describe, compare and give a considered opinion.',
    lessons: range(4, 29, 39),
    stories: [],
    checkpoint: 'Compare two places or foods in five sentences, with at least one fair judgement.',
    tip: 'Pick two things every day and compare them out loud in Korean, even briefly.',
  },
  {
    week: 16,
    title: 'Level up, part 4',
    goal: 'Polite speech and the formal forms you will meet at work.',
    lessons: range(4, 40, 49),
    stories: [],
    checkpoint: 'Make a polite request and an apology in formal Korean, without notes.',
    tip: 'Switch one conversation a day into the polite form, then back again.',
  },
  {
    week: 17,
    title: 'Level up, part 5',
    goal: 'Tense, time and ordering events in a story.',
    lessons: range(4, 50, 59),
    stories: [],
    checkpoint: 'Tell a three-step story in the past tense, in order.',
    tip: 'Narrate your morning out loud as a short story, one event per sentence.',
  },
  {
    week: 18,
    title: 'Level up, part 6',
    goal: 'Advice, hopes, plans and the wider range of endings.',
    lessons: range(4, 60, 69),
    stories: [],
    checkpoint: 'Give advice to a friend and state a hope, in two different endings.',
    tip: 'When a friend shares a problem, reply with one piece of advice in Korean.',
  },
  {
    week: 19,
    title: 'Level up, part 7',
    goal: 'Work Korean: office, shops, safety and interviews.',
    lessons: range(4, 70, 79),
    stories: [],
    checkpoint: 'Introduce yourself, answer one interview question and apologise for a delay, in formal Korean.',
    tip: 'Say each work phrase in the mirror as if you were at the job.',
  },
  {
    week: 20,
    title: 'Level up, part 8',
    goal: 'Everything together: the last of the advanced lessons and a full conversation.',
    lessons: range(4, 80, 89),
    stories: [],
    checkpoint: 'Hold a five-minute conversation about your work or study without reading.',
    tip: 'Record yourself for two minutes, listen back, and write down the three words you would change.',
  },
];

export const PLAN_NOTE =
  'Three months at about 30 minutes a day gets you reading, survival phrases and simple conversations. Fluency takes a year or more. Pace yourself, and repeat a week when the checkpoint is not met.';

export const DAILY_ROUTINE = [
  { min: 10, label: 'New lesson', detail: 'Finish one step-by-step lesson from the road.' },
  { min: 10, label: 'Review', detail: 'Clear what is due on the Review page.' },
  { min: 10, label: 'Shadow a story', detail: 'Read one story aloud and repeat each line.' },
];
