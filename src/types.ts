export type Tab = 'health' | 'communication' | 'community' | 'companionship';

export interface PetStats {
  steps: number;
  calories: number;
  sleepHours: number;
  sleepMinutes: number;
}

export interface Milestone {
  id: string;
  date: string;
  title: string;
  imageUrl: string;
  size: 'small' | 'large';
}

export interface Story {
  id: string;
  author: string;
  authorAvatar: string;
  location: string;
  time: string;
  title: string;
  content: string;
  imageUrl: string;
  likes: string;
  comments: number;
}

export interface Meetup {
  id: string;
  title: string;
  location: string;
  time: string;
  imageUrl: string;
}

export interface Message {
  id: string;
  sender: 'pet' | 'user';
  text: string;
  time?: string;
  isTyping?: boolean;
}
