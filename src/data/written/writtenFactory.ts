import type {
  BilingualRubricPoint,
  BilingualSection,
  WrittenPaperCode,
  WrittenQuestion,
  WrittenQuestionMarks,
  WrittenQuestionType,
} from './types';

export type SectionTuple = readonly [heading: string, ...points: string[]];
export type RubricTuple = readonly [en: string, ne: string];

export interface CompactLocalizedContent {
  title: string;
  question: string;
  marksAllocation?: string;
  introduction: string;
  sections: readonly SectionTuple[];
  conclusion: string;
}

export interface CompactWrittenSpec {
  id: string;
  subject: string;
  postTarget?: string;
  marks: WrittenQuestionMarks;
  questionType?: WrittenQuestionType;
  sourceTitle: string;
  sourcePath: string;
  en: CompactLocalizedContent;
  ne: CompactLocalizedContent;
  rubric: readonly RubricTuple[];
}

const NP_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'] as const;

function toNepaliNumeral(n: number): string {
  return String(n)
    .split('')
    .map((ch) => (ch >= '0' && ch <= '9' ? NP_DIGITS[Number(ch)] : ch))
    .join('');
}

function defaultMarksEn(marks: WrittenQuestionMarks): string {
  return marks === 5 ? '2.5 + 2.5 = 5 Marks' : '4 + 6 = 10 Marks';
}

function defaultMarksNe(marks: WrittenQuestionMarks): string {
  return marks === 5
    ? '२.५ + २.५ = ५ अङ्क'
    : `४ + ६ = ${toNepaliNumeral(marks)} अङ्क`;
}

function mapSections(tuples: readonly SectionTuple[]): BilingualSection[] {
  return tuples.map(([heading, ...points]) => ({
    heading,
    points,
  }));
}

function mapRubric(tuples: readonly RubricTuple[]): BilingualRubricPoint[] {
  return tuples.map(([en, ne]) => ({ en, ne }));
}

function buildWrittenQuestion(
  paper: WrittenPaperCode,
  defaultPostTarget: string,
  spec: CompactWrittenSpec
): WrittenQuestion {
  const recommendedMinutes = spec.marks === 5 ? 9 : 18;
  const questionType: WrittenQuestionType =
    spec.questionType ?? (spec.marks === 5 ? 'Short Analytical' : 'Long Analytical');

  return {
    id: spec.id,
    paper,
    subject: spec.subject,
    postTarget: spec.postTarget ?? defaultPostTarget,
    marks: spec.marks,
    recommendedMinutes,
    questionType,
    sourceTitle: spec.sourceTitle,
    sourcePath: spec.sourcePath,
    en: {
      title: spec.en.title,
      question: spec.en.question,
      marksAllocation: spec.en.marksAllocation ?? defaultMarksEn(spec.marks),
      introduction: spec.en.introduction,
      sections: mapSections(spec.en.sections),
      conclusion: spec.en.conclusion,
    },
    ne: {
      title: spec.ne.title,
      question: spec.ne.question,
      marksAllocation: spec.ne.marksAllocation ?? defaultMarksNe(spec.marks),
      introduction: spec.ne.introduction,
      sections: mapSections(spec.ne.sections),
      conclusion: spec.ne.conclusion,
    },
    rubric: mapRubric(spec.rubric),
  };
}

export function p2Q(spec: CompactWrittenSpec): WrittenQuestion {
  return buildWrittenQuestion(
    'Paper II: Governance Systems',
    'Section Officer / Nayab Subba',
    spec
  );
}

export function p3Q(spec: CompactWrittenSpec): WrittenQuestion {
  return buildWrittenQuestion(
    'Paper III: Contemporary Issues & Development',
    'Section Officer / Nayab Subba',
    spec
  );
}

export function p4Q(spec: CompactWrittenSpec): WrittenQuestion {
  return buildWrittenQuestion(
    'Paper IV: Service Delivery & Case Analysis',
    'Section Officer / Revenue & Admin',
    spec
  );
}

export function ntcWQ(spec: CompactWrittenSpec): WrittenQuestion {
  return buildWrittenQuestion(
    'NTC Paper II: Computer Engineering',
    'NTC Computer Engineer (Level 7)',
    spec
  );
}
