export enum AppStage {
  LANDING = 'LANDING',
  GALLERY = 'GALLERY',
  CONFESSION = 'CONFESSION',
  SUCCESS = 'SUCCESS'
}

export interface Memory {
  id: number;
  date: string;
  title: string;
  description: string;
  image: string;
}

export interface PoemResponse {
  poem: string;
}