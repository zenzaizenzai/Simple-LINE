import { User, ChatThread, Message } from './types';

export const CURRENT_USER_ID = 'me';

export const MOCK_USERS: Record<string, User> = {
  'user1': { id: 'user1', name: '花子 (孫)', avatarUrl: 'https://picsum.photos/100/100?random=1' },
  'user2': { id: 'user2', name: '太郎 (息子)', avatarUrl: 'https://picsum.photos/100/100?random=2' },
  'user3': { id: 'user3', name: '佐藤さん (友人)', avatarUrl: 'https://picsum.photos/100/100?random=3' },
};

export const INITIAL_THREADS: ChatThread[] = [
  {
    id: 'thread1',
    participant: MOCK_USERS['user1'],
    lastMessage: {
      id: 'm1',
      senderId: 'user1',
      text: 'おばあちゃん、元気？今週末遊びに行くね！',
      timestamp: Date.now() - 1000 * 60 * 60,
      isRead: false
    },
    unreadCount: 1
  },
  {
    id: 'thread2',
    participant: MOCK_USERS['user2'],
    lastMessage: {
      id: 'm2',
      senderId: 'me',
      text: '野菜を送りました。',
      timestamp: Date.now() - 1000 * 60 * 60 * 24,
      isRead: true
    },
    unreadCount: 0
  },
   {
    id: 'thread3',
    participant: MOCK_USERS['user3'],
    lastMessage: {
      id: 'm3',
      senderId: 'user3',
      text: '次回の集まりは公民館です。',
      timestamp: Date.now() - 1000 * 60 * 60 * 48,
      isRead: true
    },
    unreadCount: 0
  }
];

export const MOCK_MESSAGES: Record<string, Message[]> = {
  'thread1': [
    { id: 'm0', senderId: 'me', text: '花子ちゃん、学校はどう？', timestamp: Date.now() - 1000 * 60 * 60 * 2, isRead: true },
    { id: 'm1', senderId: 'user1', text: 'おばあちゃん、元気？今週末遊びに行くね！', timestamp: Date.now() - 1000 * 60 * 60, isRead: false },
  ],
  'thread2': [
    { id: 'm20', senderId: 'user2', text: '母さん、荷物届いたよ。ありがとう。', timestamp: Date.now() - 1000 * 60 * 60 * 25, isRead: true },
    { id: 'm2', senderId: 'me', text: '野菜を送りました。', timestamp: Date.now() - 1000 * 60 * 60 * 24, isRead: true },
  ],
  'thread3': [
      { id: 'm3', senderId: 'user3', text: '次回の集まりは公民館です。', timestamp: Date.now() - 1000 * 60 * 60 * 48, isRead: true },
  ]
};
