
export type FontType = 'inter' | 'playfair' | 'space' | 'outfit';

export interface NameAura {
  description: string;
  color: string;
  element: string;
  motto: string;
}

export interface AppState {
  name: string;
  font: FontType;
  primaryColor: string;
  aura: NameAura | null;
  isAnalyzing: boolean;
}
