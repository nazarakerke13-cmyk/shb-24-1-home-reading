export type Semester = 'V' | 'VI' | 'VIII';

export type TransformMethod =
  | 'transcription'
  | 'calque'
  | 'word-order'
  | 'explicatory';

export type HighlightColor = 'yellow' | 'green';

export interface DictEntry {
  word: string;
  ipa: string;
  kk: string;
  pos?: string;
}

export interface TransformTask {
  sentence: string;
  method: TransformMethod;
  hint: string;
}

export interface TrueFalseItem {
  id: string;
  statement: string;
  answer: boolean;
  explanation: string;
}

export interface Story {
  id: string;
  semester: Semester;
  title: string;
  author: string;
  topic: string;
  image?: string;
  imageCaption?: string;
  imageAlt?: string;
  paragraphs: string[];
  notes: string[];
  vocab: string[];
  transform: TransformTask;
  questions: string[];
  discuss: string[];
  trueFalse: TrueFalseItem[];
}

export interface SavedWord {
  word: string;
  ipa: string;
  kk: string;
  storyTitle?: string;
}
