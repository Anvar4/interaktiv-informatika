import { useState, useEffect, useRef } from 'react';
import { ClipboardList, Timer, CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy } from 'lucide-react';
import { QUIZZES, QUESTIONS } from '../data/quizzes';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../hooks/useProgress';

type TestState = 'list' | 'taking' | 'result';

export default function Tests() {
  const { user } = useAuth();
  const { saveTestResult, testResults } = useProgress(user?.id);
  const [state, setState] = useState<TestState>('list');
  const [activeQuiz, setActiveQuiz] = useState<typeof QUIZZES[0] | null>(null);
  const [questions, setQuestions] = useState<typeof QUESTIONS>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [filterCat, setFilterCat] = useState('Barchasi');
  const timerRef = useRef<any>(null);

  const categories = ['Barchasi', ...Array.from(new Set(QUIZZES.map(q => q.category)))];
  const filtered = filterCat === 'Barchasi' ? QUIZZES : QUIZZES.filter(q => q.category === filterCat);

  const startTest = (quiz: typeof QUIZZES[0]) => {
    const qs = QUESTIONS.filter(q => q.quiz_id === quiz.id);
    setActiveQuiz(quiz);
    setQuestions(qs);
    setAnswers({});
    setCurrentQ(0);
    setTimeLeft(qs.length * 60);
    setState('taking');
  };

  useEffect(() => {
    if (state !== 'taking') return;
    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          submitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [state]);

  const submitTest = () => {
    clearInterval(timerRef.current);
    setState('result');
    if (activeQuiz && user) {
      const score = questions.filter(q => answers[q.id] === q.correct_answer).length;
      const percentage = Math.round((score / questions.length) * 100);
      saveTestResult({ user_id: user.id, quiz_id: activeQuiz.id, score, percentage, answers });
    }
  };

  const score = questions.filter(q => answers[q.id] === q.correct_answer).length;
  const percentage = questions.length > 0 ? Math.round((score / questions.length) * 100) : 0;

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const getResultForQuiz = (quizId: string) => {
    return testResults.filter(r => r.quiz_id === quizId).sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())[0];
  };

  if (state === 'taking' && activeQuiz) {
    const q = questions[currentQ];
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-4 py-4">
          <div className="max-w-3xl mx-auto flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-900 dark:text-white">{activeQuiz.title}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{currentQ + 1}/{questions.length} savol</p>
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-lg ${timeLeft < 60 ? 'bg-red-100 text-red-600' : 'bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'}`}>
              <Timer size={18} /> {formatTime(timeLeft)}
            </div>
          </div>
          {/* Progress */}
          <div className="max-w-3xl mx-auto mt-3 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div className="h-full bg-primary-600 rounded-full transition-all" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
          </div>
        </div>

        <div className="flex-1 flex items-center justify-center px-4 py-8">
          <div className="w-full max-w-3xl">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
              <p className="text-lg font-semibold text-gray-900 dark:text-white mb-6">{q.question}</p>
              <div className="space-y-3 mb-6">
                {q.options.map(opt => (
                  <button key={opt} onClick={() => setAnswers(prev => ({ ...prev, [q.id]: opt }))}
                    className={`w-full text-left px-4 py-4 rounded-xl border text-sm font-medium transition-all ${
                      answers[q.id] === opt
                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                        : 'border-gray-200 dark:border-gray-600 hover:border-primary-300 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200'
                    }`}>
                    {opt}
                  </button>
                ))}
              </div>
              <div className="flex justify-between">
                {currentQ > 0 && (
                  <button onClick={() => setCurrentQ(q => q - 1)} className="px-4 py-2 border border-gray-200 dark:border-gray-600 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
                    ← Oldingi
                  </button>
                )}
                <div className="ml-auto">
                  {currentQ < questions.length - 1 ? (
                    <button onClick={() => setCurrentQ(q => q + 1)} className="flex items-center gap-2 px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-medium transition-colors">
                      Keyingi <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button onClick={submitTest} className="flex items-center gap-2 px-6 py-2 bg-green-600 hover:bg-green-700 text-white rounded-xl text-sm font-medium transition-colors">
                      <CheckCircle2 size={16} /> Testni yakunlash
                    </button>
                  )}
                </div>
              </div>
            </div>
            {/* Question nav */}
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {questions.map((_, i) => (
                <button key={i} onClick={() => setCurrentQ(i)}
                  className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
                    i === currentQ ? 'bg-primary-600 text-white' :
                    answers[questions[i].id] ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' :
                    'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
                  }`}>
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (state === 'result' && activeQuiz) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
        <div className="w-full max-w-2xl">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-100 dark:border-gray-700 text-center">
            <div className={`w-20 h-20 rounded-full mx-auto flex items-center justify-center mb-6 ${percentage >= 70 ? 'bg-green-100 dark:bg-green-900/30' : percentage >= 50 ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
              <Trophy size={40} className={percentage >= 70 ? 'text-green-600' : percentage >= 50 ? 'text-yellow-600' : 'text-red-600'} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Test yakunlandi!</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-6">{activeQuiz.title}</p>

            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
                <p className="text-3xl font-bold text-primary-600">{percentage}%</p>
                <p className="text-xs text-gray-500 mt-1">Umumiy ball</p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
                <p className="text-3xl font-bold text-green-600">{score}</p>
                <p className="text-xs text-gray-500 mt-1">To'g'ri javob</p>
              </div>
              <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4">
                <p className="text-3xl font-bold text-red-600">{questions.length - score}</p>
                <p className="text-xs text-gray-500 mt-1">Noto'g'ri</p>
              </div>
            </div>

            <p className={`text-sm font-medium mb-6 ${percentage >= 90 ? 'text-green-600' : percentage >= 70 ? 'text-blue-600' : percentage >= 50 ? 'text-yellow-600' : 'text-red-600'}`}>
              {percentage >= 90 ? "A'lo natija! Mavzuni mukammal o'zlashtirgansiz." :
               percentage >= 70 ? "Yaxshi natija! Biroz ko'proq mashq qilish foydali bo'ladi." :
               percentage >= 50 ? "Qoniqarli. Mavzuni qayta o'qib chiqing va yana urinib ko'ring." :
               "Mavzuni qayta o'rganish tavsiya etiladi."}
            </p>

            {/* Detailed results */}
            <div className="text-left space-y-3 mb-6 max-h-64 overflow-y-auto">
              {questions.map((q, i) => {
                const userAns = answers[q.id];
                const isCorrect = userAns === q.correct_answer;
                return (
                  <div key={q.id} className={`p-3 rounded-xl border text-sm ${isCorrect ? 'border-green-200 bg-green-50 dark:bg-green-900/10' : 'border-red-200 bg-red-50 dark:bg-red-900/10'}`}>
                    <div className="flex items-start gap-2">
                      {isCorrect ? <CheckCircle2 size={14} className="text-green-600 mt-0.5 flex-shrink-0" /> : <XCircle size={14} className="text-red-600 mt-0.5 flex-shrink-0" />}
                      <div>
                        <p className="font-medium text-gray-800 dark:text-gray-200">{i + 1}. {q.question}</p>
                        {!isCorrect && <p className="text-xs text-red-600 dark:text-red-400 mt-1">To'g'ri: {q.correct_answer}</p>}
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{q.explanation}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3">
              <button onClick={() => { setState('list'); setActiveQuiz(null); }} className="flex-1 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 py-3 rounded-xl font-medium transition-colors">
                Testlarga qaytish
              </button>
              <button onClick={() => startTest(activeQuiz)} className="flex-1 flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-3 rounded-xl font-medium transition-colors">
                <RotateCcw size={16} /> Qayta urinish
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Testlar</h1>
          <p className="text-emerald-100">6 ta kategoriya bo'yicha 50+ savol — bilimingizni sinab ko'ring</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mb-8 flex flex-wrap gap-2">
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filterCat === cat ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}>
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(quiz => {
            const qs = QUESTIONS.filter(q => q.quiz_id === quiz.id);
            const lastResult = getResultForQuiz(quiz.id);

            return (
              <div key={quiz.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow">
                <div className="bg-gradient-to-br from-emerald-500 to-teal-600 h-24 flex items-center justify-center">
                  <ClipboardList size={36} className="text-white/80" />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 font-medium px-2 py-1 rounded-full">{quiz.category}</span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{qs.length} savol</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{quiz.title}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-4">{quiz.description}</p>

                  {lastResult && (
                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-500 mb-1">
                        <span>Oxirgi natija</span>
                        <span className={lastResult.percentage >= 70 ? 'text-green-600 font-bold' : 'text-red-600 font-bold'}>{lastResult.percentage}%</span>
                      </div>
                      <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full">
                        <div className={`h-full rounded-full ${lastResult.percentage >= 70 ? 'bg-green-500' : lastResult.percentage >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${lastResult.percentage}%` }} />
                      </div>
                    </div>
                  )}

                  <button onClick={() => startTest(quiz)}
                    className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 rounded-xl transition-colors">
                    {lastResult ? <><RotateCcw size={14} /> Qayta o'tish</> : <><ArrowRight size={14} /> Testni boshlash</>}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
