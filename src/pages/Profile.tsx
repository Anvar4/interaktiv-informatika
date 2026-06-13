import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Save, X, Award, BookOpen, CheckCircle2, LogOut, Download } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../hooks/useProgress';
import { LESSONS } from '../data/lessons';
import { QUIZZES } from '../data/quizzes';

export default function Profile() {
  const { user, updateProfile, logout } = useAuth();
  const { progress, testResults, getCompletedCount, getAverageScore } = useProgress(user?.id);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ full_name: user?.full_name || '' });
  const [toast, setToast] = useState('');

  if (!user) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-500 mb-4">Kirish talab etiladi</p>
        <Link to="/login" className="bg-primary-600 text-white px-6 py-2 rounded-xl hover:bg-primary-700">Kirish</Link>
      </div>
    </div>
  );

  const completedCount = getCompletedCount();
  const allCompleted = completedCount === LESSONS.length;

  const handleSave = () => {
    if (form.full_name.trim()) {
      updateProfile({ full_name: form.full_name.trim() });
      setEditing(false);
      setToast('Profil muvaffaqiyatli yangilandi!');
      setTimeout(() => setToast(''), 3000);
    }
  };

  const downloadCertificate = () => {
    const certContent = `
SERTIFIKAT

Ushbu sertifikat

${user.full_name}

tomonidan "Interaktiv Informatika Ta'lim Platformasi"ning
barcha ${LESSONS.length} ta kursini muvaffaqiyatli yakunlaganligini tasdiqlaydi.

O'rtacha ball: ${getAverageScore()}%
Tugatilgan sana: ${new Date().toLocaleDateString('uz-UZ')}

Interaktiv Informatika Ta'lim Platformasi
Raqamli ta'lim platformalarida interaktiv informatika
darslarini loyihalash (BMI loyihasi)
    `;
    const blob = new Blob([certContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Sertifikat_${user.full_name.replace(' ', '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 text-sm">
          <CheckCircle2 size={16} /> {toast}
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Profile card */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden mb-6">
          <div className="bg-gradient-to-r from-primary-600 to-indigo-700 h-28" />
          <div className="px-6 pb-6">
            <div className="flex items-end justify-between -mt-12 mb-4 flex-wrap gap-4">
              <div className="w-20 h-20 rounded-2xl bg-primary-600 border-4 border-white dark:border-gray-800 flex items-center justify-center text-3xl font-bold text-white">
                {user.full_name.charAt(0)}
              </div>
              <div className="flex gap-2">
                {!editing ? (
                  <button onClick={() => setEditing(true)} className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <Edit3 size={14} /> Tahrirlash
                  </button>
                ) : (
                  <>
                    <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 rounded-xl text-sm font-medium text-white transition-colors">
                      <Save size={14} /> Saqlash
                    </button>
                    <button onClick={() => setEditing(false)} className="flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700">
                      <X size={14} /> Bekor
                    </button>
                  </>
                )}
                <button onClick={logout} className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors">
                  <LogOut size={14} /> Chiqish
                </button>
              </div>
            </div>

            {editing ? (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">To'liq ism</label>
                <input
                  value={form.full_name}
                  onChange={e => setForm({ full_name: e.target.value })}
                  className="px-4 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 w-full max-w-xs"
                />
              </div>
            ) : (
              <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{user.full_name}</h2>
            )}
            <p className="text-gray-500 dark:text-gray-400 text-sm">{user.email}</p>
            <span className={`inline-block mt-2 text-xs font-medium px-3 py-1 rounded-full ${
              user.role === 'admin' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' :
              user.role === 'teacher' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' :
              'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300'
            }`}>
              {user.role === 'student' ? "O'quvchi" : user.role === 'teacher' ? "O'qituvchi" : 'Administrator'}
            </span>
            <p className="text-xs text-gray-400 mt-2">Ro'yxatdan o'tgan: {new Date(user.created_at).toLocaleDateString('uz-UZ')}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Tugatilgan darslar', value: `${completedCount}/${LESSONS.length}`, icon: BookOpen, color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20' },
            { label: 'Test natijalari', value: testResults.length, icon: Award, color: 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20' },
            { label: "O'rtacha ball", value: `${getAverageScore()}%`, icon: CheckCircle2, color: 'text-green-600 bg-green-50 dark:bg-green-900/20' },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
              <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mx-auto mb-2`}>
                <s.icon size={18} />
              </div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{s.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Certificate */}
        {allCompleted && (
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-6 mb-6 text-white">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center">
                  <Award size={30} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Tabriklaymiz! 🎉</h3>
                  <p className="text-yellow-100 text-sm">Barcha darslarni muvaffaqiyatli yakunladingiz!</p>
                </div>
              </div>
              <button onClick={downloadCertificate} className="flex items-center gap-2 bg-white text-orange-600 font-semibold px-5 py-2.5 rounded-xl hover:bg-orange-50 transition-colors">
                <Download size={16} /> Sertifikat olish
              </button>
            </div>
          </div>
        )}

        {/* Lessons history */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Darslar tarixi</h3>
          <div className="space-y-3">
            {LESSONS.map(lesson => {
              const p = progress.find(pr => pr.lesson_id === lesson.id);
              return (
                <div key={lesson.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    p?.status === 'completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-600' :
                    p?.status === 'in_progress' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600' :
                    'bg-gray-100 dark:bg-gray-700 text-gray-400'
                  }`}>
                    {p?.status === 'completed' ? <CheckCircle2 size={16} /> : <BookOpen size={14} />}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{lesson.title}</p>
                    <p className="text-xs text-gray-500">
                      {p?.status === 'completed' ? `Tugatildi · Ball: ${p.score}%` :
                       p?.status === 'in_progress' ? 'Jarayonda' : 'Boshlanmagan'}
                    </p>
                  </div>
                  {p?.status !== 'completed' && (
                    <Link to={`/lessons/${lesson.id}`} className="text-xs text-primary-600 dark:text-primary-400 hover:underline">
                      Boshlash →
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Test results */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Test natijalari tarixi</h3>
          {testResults.length > 0 ? (
            <div className="space-y-3">
              {testResults.slice().reverse().map(r => {
                const quiz = QUIZZES.find(q => q.id === r.quiz_id);
                return (
                  <div key={r.id} className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-700">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm flex-shrink-0 ${r.percentage >= 70 ? 'bg-green-100 text-green-700' : r.percentage >= 50 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                      {r.percentage}%
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{quiz?.title}</p>
                      <p className="text-xs text-gray-500">{new Date(r.created_at).toLocaleDateString('uz-UZ')} · {r.score} to'g'ri</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-400">
              <p className="text-sm">Hali test topshirilmagan</p>
              <Link to="/tests" className="mt-2 text-primary-600 dark:text-primary-400 text-sm hover:underline block">Testlarga o'tish →</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
