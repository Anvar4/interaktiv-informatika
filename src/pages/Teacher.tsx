import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit3, Trash2, Eye, BookOpen, HelpCircle, CheckCircle2, X, Save, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { Lesson, Question } from '../types';
import { LESSONS as SEED_LESSONS } from '../data/lessons';
import { QUESTIONS as SEED_QUESTIONS, QUIZZES } from '../data/quizzes';

export default function Teacher() {
  const { user } = useAuth();
  const [tab, setTab] = useState<'lessons' | 'questions' | 'students'>('lessons');
  const [lessons, setLessons] = useState<Lesson[]>(() => {
    const custom = JSON.parse(localStorage.getItem('custom_lessons') || '[]');
    return [...SEED_LESSONS, ...custom];
  });
  const [questions, setQuestions] = useState<Question[]>(() => {
    const custom = JSON.parse(localStorage.getItem('custom_questions') || '[]');
    return [...SEED_QUESTIONS, ...custom];
  });
  const [showLessonForm, setShowLessonForm] = useState(false);
  const [showQuestionForm, setShowQuestionForm] = useState(false);
  const [editLesson, setEditLesson] = useState<Lesson | null>(null);
  const [toast, setToast] = useState('');

  const [lessonForm, setLessonForm] = useState({ title: '', description: '', content: '', difficulty: "O'rta" as any, duration: 45, category: '', status: 'draft' as any });
  const [questionForm, setQuestionForm] = useState({ quiz_id: 'q1', question: '', opt1: '', opt2: '', opt3: '', opt4: '', correct_answer: '', explanation: '', points: 1 });

  if (!user || (user.role !== 'teacher' && user.role !== 'admin')) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center bg-white dark:bg-gray-800 rounded-2xl p-10 shadow-lg">
          <p className="text-gray-500 mb-4">Bu sahifa faqat o'qituvchilar uchun</p>
          <Link to="/dashboard" className="bg-primary-600 text-white px-6 py-2 rounded-xl hover:bg-primary-700 text-sm">Dashboard</Link>
        </div>
      </div>
    );
  }

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(''), 3000); };

  const saveLesson = () => {
    if (!lessonForm.title) return;
    const custom: Lesson[] = JSON.parse(localStorage.getItem('custom_lessons') || '[]');
    if (editLesson) {
      const updated = lessons.map(l => l.id === editLesson.id ? { ...l, ...lessonForm, updated_at: new Date().toISOString() } : l);
      setLessons(updated);
      const updatedCustom = custom.map(l => l.id === editLesson.id ? { ...l, ...lessonForm } : l);
      localStorage.setItem('custom_lessons', JSON.stringify(updatedCustom));
    } else {
      const newLesson: Lesson = { ...lessonForm, id: `custom-${Date.now()}`, created_by: user.id, created_at: new Date().toISOString(), updated_at: new Date().toISOString(), objectives: [], key_terms: [], order: lessons.length + 1 };
      setLessons([...lessons, newLesson]);
      localStorage.setItem('custom_lessons', JSON.stringify([...custom, newLesson]));
    }
    setShowLessonForm(false);
    setEditLesson(null);
    setLessonForm({ title: '', description: '', content: '', difficulty: "O'rta", duration: 45, category: '', status: 'draft' });
    showToast(editLesson ? 'Dars yangilandi!' : 'Yangi dars yaratildi!');
  };

  const deleteLesson = (id: string) => {
    if (!id.startsWith('custom-')) { showToast('Demo darslarni o\'chirish mumkin emas'); return; }
    setLessons(prev => prev.filter(l => l.id !== id));
    const custom: Lesson[] = JSON.parse(localStorage.getItem('custom_lessons') || '[]');
    localStorage.setItem('custom_lessons', JSON.stringify(custom.filter(l => l.id !== id)));
    showToast('Dars o\'chirildi');
  };

  const saveQuestion = () => {
    if (!questionForm.question || !questionForm.opt1) return;
    const custom: Question[] = JSON.parse(localStorage.getItem('custom_questions') || '[]');
    const newQ: Question = {
      id: `cq-${Date.now()}`,
      quiz_id: questionForm.quiz_id,
      question: questionForm.question,
      options: [questionForm.opt1, questionForm.opt2, questionForm.opt3, questionForm.opt4].filter(Boolean),
      correct_answer: questionForm.correct_answer,
      explanation: questionForm.explanation,
      points: questionForm.points,
    };
    setQuestions([...questions, newQ]);
    localStorage.setItem('custom_questions', JSON.stringify([...custom, newQ]));
    setShowQuestionForm(false);
    setQuestionForm({ quiz_id: 'q1', question: '', opt1: '', opt2: '', opt3: '', opt4: '', correct_answer: '', explanation: '', points: 1 });
    showToast('Yangi savol qo\'shildi!');
  };

  const allStudents: any[] = JSON.parse(localStorage.getItem('all_users') || '[]').filter((u: any) => u.role === 'student');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {toast && (
        <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-2 text-sm">
          <CheckCircle2 size={16} /> {toast}
        </div>
      )}

      <div className="bg-gradient-to-r from-green-600 to-teal-700 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-1">O'qituvchi paneli</h1>
          <p className="text-green-100">Darslar, savollar va o'quvchilarni boshqarish</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Jami darslar', value: lessons.length, icon: BookOpen, color: 'bg-blue-500' },
            { label: 'Jami savollar', value: questions.length, icon: HelpCircle, color: 'bg-purple-500' },
            { label: "O'quvchilar", value: allStudents.length, icon: Users, color: 'bg-green-500' },
          ].map(s => (
            <div key={s.label} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 flex items-center gap-4">
              <div className={`${s.color} w-12 h-12 rounded-xl flex items-center justify-center text-white`}><s.icon size={20} /></div>
              <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</p><p className="text-xs text-gray-500 dark:text-gray-400">{s.label}</p></div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {[{ key: 'lessons', label: 'Darslar', icon: BookOpen }, { key: 'questions', label: 'Savollar', icon: HelpCircle }, { key: 'students', label: "O'quvchilar", icon: Users }].map(t => (
            <button key={t.key} onClick={() => setTab(t.key as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${tab === t.key ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700'}`}>
              <t.icon size={15} /> {t.label}
            </button>
          ))}
        </div>

        {/* Lessons Tab */}
        {tab === 'lessons' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-900 dark:text-white text-lg">Barcha darslar</h2>
              <button onClick={() => { setShowLessonForm(true); setEditLesson(null); }}
                className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                <Plus size={16} /> Yangi dars
              </button>
            </div>

            {showLessonForm && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">{editLesson ? 'Darsni tahrirlash' : 'Yangi dars yaratish'}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { field: 'title', label: 'Dars nomi', placeholder: 'Dars nomi...' },
                    { field: 'category', label: 'Kategoriya', placeholder: 'Masalan: Algoritmlar' },
                  ].map(f => (
                    <div key={f.field}>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{f.label}</label>
                      <input value={(lessonForm as any)[f.field]} onChange={e => setLessonForm(prev => ({ ...prev, [f.field]: e.target.value }))}
                        placeholder={f.placeholder}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  ))}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Qiyinlik</label>
                    <select value={lessonForm.difficulty} onChange={e => setLessonForm(prev => ({ ...prev, difficulty: e.target.value as any }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                      {['Oson', "O'rta", 'Qiyin'].map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Status</label>
                    <select value={lessonForm.status} onChange={e => setLessonForm(prev => ({ ...prev, status: e.target.value as any }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                      <option value="draft">Qoralama</option>
                      <option value="published">Nashr etilgan</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Tavsif</label>
                    <textarea value={lessonForm.description} onChange={e => setLessonForm(prev => ({ ...prev, description: e.target.value }))}
                      rows={2} placeholder="Qisqacha tavsif..."
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Kontent</label>
                    <textarea value={lessonForm.content} onChange={e => setLessonForm(prev => ({ ...prev, content: e.target.value }))}
                      rows={4} placeholder="Dars matni..."
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-4">
                  <button onClick={saveLesson} className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 rounded-xl text-sm font-medium transition-colors">
                    <Save size={14} /> Saqlash
                  </button>
                  <button onClick={() => { setShowLessonForm(false); setEditLesson(null); }} className="flex items-center gap-2 border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 px-5 py-2 rounded-xl text-sm font-medium transition-colors">
                    <X size={14} /> Bekor
                  </button>
                </div>
              </div>
            )}

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                    <tr>
                      {['Nomi', 'Kategoriya', 'Qiyinlik', 'Status', 'Amallar'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {lessons.map(l => (
                      <tr key={l.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white max-w-xs truncate">{l.title}</td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{l.category}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${l.difficulty === 'Oson' ? 'bg-green-100 text-green-700' : l.difficulty === "O'rta" ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>
                            {l.difficulty}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${l.status === 'published' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-600 dark:text-gray-300'}`}>
                            {l.status === 'published' ? 'Nashr' : 'Qoralama'}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex gap-2">
                            <Link to={`/lessons/${l.id}`} className="p-1.5 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"><Eye size={14} /></Link>
                            {l.id.startsWith('custom-') && (
                              <>
                                <button onClick={() => { setEditLesson(l); setLessonForm({ title: l.title, description: l.description, content: l.content, difficulty: l.difficulty, duration: l.duration, category: l.category, status: l.status }); setShowLessonForm(true); }}
                                  className="p-1.5 rounded-lg bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 hover:bg-yellow-100 transition-colors"><Edit3 size={14} /></button>
                                <button onClick={() => deleteLesson(l.id)} className="p-1.5 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 hover:bg-red-100 transition-colors"><Trash2 size={14} /></button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Questions Tab */}
        {tab === 'questions' && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-semibold text-gray-900 dark:text-white text-lg">Test savollari</h2>
              <button onClick={() => setShowQuestionForm(!showQuestionForm)}
                className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-xl text-sm font-medium transition-colors">
                <Plus size={16} /> Yangi savol
              </button>
            </div>

            {showQuestionForm && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-6">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Yangi savol qo'shish</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Test kategoriyasi</label>
                    <select value={questionForm.quiz_id} onChange={e => setQuestionForm(prev => ({ ...prev, quiz_id: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500">
                      {QUIZZES.map(q => <option key={q.id} value={q.id}>{q.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Savol</label>
                    <textarea value={questionForm.question} onChange={e => setQuestionForm(prev => ({ ...prev, question: e.target.value }))}
                      rows={2} placeholder="Savol matni..."
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    {['opt1', 'opt2', 'opt3', 'opt4'].map((f, i) => (
                      <div key={f}>
                        <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Variant {i + 1}</label>
                        <input value={(questionForm as any)[f]} onChange={e => setQuestionForm(prev => ({ ...prev, [f]: e.target.value }))}
                          placeholder={`${i + 1}-variant`}
                          className="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">To'g'ri javob</label>
                      <input value={questionForm.correct_answer} onChange={e => setQuestionForm(prev => ({ ...prev, correct_answer: e.target.value }))}
                        placeholder="To'g'ri variant matni"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Izoh</label>
                      <input value={questionForm.explanation} onChange={e => setQuestionForm(prev => ({ ...prev, explanation: e.target.value }))}
                        placeholder="Tushuntirish..."
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={saveQuestion} className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 rounded-xl text-sm font-medium transition-colors">
                      <Save size={14} /> Saqlash
                    </button>
                    <button onClick={() => setShowQuestionForm(false)} className="flex items-center gap-2 border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 px-5 py-2 rounded-xl text-sm font-medium transition-colors hover:bg-gray-50 dark:hover:bg-gray-700">
                      <X size={14} /> Bekor
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700 border-b border-gray-200 dark:border-gray-600">
                    <tr>
                      {['Savol', 'Test', "To'g'ri javob", 'Ball'].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {questions.slice(0, 30).map(q => {
                      const quiz = QUIZZES.find(qz => qz.id === q.quiz_id);
                      return (
                        <tr key={q.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                          <td className="px-4 py-3 text-sm text-gray-800 dark:text-gray-200 max-w-xs">{q.question}</td>
                          <td className="px-4 py-3 text-xs text-gray-500 dark:text-gray-400">{quiz?.category}</td>
                          <td className="px-4 py-3 text-xs text-green-600 dark:text-green-400 font-medium">{q.correct_answer}</td>
                          <td className="px-4 py-3 text-xs text-gray-500">{q.points}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Students Tab */}
        {tab === 'students' && (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
            <div className="p-5 border-b border-gray-100 dark:border-gray-700">
              <h2 className="font-semibold text-gray-900 dark:text-white">Ro'yxatdan o'tgan o'quvchilar</h2>
            </div>
            {allStudents.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      {['Ism', 'Email', "Ro'yxat sanasi"].map(h => (
                        <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {allStudents.map((s: any) => (
                      <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">{s.full_name}</td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{s.email}</td>
                        <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{new Date(s.created_at).toLocaleDateString('uz-UZ')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-12 text-center text-gray-400">
                <Users size={40} className="mx-auto mb-3 opacity-50" />
                <p>Hali o'quvchi ro'yxatdan o'tmagan</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
