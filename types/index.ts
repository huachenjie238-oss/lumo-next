export type Step = 0 | 1 | 2 | 3 | 4 | 5;
export type Card3Resolution = 'fix' | 'ignore' | null;

export interface UploadedFile {
  name: string;
  file?: File;
}

export interface AppState {
  step: Step;
  thinking: boolean;
  progPct: number;
  card2resolved: boolean;
  card3resolved: Card3Resolution;
  userPrompt: string;
  uploadedFile: UploadedFile | null;
}
