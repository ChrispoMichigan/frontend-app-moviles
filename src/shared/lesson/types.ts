export type InlineSegment = { kind: 'text'; text: string } | { kind: 'code'; text: string };

export interface ParagraphBlock {
  type: 'paragraph';
  segments: InlineSegment[];
}

export interface HeadingBlock {
  type: 'heading';
  level: 2 | 3;
  text: string;
}

export interface CodeBlockBlock {
  type: 'codeBlock';
  code: string;
}

export interface CalloutTipBlock {
  type: 'calloutTip';
  title: string;
  segments: InlineSegment[];
}

export interface DataTableBlock {
  type: 'dataTable';
  caption?: string;
  columns: string[];
  rows: readonly Record<string, unknown>[];
}

export interface ExerciseBlock {
  type: 'exercise';
  id: string;
  prompt: string;
  canonicalSql: string;
  placeholder?: string;
}

export type LessonBlock =
  ParagraphBlock | HeadingBlock | CodeBlockBlock | CalloutTipBlock | DataTableBlock | ExerciseBlock;

export interface Lesson {
  slug: string;
  title: string;
  blocks: LessonBlock[];
}
