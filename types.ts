export interface User {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface Message {
  id: string;
  text?: string;
  imageUrl?: string;
  senderId: string;
  timestamp: number;
  isRead: boolean;
}

export interface ChatThread {
  id: string;
  participant: User;
  lastMessage: Message;
  unreadCount: number;
}

export enum AppRoute {
  HOME = '/',
  MESSAGES = '/messages',
  CHAT = '/chat/:id',
  FRIENDS = '/friends',
  PHOTOS = '/photos',
  GROUPS = '/groups',
  MEDICAL = '/medical',
}
