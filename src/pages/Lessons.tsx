import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Filter, Clock, BookOpen, ChevronRight, CheckCircle2, PlayCircle } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../hooks/useProgress';

const DIFFICULTY_COLORS: Record<string, string> = {
  'Oson': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  "O'rta": 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  'Qiyin': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const CATEGORIES = ['Barchasi', ...Array.from(new Set(LESSONS.map(l => l.category)))];

export default function Lessons() {
  const { user } = useAuth();
  const { getLessonProgress } = useProgress(user?.id);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Barchasi');
  const [difficulty, setDifficulty] = useState('Barchasi');

  const filtered = LESSONS.filter(l => {
    const matchSearch = l.title.toLowerCase().includes(search.toLowerCase()) || l.description.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'Barchasi' || l.category === category;
    const matchDiff = difficulty === 'Barchasi' || l.difficulty === difficulty;
    return matchSearch && matchCat && matchDiff;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-indigo-700 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Informatika Darslari</h1>
          <p className="text-primary-100">8 ta to'liq interaktiv dars — nazariya, amaliyot va testlar bilan</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mb-8 flex flex-wrap gap-4 items-center">
          <div className="relative flex-1 min-w-[200px]">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Darslarni qidiring..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-gray-400" />
            <select
              value={category}
              onChange={e => setCategory(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
            <select
              value={difficulty}
              onChange={e => setDifficulty(e.target.value)}
              className="px-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              {['Barchasi', 'Oson', "O'rta", 'Qiyin'].map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <span className="text-sm text-gray-500 dark:text-gray-400">{filtered.length} ta dars topildi</span>
        </div>

        {/* Lessons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((lesson, idx) => {
            const prog = getLessonProgress(lesson.id);
            const isCompleted = prog?.status === 'completed';
            const isInProgress = prog?.status === 'in_progress';

            return (
              <div key={lesson.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md hover:border-primary-200 dark:hover:border-primary-700 transition-all group">
                {/* Card header */}
                <div className="bg-gradient-to-br from-primary-500 to-indigo-600 h-28 flex items-center justify-center relative">
                  <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
                    <BookOpen size={28} className="text-white" />
                  </div>
                  <div className="absolute top-3 left-3 bg-white/20 text-white text-xs px-2 py-1 rounded-lg font-medium">
                    {idx + 1}-dars
                  </div>
                  {isCompleted && (
                    <div className="absolute top-3 right-3 bg-green-500 text-white text-xs px-2 py-1 rounded-lg flex items-center gap-1 font-medium">
                      <CheckCircle2 size={12} /> Tugallandi
                    </div>
                  )}
                  {isInProgress && !isCompleted && (
                    <div className="absolute top-3 right-3 bg-yellow-500 text-white text-xs px-2 py-1 rounded-lg font-medium">
                      Jarayonda
                    </div>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${DIFFICULTY_COLORS[lesson.difficulty] || ''}`}>
                      {lesson.difficulty}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                      <Clock size={12} /> {lesson.duration} min
                    </span>
                  </div>

                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors leading-snug">
                    {lesson.title}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-4 line-clamp-2 leading-relaxed">
                    {lesson.description}
                  </p>

                  {/* Progress bar */}
                  {prog && (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Progress</span>
                        <span>{isCompleted ? '100%' : isInProgress ? '50%' : '0%'}</span>
                      </div>
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full">
                        <div className={`h-full rounded-full ${isCompleted ? 'w-full bg-green-500' : isInProgress ? 'w-1/2 bg-yellow-500' : 'w-0'}`} />
                      </div>
                    </div>
                  )}

                  <Link
                    to={`/lessons/${lesson.id}`}
                    className="flex items-center justify-center gap-2 w-full bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors"
                  >
                    {isCompleted ? (
                      <><CheckCircle2 size={16} /> Qaytadan ko'rish</>
                    ) : isInProgress ? (
                      <><PlayCircle size={16} /> Davom ettirish</>
                    ) : (
                      <><PlayCircle size={16} /> Darsni boshlash</>
                    )}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <BookOpen size={48} className="mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 dark:text-gray-400">Hech qanday dars topilmadi</p>
            <button onClick={() => { setSearch(''); setCategory('Barchasi'); setDifficulty('Barchasi'); }} className="mt-4 text-primary-600 hover:underline text-sm">
              Filtrlarni tozalash
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
