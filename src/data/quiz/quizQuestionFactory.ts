import type {
  QuizDifficulty,
  QuizOption,
  QuizOptionKey,
  QuizQuestion,
} from '../../types/assessment';

export type BilingualOptTuple = readonly [en: string, ne: string];

export interface BilingualQuestionSpec {
  id: string;
  subject: string;
  topicId: string;
  topic: string;
  subtopicId: string;
  subtopic: string;
  q: string;
  qNe: string;
  opts: readonly [
    BilingualOptTuple,
    BilingualOptTuple,
    BilingualOptTuple,
    BilingualOptTuple,
  ];
  ans: QuizOptionKey;
  exp: string;
  expNe: string;
  diff: QuizDifficulty;
  src: string;
}

export interface LanguageQuestionSpec {
  id: string;
  subject: string;
  topicId: string;
  topic: string;
  subtopicId: string;
  subtopic: string;
  q: string;
  opts: readonly [string, string, string, string];
  ans: QuizOptionKey;
  exp: string;
  diff: QuizDifficulty;
  src: string;
}

const KEYS: readonly [QuizOptionKey, QuizOptionKey, QuizOptionKey, QuizOptionKey] = [
  'A',
  'B',
  'C',
  'D',
];

function buildBilingualOptions(
  opts: BilingualQuestionSpec['opts'],
): QuizOption[] {
  return KEYS.map((key, idx) => ({
    key,
    text: opts[idx][0],
    textNe: opts[idx][1],
  }));
}

function buildLanguageOptions(opts: LanguageQuestionSpec['opts']): QuizOption[] {
  return KEYS.map((key, idx) => ({
    key,
    text: opts[idx],
  }));
}

export function caQ(s: BilingualQuestionSpec): QuizQuestion {
  return {
    id: s.id,
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Current Affairs',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: GK, Current Affairs & Global Developments',
    subject: s.subject,
    topicId: s.topicId,
    topic: s.topic,
    subtopicId: s.subtopicId,
    subtopic: s.subtopic,
    question: s.q,
    questionNe: s.qNe,
    options: buildBilingualOptions(s.opts),
    correct_options: [s.ans],
    is_multi_select: false,
    explanation: s.exp,
    explanationNe: s.expNe,
    difficulty: s.diff,
    marks: 1,
    sourceTitle: s.src,
    sourcePath: '/materials/current-affairs-digest.pdf',
  };
}

export function ntcQ(s: BilingualQuestionSpec): QuizQuestion {
  return {
    id: s.id,
    level: 'Officer Level (Level 7)',
    service: 'Nepal Telecom Technical / Computer Engineering',
    group: 'Technical',
    post: 'Telecom Engineer / Computer Officer (Level 7)',
    paper: 'Technical Paper: Computer & Telecom Engineering',
    subject: s.subject,
    topicId: s.topicId,
    topic: s.topic,
    subtopicId: s.subtopicId,
    subtopic: s.subtopic,
    question: s.q,
    questionNe: s.qNe,
    options: buildBilingualOptions(s.opts),
    correct_options: [s.ans],
    is_multi_select: false,
    explanation: s.exp,
    explanationNe: s.expNe,
    difficulty: s.diff,
    marks: 1,
    sourceTitle: s.src,
    sourcePath: '/materials/ntc-level7-computer-syllabus.pdf',
  };
}

export function langQ(s: LanguageQuestionSpec): QuizQuestion {
  return {
    id: s.id,
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Language',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: Nepali & English Language Proficiency',
    subject: s.subject,
    topicId: s.topicId,
    topic: s.topic,
    subtopicId: s.subtopicId,
    subtopic: s.subtopic,
    question: s.q,
    options: buildLanguageOptions(s.opts),
    correct_options: [s.ans],
    is_multi_select: false,
    explanation: s.exp,
    difficulty: s.diff,
    marks: 1,
    sourceTitle: s.src,
    sourcePath: '/materials/language-proficiency-guide.pdf',
  };
}

export function npQ(s: BilingualQuestionSpec): QuizQuestion {
  return {
    id: s.id,
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Nepal Parichaya',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I: Nepal Parichaya (History, Geography & Culture)',
    subject: s.subject,
    topicId: s.topicId,
    topic: s.topic,
    subtopicId: s.subtopicId,
    subtopic: s.subtopic,
    question: s.q,
    questionNe: s.qNe,
    options: buildBilingualOptions(s.opts),
    correct_options: [s.ans],
    is_multi_select: false,
    explanation: s.exp,
    explanationNe: s.expNe,
    difficulty: s.diff,
    marks: 1,
    sourceTitle: s.src,
    sourcePath: '/materials/nepal-parichaya-digest.pdf',
  };
}

export function lawQ(s: BilingualQuestionSpec): QuizQuestion {
  return {
    id: s.id,
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'Laws & Constitution',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper II & III: Constitution, Governance & Public Laws',
    subject: s.subject,
    topicId: s.topicId,
    topic: s.topic,
    subtopicId: s.subtopicId,
    subtopic: s.subtopic,
    question: s.q,
    questionNe: s.qNe,
    options: buildBilingualOptions(s.opts),
    correct_options: [s.ans],
    is_multi_select: false,
    explanation: s.exp,
    explanationNe: s.expNe,
    difficulty: s.diff,
    marks: 1,
    sourceTitle: s.src,
    sourcePath: '/materials/constitution-laws-digest.pdf',
  };
}

export function plnQ(s: BilingualQuestionSpec): QuizQuestion {
  return {
    id: s.id,
    level: 'General PSC practice',
    service: 'Federal Civil Service preparation',
    group: 'PSC Syllabus & Planning',
    post: 'Section Officer / Nayab Subba target',
    paper: 'Paper I & II: Economics, Public Management, 16th Plan & IQ',
    subject: s.subject,
    topicId: s.topicId,
    topic: s.topic,
    subtopicId: s.subtopicId,
    subtopic: s.subtopic,
    question: s.q,
    questionNe: s.qNe,
    options: buildBilingualOptions(s.opts),
    correct_options: [s.ans],
    is_multi_select: false,
    explanation: s.exp,
    explanationNe: s.expNe,
    difficulty: s.diff,
    marks: 1,
    sourceTitle: s.src,
    sourcePath: '/materials/psc-planning-aptitude-digest.pdf',
  };
}
