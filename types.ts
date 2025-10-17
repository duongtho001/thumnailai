
export enum AppState {
  UPLOAD,
  PROCESSING,
  RESULTS,
  ERROR,
}

export interface AvatarStyleInfo {
  id: string;
  name: string;
  description: string;
  prompt: string;
  color: string;
  emotion: string;
  imageUrl: string;
}

export interface GeneratedAvatar {
  style: AvatarStyleInfo;
  url: string;
}
