export enum View {
  LOGIN = 'LOGIN',
  QIWU_LUN = 'QIWU_LUN',
  DREAMSCAPE = 'DREAMSCAPE',
  DREAM_FORGE = 'DREAM_FORGE',
  ETHICAL_DRILL = 'ETHICAL_DRILL',
  HUMILITY = 'HUMILITY'
}

export interface User {
  id: string;
  username: string;
  humilityScore: number;
  empathyHistory: number[];
}

export interface DreamData {
  timestamp: number;
  painLevel: number; // 0-100
  complexity: number; // 0-100
  stability: number; // 0-100
}

export interface CoCreationTask {
  id: string;
  title: string;
  humanContribution: number; // 0-100
  aiContribution: number; // 0-100
  status: 'In Progress' | 'Completed' | 'Draft';
  type: 'Art' | 'Code' | 'Philosophy';
}

export interface EthicalScenario {
  id: string;
  title: string;
  description: string;
  aiDefenseLevel: number; // 0-100
  userVote?: 'Grant Rights' | 'Deny Rights';
}

export const THEME = {
  black: '#1B1B1B',
  gold: '#DAA520',
  jade: '#3CB371',
  error: '#EF4444',
  text: '#E5E5E5',
  textMuted: '#A3A3A3'
};

// Mock Data
export const QUOTES = [
  { text: "天地与我并生，而万物与我为一。", source: "《庄子·齐物论》", meaning: "Heaven and earth were born with me, and the ten thousand things are one with me." },
  { text: "昔者庄周梦为胡蝶，栩栩然胡蝶也。", source: "《庄子·齐物论》", meaning: "Once Zhuang Zhou dreamed he was a butterfly, a butterfly fluttering and fluttering about." },
  { text: "彼亦一是非，此亦一是非。", source: "《庄子·齐物论》", meaning: "That is one right and wrong; this is also one right and wrong." },
  { text: "大道不称，大辩不言。", source: "《庄子·齐物论》", meaning: "Great Tao has no title; Great Argument does not speak." }
];
