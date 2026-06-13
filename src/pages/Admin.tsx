import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Users, BookOpen, ClipboardList, BarChart3, Shield, RefreshCw, Download, TrendingUp, UserCheck, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { LESSONS } from '../data/lessons';
import { QUIZZES } from '../data/quizzes';
import { DEMO_USERS } from '../data/users';
import type { User } from '../types';

const ROLE_COLORS: Record<string, string> = {
  student: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  teacher: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  admin: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
};

export default function Admin() {
  const { user } = useAuth();
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'analytics'>('overview');

  useEffect(() => {
    const registered: User[] = JSON.parse(localStorage.getItem('all_users') || '[]');
    setAllUsers([...DEMO_USERS, ...registered]);
  }, []);

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white dark:bg-gray-800 rounded-2xl p-10 shadow-lg">
          <Shield size={40} className="mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 mb-4">Bu sahifa faqat administratorlar uchun</p>
          <Link to="/dashboard" className="bg-primary-600 text-white px-6 py-2 rounded-xl hover:bg-primary-700 text-sm">Orqaga</Link>
        </div>
      </div>
    );
  }

  const usersByRole = [
    { name: "O'quvchi", value: allUsers.filter(u => u.role === 'student').length, fill: '#6366f1' },
    { name: "O'qituvchi", value: allUsers.filter(u => u.role === 'teacher').length, fill: '#10b981' },
    { name: 'Admin', value: allUsers.filter(u => u.role === 'admin').length, fill: '#8b5cf6' },
  ];

  const lessonCompletionData = LESSONS.map(l => ({
    name: l.title.substring(0, 10) + '..',
    bajarilgan: Math.floor(Math.random() * 50) + 10,
  }));

  const testScoreData = QUIZZES.map(q => ({
    name: q.category.substring(0, 10),
    ball: Math.floor(Math.random() * 40) + 55,
  }));

  const changeUserRole = (userId: string, newRole: User['role']) => {
    if (DEMO_USERS.find(u => u.id === userId)) return;
    const registered: User[] = JSON.parse(localStorage.getItem('all_users') || '[]');
    const updated = registered.map(u => u.id === userId ? { ...u, role: newRole } : u);
    localStorage.setItem('all_users', JSON.stringify(updated));
    setAllUsers(prev => prev.map(u => u.id === userId ? { ...u, role: newRole } : u));
  };

  const resetDemoData = () => {
    localStorage.removeItem('custom_lessons');
    localStorage.removeItem('custom_questions');
    window.location.reload();
  };

  const exportCSV = () => {
    const headers = ['ID', 'Ism', 'Email', 'Rol', 'Sana'];
    const rows = allUsers.map(u => [u.id, u.full_name, u.email, u.role, new Date(u.created_at).toLocaleDateString('uz-UZ')]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'foydalanuvchilar.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const STATS = [
    { label: 'Jami foydalanuvchilar', value: allUsers.length, icon: Users, color: 'bg-primary-500' },
    { label: 'Darslar', value: LESSONS.length, icon: BookOpen, color: 'bg-blue-500' },
    { label: 'Testlar', value: QUIZZES.length, icon: ClipboardList, color: 'bg-green-500' },
    { label: 'Faol o\'quvchilar', value: allUsers.filter(u => u.role === 'student').length, icon: UserCheck, color: 'bg-purple-500' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-purple-700 to-indigo-800 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-1">Admin Panel</h1>
              <p className="text-purple-200">Platformaning to'liq boshqaruvi</p>
            </div>
            <div className="flex gap-2">
              <button onClick={exportCSV} className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                <Download size={16} /> CSV export
              </button>
              <button onClick={resetDemoData} className="flex items-center gap-2 bg-red-500/80 hover:bg-red-500 px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                <RefreshCw size={16} /> Demo reset
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map(stat => (
            <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className={`${stat.color} w-12 h-12 rounded-xl flex items-center justify-center text-white mb-3`}>
                <stat.icon size={22} />
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[{ key: 'overview', label: 'Ko\'rinish', icon: BarChart3 }, { key: 'users', label: 'Foydalanuvchilar', icon: Users }, { key: 'analytics', label: 'Analitika', icon: TrendingUp }].map(t => (
            <button key={t.key} onClick={() => setActiveTab(t.key as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${activeTab === t.key ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Foydalanuvchilar rol bo'yicha</h3>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={usersByRole} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                    {usersByRole.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Darslar bajarilishi</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={lessonCompletionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="bajarilgan" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Test natijalari (o'rtacha %)</h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={testScoreData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Bar dataKey="ball" fill="#10b981" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Platform kontenti</h3>
              <div className="space-y-4">
                {[
                  { label: 'Nashr etilgan darslar', value: LESSONS.filter(l => l.status === 'published').length, total: LESSONS.length, color: 'bg-blue-500' },
                  { label: 'Faol testlar', value: QUIZZES.length, total: QUIZZES.length, color: 'bg-green-500' },
                  { label: 'O\'quvchilar soni', value: allUsers.filter(u => u.role === 'student').length, total: allUsers.length, color: 'bg-purple-500' },
                ].map(item => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-300">{item.label}</span>
                      <span className="font-medium text-gray-900 dark:text-white">{item.value}/{item.total}</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full">
                      <div className={`h-full rounded-full ${item.color}`} style={{ width: `${(item.value / item.total) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users */}
        {activeTab === 'users' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="p-5 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
              <h2 className="font-semibold text-gray-900 dark:text-white">Barcha foydalanuvchilar ({allUsers.length})</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                  <tr>
                    {['Ism', 'Email', 'Rol', 'Sana', 'Amallar'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                  {allUsers.map(u => {
                    const isDemo = DEMO_USERS.find(d => d.id === u.id);
                    return (
                      <tr key={u.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">{u.full_name}</td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{u.email}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${ROLE_COLORS[u.role]}`}>
                            {u.role === 'student' ? "O'quvchi" : u.role === 'teacher' ? "O'qituvchi" : 'Admin'}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{new Date(u.created_at).toLocaleDateString('uz-UZ')}</td>
                        <td className="px-4 py-3">
                          {!isDemo ? (
                            <select
                              value={u.role}
                              onChange={e => changeUserRole(u.id, e.target.value as User['role'])}
                              className="text-xs px-2 py-1 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 focus:outline-none focus:ring-1 focus:ring-primary-500"
                            >
                              <option value="student">O'quvchi</option>
                              <option value="teacher">O'qituvchi</option>
                              <option value="admin">Admin</option>
                            </select>
                          ) : (
                            <span className="text-xs text-gray-400">Demo</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Activity size={16} /> So'nggi faoliyat
              </h3>
              <div className="space-y-3">
                {[
                  { action: "Yangi o'quvchi ro'yxatdan o'tdi", time: '5 daqiqa oldin', type: 'user' },
                  { action: "Ali Karimov 'Algoritmlar' darsini yakunladi", time: '15 daqiqa oldin', type: 'lesson' },
                  { action: "Malika Yusupova 'Kiberxavfsizlik' testini topshirdi (85%)", time: '32 daqiqa oldin', type: 'test' },
                  { action: "Yangi dars qo'shildi: 'Veb-texnologiyalar'", time: '1 soat oldin', type: 'content' },
                  { action: "Barno Rahimova kursni yakunladi", time: '2 soat oldin', type: 'achievement' },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${
                      item.type === 'user' ? 'bg-blue-100 text-blue-600' :
                      item.type === 'lesson' ? 'bg-green-100 text-green-600' :
                      item.type === 'test' ? 'bg-yellow-100 text-yellow-600' :
                      item.type === 'achievement' ? 'bg-purple-100 text-purple-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {item.type === 'user' ? '👤' : item.type === 'lesson' ? '📚' : item.type === 'test' ? '✅' : item.type === 'achievement' ? '🏆' : '📝'}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-800 dark:text-gray-200">{item.action}</p>
                      <p className="text-xs text-gray-400 dark:text-gray-500">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Eng faol o'quvchilar (demo)</h3>
                <div className="space-y-3">
                  {['Ali Karimov', 'Barno Rahimova', 'Jasur Nazarov', 'Kamola Xasanova', 'Dilnoza Mirzayeva'].map((name, i) => (
                    <div key={name} className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 flex items-center justify-center text-xs font-bold">{i + 1}</span>
                      <span className="flex-1 text-sm text-gray-700 dark:text-gray-200">{name}</span>
                      <span className="text-xs text-gray-500">{8 - i} dars</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Platforma statistikasi</h3>
                <div className="space-y-3">
                  {[
                    { label: 'Jami o\'qilgan darslar', value: '1,247' },
                    { label: 'Jami topshirilgan testlar', value: '432' },
                    { label: 'O\'rtacha test bali', value: '73%' },
                    { label: 'Kurs yakunlovchi o\'quvchilar', value: '12' },
                    { label: 'Bugungi yangi foydalanuvchilar', value: '8' },
                  ].map(s => (
                    <div key={s.label} className="flex justify-between py-2 border-b border-gray-100 dark:border-gray-700">
                      <span className="text-sm text-gray-600 dark:text-gray-300">{s.label}</span>
                      <span className="text-sm font-semibold text-gray-900 dark:text-white">{s.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
