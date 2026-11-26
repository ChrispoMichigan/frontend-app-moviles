const keyFor = (slug: string) => `learndb_progress_${slug}`;

export function getCompletedExerciseIds(slug: string): string[] {
  try {
    const raw = localStorage.getItem(keyFor(slug));
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function markExerciseCompleted(slug: string, exerciseId: string): string[] {
  const current = getCompletedExerciseIds(slug);
  if (current.includes(exerciseId)) return current;
  const next = [...current, exerciseId];
  localStorage.setItem(keyFor(slug), JSON.stringify(next));
  return next;
}

export function isLessonComplete(slug: string, totalExercises: number): boolean {
  return totalExercises > 0 && getCompletedExerciseIds(slug).length >= totalExercises;
}
