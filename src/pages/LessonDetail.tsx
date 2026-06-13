import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, BookOpen, Target, Star, ChevronDown, ChevronUp, PlayCircle } from 'lucide-react';
import { LESSONS } from '../data/lessons';
import { TASKS } from '../data/tasks';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../hooks/useProgress';

export default function LessonDetail() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { getLessonProgress, updateProgress } = useProgress(user?.id);
  const navigate = useNavigate();

  const lesson = LESSONS.find(l => l.id === id);
  const lessonIdx = LESSONS.findIndex(l => l.id === id);
  const nextLesson = LESSONS[lessonIdx + 1];
  const prevLesson = LESSONS[lessonIdx - 1];

  const tasks = TASKS.filter(t => t.lesson_id === id);
  const progress = getLessonProgress(id || '');

  const [activeSection, setActiveSection] = useState<'theory' | 'task' | 'quiz'>('theory');
  const [expandedTerms, setExpandedTerms] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [taskAnswer, setTaskAnswer] = useState<string | null>(null);
  const [taskFeedback, setTaskFeedback] = useState<{ correct: boolean; explanation: string } | null>(null);

  if (!lesson) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <p className="text-gray-500">Dars topilmadi</p>
        <Link to="/lessons" className="mt-4 text-primary-600 hover:underline inline-block">← Darslarga qaytish</Link>
      </div>
    </div>
  );

  const handleComplete = () => {
    const quizTask = tasks[0];
    let score = 80;
    if (quizSubmitted && quizTask) {
      const correct = quizAnswers[quizTask.id] === quizTask.correct_answer;
      score = correct ? 100 : 70;
    }
    updateProgress(lesson.id, 'completed', score);
    navigate('/lessons');
  };

  const handleTaskAnswer = (task: typeof tasks[0], answer: string) => {
    setTaskAnswer(answer);
    const correct = answer === task.correct_answer;
    setTaskFeedback({ correct, explanation: task.explanation });
  };

  const handleQuizSubmit = () => {
    setQuizSubmitted(true);
  };

  const startLesson = () => {
    if (!progress || progress.status === 'not_started') {
      updateProgress(lesson.id, 'in_progress');
    }
  };

  React.useEffect(() => { startLesson(); }, []);

  const DIFFICULTY_COLORS: Record<string, string> = {
    'Oson': 'bg-green-100 text-green-700',
    "O'rta": 'bg-yellow-100 text-yellow-700',
    'Qiyin': 'bg-red-100 text-red-700',
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-700 to-indigo-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Link to="/lessons" className="inline-flex items-center gap-2 text-primary-200 hover:text-white text-sm mb-4 transition-colors">
            <ArrowLeft size={16} /> Barcha darslarga qaytish
          </Link>
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full bg-white/20`}>{lesson.difficulty}</span>
                <span className="flex items-center gap-1 text-xs text-primary-200"><Clock size={12} /> {lesson.duration} daqiqa</span>
                <span className="text-xs text-primary-200">{lessonIdx + 1}/{LESSONS.length}-dars</span>
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold">{lesson.title}</h1>
              <p className="text-primary-200 mt-2">{lesson.description}</p>
            </div>
            {progress?.status === 'completed' && (
              <div className="flex items-center gap-2 bg-green-500/20 border border-green-400/30 px-4 py-2 rounded-xl text-green-300">
                <CheckCircle2 size={18} /> Tugallandi
              </div>
            )}
          </div>

          {/* Tabs */}
          <div className="flex gap-2 mt-6">
            {[
              { key: 'theory', label: 'Nazariya', icon: BookOpen },
              { key: 'task', label: 'Topshiriq', icon: Target },
              { key: 'quiz', label: 'Mini-test', icon: Star },
            ].map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveSection(tab.key as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeSection === tab.key
                    ? 'bg-white text-primary-700'
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
              >
                <tab.icon size={15} /> {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Theory */}
            {activeSection === 'theory' && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Nazariya</h2>
                <div className="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                  {lesson.content}
                </div>
              </div>
            )}

            {/* Tasks */}
            {activeSection === 'task' && (
              <div className="space-y-4">
                {tasks.length > 0 ? tasks.map(task => (
                  <div key={task.id} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{task.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">{task.question}</p>

                    <div className="space-y-2">
                      {task.type === 'multiple_choice' || task.type === 'true_false' ? (
                        task.options.map(opt => (
                          <button
                            key={opt}
                            onClick={() => handleTaskAnswer(task, opt)}
                            disabled={!!taskFeedback}
                            className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                              taskFeedback
                                ? opt === task.correct_answer
                                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                                  : taskAnswer === opt
                                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'
                                    : 'border-gray-200 dark:border-gray-600 text-gray-500'
                                : 'border-gray-200 dark:border-gray-600 hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-gray-700 dark:text-gray-200'
                            }`}
                          >
                            {opt}
                          </button>
                        ))
                      ) : task.type === 'fill_blank' ? (
                        <div className="space-y-2">
                          {task.options.map(opt => (
                            <button key={opt} onClick={() => handleTaskAnswer(task, opt)} disabled={!!taskFeedback}
                              className={`mr-2 mb-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                                taskFeedback
                                  ? opt === task.correct_answer ? 'border-green-500 bg-green-50 text-green-700' : taskAnswer === opt ? 'border-red-500 bg-red-50 text-red-700' : 'border-gray-200 text-gray-400'
                                  : 'border-gray-300 hover:border-primary-400 hover:bg-primary-50 text-gray-700 dark:text-gray-200 dark:border-gray-600'
                              }`}>
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : null}
                    </div>

                    {taskFeedback && (
                      <div className={`mt-4 p-4 rounded-xl text-sm ${taskFeedback.correct ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300'}`}>
                        <p className="font-semibold mb-1">{taskFeedback.correct ? '✓ To\'g\'ri!' : '✗ Noto\'g\'ri'}</p>
                        <p>{taskFeedback.explanation}</p>
                        <button onClick={() => { setTaskFeedback(null); setTaskAnswer(null); }} className="mt-2 text-xs underline opacity-70 hover:opacity-100">Qayta urinish</button>
                      </div>
                    )}
                  </div>
                )) : (
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center border border-gray-100 dark:border-gray-700">
                    <Target size={40} className="mx-auto text-gray-300 mb-3" />
                    <p className="text-gray-500">Bu dars uchun topshiriqlar tez kunda qo'shiladi</p>
                  </div>
                )}
              </div>
            )}

            {/* Quiz */}
            {activeSection === 'quiz' && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Mini-test</h2>
                {!quizSubmitted ? (
                  <div className="space-y-6">
                    {tasks.slice(0, 3).map((task, qi) => (
                      <div key={task.id}>
                        <p className="font-medium text-gray-800 dark:text-gray-200 mb-3">{qi + 1}. {task.question}</p>
                        <div className="space-y-2">
                          {task.options.slice(0, 4).map(opt => (
                            <label key={opt} className="flex items-center gap-3 p-3 rounded-xl border cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                              <input type="radio" name={task.id} value={opt}
                                onChange={() => setQuizAnswers(prev => ({ ...prev, [task.id]: opt }))}
                                className="accent-primary-600"
                              />
                              <span className="text-sm text-gray-700 dark:text-gray-300">{opt}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                    <button onClick={handleQuizSubmit} disabled={Object.keys(quizAnswers).length < Math.min(tasks.length, 3)}
                      className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold py-3 rounded-xl transition-colors">
                      Javoblarni tekshirish
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {tasks.slice(0, 3).map((task, qi) => {
                      const userAns = quizAnswers[task.id];
                      const isCorrect = userAns === task.correct_answer;
                      return (
                        <div key={task.id} className={`p-4 rounded-xl border ${isCorrect ? 'border-green-300 bg-green-50 dark:bg-green-900/20' : 'border-red-300 bg-red-50 dark:bg-red-900/20'}`}>
                          <p className="font-medium text-sm text-gray-800 dark:text-gray-200 mb-1">{qi + 1}. {task.question}</p>
                          <p className="text-xs text-gray-600 dark:text-gray-400">
                            {isCorrect ? '✓ To\'g\'ri' : `✗ Noto'g'ri. To'g'ri javob: ${task.correct_answer}`}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{task.explanation}</p>
                        </div>
                      );
                    })}
                    <div className="bg-primary-50 dark:bg-primary-900/20 p-4 rounded-xl">
                      <p className="text-primary-700 dark:text-primary-300 font-semibold">
                        Natija: {tasks.slice(0, 3).filter(t => quizAnswers[t.id] === t.correct_answer).length} / {Math.min(tasks.length, 3)}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Objectives */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Target size={16} className="text-primary-600" /> O'quv maqsadlari
              </h3>
              <ul className="space-y-2">
                {lesson.objectives.map((obj, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-300">
                    <CheckCircle2 size={14} className="text-green-500 mt-0.5 flex-shrink-0" /> {obj}
                  </li>
                ))}
              </ul>
            </div>

            {/* Key terms */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
              <button
                onClick={() => setExpandedTerms(!expandedTerms)}
                className="flex items-center justify-between w-full font-semibold text-gray-900 dark:text-white"
              >
                <span className="flex items-center gap-2 text-sm"><BookOpen size={16} className="text-primary-600" /> Kalit atamalar</span>
                {expandedTerms ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {expandedTerms && (
                <div className="mt-3 space-y-3">
                  {lesson.key_terms.map((t, i) => (
                    <div key={i} className="border-l-2 border-primary-400 pl-3">
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{t.term}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{t.definition}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Complete button */}
            <button
              onClick={handleComplete}
              className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors"
            >
              <CheckCircle2 size={18} /> Darsni yakunlash
            </button>

            {/* Navigation */}
            <div className="flex gap-2">
              {prevLesson && (
                <Link to={`/lessons/${prevLesson.id}`} className="flex-1 flex items-center justify-center gap-1 border border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm py-2.5 rounded-xl transition-colors">
                  <ArrowLeft size={14} /> Oldingi
                </Link>
              )}
              {nextLesson && (
                <Link to={`/lessons/${nextLesson.id}`} className="flex-1 flex items-center justify-center gap-1 bg-primary-600 hover:bg-primary-700 text-white text-sm py-2.5 rounded-xl transition-colors">
                  Keyingi <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
