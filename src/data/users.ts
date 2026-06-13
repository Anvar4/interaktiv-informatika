import type { User } from '../types';

export const DEMO_USERS: User[] = [
  {
    id: 'student-demo',
    email: 'student@demo.uz',
    full_name: 'Ali Karimov',
    role: 'student',
    created_at: '2024-01-01',
    avatar: '',
  },
  {
    id: 'teacher-demo',
    email: 'teacher@demo.uz',
    full_name: 'Malika Yusupova',
    role: 'teacher',
    created_at: '2024-01-01',
    avatar: '',
  },
  {
    id: 'admin-demo',
    email: 'admin@demo.uz',
    full_name: 'Bobur Toshmatov',
    role: 'admin',
    created_at: '2024-01-01',
    avatar: '',
  },
];

export const DEMO_PASSWORD = '123456';
