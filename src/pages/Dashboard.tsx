import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Trophy, BarChart3, Clock, ArrowRight, Star, CheckCircle2, Target } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, PieChart, Pie, Cell } from 'recharts';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../hooks/useProgress';
import { LESSONS } from '../data/lessons';
import { QUIZZES } from '../data/quizzes';

const BADGES = [
  { id: '1', title: 'Birinchi qadam', description: '1 ta darsni tugatdingiz', icon: '🎯', threshold: 1 },
  { id: '2', title: 'Faol o\'quvchi', description: '3 ta darsni tugatdingiz', icon: '📚', threshold: 3 },
  { id: '3', title: 'Dasturchi', description: '5 ta darsni tugatdingiz', icon: '💻', threshold: 5 },
  { id: '4', title: 'Informatik', description: 'Barcha darslarni tugatdingiz', icon: '🏆', threshold: 8 },
  { id: '5', title: 'Test ustasi', description: '3 ta testdan o\'tdingiz', icon: '⭐', threshold: 1 },
  { id: '6', title: 'Bilimdon', description: '90%+ natija qo\'lga kiriting', icon: '🌟', threshold: 90 },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { progress, testResults, getCompletedCount, getAverageScore } = useProgress(user?.id);

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-500 mb-4">Kirish talab etiladi</p>
        <Link to="/login" className="bg-primary-600 text-white px-6 py-2 rounded-xl hover:bg-primary-700">Kirish</Link>
      </div>
    </div>
  );

  const completedCount = getCompletedCount();
  const avgScore = getAverageScore();
  const avgTestScore = testResults.length > 0 ? Math.round(testResults.reduce((s, r) => s + r.percentage, 0) / testResults.length) : 0;
  const totalTime = completedCount * 50;

  // Chart data
  const progressData = LESSONS.map(l => {
    const p = progress.find(p => p.lesson_id === l.id);
    return { name: l.title.substring(0, 12) + '..', value: p?.status === 'completed' ? 100 : p?.status === 'in_progress' ? 50 : 0 };
  });

  const testChartData = testResults.slice(-6).map((r, i) => {
    const quiz = QUIZZES.find(q => q.id === r.quiz_id);
    return { name: quiz?.category.substring(0, 8) || `Test ${i + 1}`, score: r.percentage };
  });

  const earnedBadges = BADGES.filter(b => {
    if (b.id === '5') return testResults.length >= b.threshold;
    if (b.id === '6') return avgTestScore >= b.threshold;
    return completedCount >= b.threshold;
  });

  const STATS = [
    { label: 'Tugatilgan darslar', value: `${completedCount}/${LESSONS.length}`, icon: BookOpen, color: 'bg-blue-500', change: '+2 oxirgi hafta' },
    { label: 'O\'rtacha test bali', value: `${avgTestScore}%`, icon: Trophy, color: 'bg-yellow-500', change: `${testResults.length} ta test` },
    { label: 'O\'rtacha dars bali', value: `${avgScore}%`, icon: BarChart3, color: 'bg-green-500', change: `${completedCount} ta dars` },
    { label: 'Sarflangan vaqt', value: `${totalTime} min`, icon: Clock, color: 'bg-purple-500', change: `Taxminiy` },
  ];

  const nextLesson = LESSONS.find(l => {
    const p = progress.find(p => p.lesson_id === l.id);
    return !p || p.status !== 'completed';
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-700 to-indigo-700 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold">Salom, {user.full_name.split(' ')[0]}! 👋</h1>
              <p className="text-primary-200 mt-1">
                {completedCount === 0 ? "Birinchi darsni boshlang!" : `${completedCount} ta darsni muvaffaqiyatli tugatdingiz!`}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-bold">
                {user.full_name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold">{user.full_name}</p>
                <p className="text-sm text-primary-200 capitalize">
                  {user.role === 'student' ? "O'quvchi" : user.role === 'teacher' ? "O'qituvchi" : 'Administrator'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {STATS.map(stat => (
            <div key={stat.label} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-3">
                <div className={`${stat.color} w-10 h-10 rounded-xl flex items-center justify-center text-white`}>
                  <stat.icon size={18} />
                </div>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{stat.label}</p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{stat.change}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Progress chart */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Darslar bo'yicha progress</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={progressData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                <Tooltip formatter={(v) => [`${v}%`, 'Progress']} />
                <Area type="monotone" dataKey="value" stroke="#6366f1" fill="#e0e7ff" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Test results chart */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Test natijalari</h3>
            {testChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={testChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
                  <Tooltip formatter={(v) => [`${v}%`, 'Ball']} />
                  <Area type="monotone" dataKey="score" stroke="#10b981" fill="#d1fae5" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-48 flex items-center justify-center text-gray-400 dark:text-gray-500">
                <div className="text-center">
                  <Target size={32} className="mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Hali test topshirilmagan</p>
                  <Link to="/tests" className="mt-2 text-primary-600 dark:text-primary-400 text-xs hover:underline block">Test topshirish →</Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Next lesson */}
          <div className="lg:col-span-2 space-y-6">
            {nextLesson && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <ArrowRight size={16} className="text-primary-600" /> Keyingi tavsiya etilgan dars
                </h3>
                <div className="flex items-start gap-4 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl">
                  <div className="w-12 h-12 bg-primary-600 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen size={22} className="text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{nextLesson.title}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{nextLesson.description}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1"><Clock size={12} /> {nextLesson.duration} min</span>
                      <span className="text-xs bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 px-2 py-0.5 rounded-full">{nextLesson.difficulty}</span>
                    </div>
                  </div>
                  <Link to={`/lessons/${nextLesson.id}`} className="flex-shrink-0 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium px-4 py-2 rounded-xl transition-colors">
                    Boshlash
                  </Link>
                </div>
              </div>
            )}

            {/* Recent test results */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">So'nggi test natijalari</h3>
              {testResults.length > 0 ? (
                <div className="space-y-3">
                  {testResults.slice(-5).reverse().map(r => {
                    const quiz = QUIZZES.find(q => q.id === r.quiz_id);
                    return (
                      <div key={r.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-xl">
                        <div>
                          <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{quiz?.title || 'Test'}</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">{new Date(r.created_at).toLocaleDateString('uz-UZ')}</p>
                        </div>
                        <div className={`text-sm font-bold ${r.percentage >= 70 ? 'text-green-600' : r.percentage >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
                          {r.percentage}%
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <Trophy size={32} className="mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Hali test topshirilmagan</p>
                  <Link to="/tests" className="mt-2 text-primary-600 dark:text-primary-400 text-sm hover:underline block">Testlarga o'tish →</Link>
                </div>
              )}
            </div>
          </div>

          {/* Badges */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Star size={16} className="text-yellow-500" /> Yutuqlar
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {BADGES.map(badge => {
                const earned = earnedBadges.find(b => b.id === badge.id);
                return (
                  <div key={badge.id} className={`p-3 rounded-xl border text-center transition-all ${earned ? 'border-yellow-300 bg-yellow-50 dark:bg-yellow-900/20' : 'border-gray-200 dark:border-gray-600 opacity-40 grayscale'}`}>
                    <div className="text-2xl mb-1">{badge.icon}</div>
                    <p className="text-xs font-semibold text-gray-800 dark:text-gray-200">{badge.title}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{badge.description}</p>
                  </div>
                );
              })}
            </div>
            {earnedBadges.length === 0 && (
              <p className="text-xs text-center text-gray-400 mt-2">Darslarni tugatib yutuqlarni qo'lga kiriting!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
