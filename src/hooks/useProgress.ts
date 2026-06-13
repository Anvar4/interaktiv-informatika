import { useState, useEffect, useCallback } from 'react';
import type { Progress, TestResult } from '../types';

export function useProgress(userId: string | undefined) {
  const [progress, setProgress] = useState<Progress[]>([]);
  const [testResults, setTestResults] = useState<TestResult[]>([]);

  useEffect(() => {
    if (!userId) return;
    const p: Progress[] = JSON.parse(localStorage.getItem(`progress_${userId}`) || '[]');
    const t: TestResult[] = JSON.parse(localStorage.getItem(`test_results_${userId}`) || '[]');
    setProgress(p);
    setTestResults(t);
  }, [userId]);

  const updateProgress = useCallback((lessonId: string, status: Progress['status'], score?: number) => {
    if (!userId) return;
    setProgress(prev => {
      const existing = prev.findIndex(p => p.lesson_id === lessonId);
      const updated = [...prev];
      const entry: Progress = {
        id: existing >= 0 ? prev[existing].id : `p-${Date.now()}`,
        user_id: userId,
        lesson_id: lessonId,
        status,
        score: score ?? (existing >= 0 ? prev[existing].score : 0),
        completed_at: status === 'completed' ? new Date().toISOString() : undefined,
      };
      if (existing >= 0) updated[existing] = entry;
      else updated.push(entry);
      localStorage.setItem(`progress_${userId}`, JSON.stringify(updated));
      return updated;
    });
  }, [userId]);

  const saveTestResult = useCallback((result: Omit<TestResult, 'id' | 'created_at'>) => {
    if (!userId) return;
    const newResult: TestResult = {
      ...result,
      id: `tr-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    setTestResults(prev => {
      const updated = [...prev, newResult];
      localStorage.setItem(`test_results_${userId}`, JSON.stringify(updated));
      return updated;
    });
  }, [userId]);

  const getLessonProgress = useCallback((lessonId: string) => {
    return progress.find(p => p.lesson_id === lessonId);
  }, [progress]);

  const getCompletedCount = useCallback(() => {
    return progress.filter(p => p.status === 'completed').length;
  }, [progress]);

  const getAverageScore = useCallback(() => {
    const completed = progress.filter(p => p.status === 'completed' && p.score > 0);
    if (!completed.length) return 0;
    return Math.round(completed.reduce((sum, p) => sum + p.score, 0) / completed.length);
  }, [progress]);

  return { progress, testResults, updateProgress, saveTestResult, getLessonProgress, getCompletedCount, getAverageScore };
}
