import { useState } from 'react';
import { CheckCircle2, XCircle, RefreshCw, Filter } from 'lucide-react';
import { TASKS } from '../data/tasks';
import { LESSONS } from '../data/lessons';

const TYPE_LABELS: Record<string, string> = {
  multiple_choice: "Ko'p tanlovli",
  matching: 'Moslash',
  fill_blank: "Bo'sh joy to'ldirish",
  ordering: 'Tartibga solish',
  true_false: "Ha / Yo'q",
};

const TYPE_COLORS: Record<string, string> = {
  multiple_choice: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  matching: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  fill_blank: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
  ordering: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  true_false: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
};

export default function Tasks() {
  const [filter, setFilter] = useState('Barchasi');
  const [results, setResults] = useState<Record<string, { selected: string; correct: boolean; submitted: boolean }>>({});

  const getLessonTitle = (lid: string) => LESSONS.find(l => l.id === lid)?.title || 'Dars';

  const filtered = filter === 'Barchasi' ? TASKS : TASKS.filter(t => TYPE_LABELS[t.type] === filter);

  const handleAnswer = (taskId: string, answer: string) => {
    const task = TASKS.find(t => t.id === taskId);
    if (!task || results[taskId]?.submitted) return;
    const correct = answer === task.correct_answer || answer === JSON.stringify(task.correct_answer);
    setResults(prev => ({ ...prev, [taskId]: { selected: answer, correct, submitted: true } }));
  };

  const resetTask = (taskId: string) => {
    setResults(prev => {
      const updated = { ...prev };
      delete updated[taskId];
      return updated;
    });
  };

  const totalDone = Object.keys(results).length;
  const totalCorrect = Object.values(results).filter(r => r.correct).length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="bg-gradient-to-r from-orange-500 to-red-600 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold mb-2">Interaktiv Topshiriqlar</h1>
          <p className="text-orange-100">20 ta turli xil interaktiv topshiriqlar — bilimingizni sinab ko'ring</p>
          {totalDone > 0 && (
            <div className="mt-4 flex gap-4">
              <div className="bg-white/20 px-4 py-2 rounded-xl text-sm font-medium">
                Bajarildi: {totalDone}/{TASKS.length}
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-xl text-sm font-medium">
                To'g'ri: {totalCorrect}/{totalDone}
              </div>
              <div className="bg-white/20 px-4 py-2 rounded-xl text-sm font-medium">
                Ball: {totalDone > 0 ? Math.round((totalCorrect / totalDone) * 100) : 0}%
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 mb-8 flex flex-wrap gap-2 items-center">
          <Filter size={16} className="text-gray-400" />
          {['Barchasi', ...Object.values(TYPE_LABELS)].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === f ? 'bg-primary-600 text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'}`}>
              {f}
            </button>
          ))}
        </div>

        <div className="grid gap-6">
          {filtered.map(task => {
            const result = results[task.id];
            const lessonTitle = getLessonTitle(task.lesson_id);

            return (
              <div key={task.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="p-6">
                  <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
                    <div>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full mr-2 ${TYPE_COLORS[task.type]}`}>
                        {TYPE_LABELS[task.type]}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">{lessonTitle}</span>
                    </div>
                    {result?.submitted && (
                      <div className={`flex items-center gap-1 text-sm font-medium ${result.correct ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                        {result.correct ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                        {result.correct ? "To'g'ri!" : "Noto'g'ri"}
                      </div>
                    )}
                  </div>

                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">{task.question}</h3>

                  {/* Multiple choice & True/False */}
                  {(task.type === 'multiple_choice' || task.type === 'true_false') && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {task.options.map(opt => (
                        <button key={opt} onClick={() => handleAnswer(task.id, opt)} disabled={result?.submitted}
                          className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                            result?.submitted
                              ? opt === task.correct_answer
                                ? 'border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                                : result.selected === opt
                                  ? 'border-red-400 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                                  : 'border-gray-200 dark:border-gray-600 text-gray-400 opacity-60'
                              : 'border-gray-200 dark:border-gray-600 hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-gray-700 dark:text-gray-200'
                          }`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Fill blank */}
                  {task.type === 'fill_blank' && (
                    <div className="flex flex-wrap gap-2">
                      {task.options.map(opt => (
                        <button key={opt} onClick={() => handleAnswer(task.id, opt)} disabled={result?.submitted}
                          className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
                            result?.submitted
                              ? opt === task.correct_answer
                                ? 'border-green-500 bg-green-50 text-green-700'
                                : result.selected === opt
                                  ? 'border-red-400 bg-red-50 text-red-600'
                                  : 'border-gray-200 text-gray-400 opacity-60'
                              : 'border-gray-300 dark:border-gray-600 hover:border-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-gray-700 dark:text-gray-200'
                          }`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Matching */}
                  {task.type === 'matching' && (
                    <MatchingTask task={task} result={result} onAnswer={(ans: string) => handleAnswer(task.id, ans)} />
                  )}

                  {/* Ordering */}
                  {task.type === 'ordering' && (
                    <OrderingTask task={task} result={result} onAnswer={(ans: string) => handleAnswer(task.id, ans)} />
                  )}

                  {/* Feedback */}
                  {result?.submitted && (
                    <div className={`mt-4 p-4 rounded-xl text-sm ${result.correct ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' : 'bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800'}`}>
                      <p className={`font-medium mb-1 ${result.correct ? 'text-green-700 dark:text-green-300' : 'text-amber-700 dark:text-amber-300'}`}>
                        Izoh:
                      </p>
                      <p className={result.correct ? 'text-green-600 dark:text-green-400' : 'text-amber-600 dark:text-amber-400'}>
                        {task.explanation}
                      </p>
                      <button onClick={() => resetTask(task.id)} className="mt-2 flex items-center gap-1 text-xs underline opacity-70 hover:opacity-100">
                        <RefreshCw size={12} /> Qayta urinish
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MatchingTask({ task, result, onAnswer }: any) {
  const items: string[] = task.options.slice(0, 4);
  const defs: string[] = task.options.slice(4, 8);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (item: string) => {
    if (result?.submitted) return;
    setSelected(item);
  };

  const handleDef = (def: string) => {
    if (!selected || result?.submitted) return;
    setMatches(prev => ({ ...prev, [selected]: def }));
    setSelected(null);
  };

  const handleSubmit = () => {
    if (Object.keys(matches).length < items.length) return;
    onAnswer(JSON.stringify(matches));
  };

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-500 mb-2">Tushunchalar</p>
          {items.map(item => (
            <div key={item} onClick={() => handleSelect(item)}
              className={`px-3 py-2.5 rounded-xl border text-sm font-medium cursor-pointer transition-all ${
                selected === item ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700' :
                matches[item] ? 'border-green-400 bg-green-50 dark:bg-green-900/20 text-green-700' :
                'border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:border-primary-300'
              }`}>
              {item} {matches[item] ? `→ ${matches[item]}` : ''}
            </div>
          ))}
        </div>
        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-500 mb-2">Ta'riflar</p>
          {defs.map(def => (
            <div key={def} onClick={() => handleDef(def)}
              className={`px-3 py-2.5 rounded-xl border text-sm cursor-pointer transition-all ${
                Object.values(matches).includes(def) ? 'border-green-400 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300' :
                selected ? 'border-primary-300 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-gray-700 dark:text-gray-200' :
                'border-gray-200 dark:border-gray-600 text-gray-600 dark:text-gray-300'
              }`}>
              {def}
            </div>
          ))}
        </div>
      </div>
      {!result?.submitted && (
        <button onClick={handleSubmit} disabled={Object.keys(matches).length < items.length}
          className="px-4 py-2 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white text-sm rounded-xl font-medium transition-colors">
          Tekshirish
        </button>
      )}
    </div>
  );
}

function OrderingTask({ task, result, onAnswer }: any) {
  const [order, setOrder] = useState([...task.options]);

  const moveUp = (i: number) => {
    if (i === 0 || result?.submitted) return;
    const next = [...order];
    [next[i - 1], next[i]] = [next[i], next[i - 1]];
    setOrder(next);
  };
  const moveDown = (i: number) => {
    if (i === order.length - 1 || result?.submitted) return;
    const next = [...order];
    [next[i], next[i + 1]] = [next[i + 1], next[i]];
    setOrder(next);
  };

  return (
    <div>
      <div className="space-y-2 mb-4">
        {order.map((item, i) => (
          <div key={item} className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm ${result?.submitted ? 'border-gray-200 dark:border-gray-600' : 'border-gray-200 dark:border-gray-600 bg-gray-50 dark:bg-gray-700'}`}>
            <span className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
            <span className="flex-1 text-gray-700 dark:text-gray-200">{item}</span>
            {!result?.submitted && (
              <div className="flex flex-col gap-0.5">
                <button onClick={() => moveUp(i)} className="text-gray-400 hover:text-gray-600 text-xs px-1">▲</button>
                <button onClick={() => moveDown(i)} className="text-gray-400 hover:text-gray-600 text-xs px-1">▼</button>
              </div>
            )}
          </div>
        ))}
      </div>
      {!result?.submitted && (
        <button onClick={() => onAnswer(JSON.stringify(order))}
          className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm rounded-xl font-medium transition-colors">
          Tartibni tasdiqlash
        </button>
      )}
    </div>
  );
}
