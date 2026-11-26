import { useIonRouter } from '@ionic/react';
import { Check, List } from 'lucide-react';
import { useState } from 'react';

import { ButtonGhost } from '../ui/ButtonGhost';

import { isLessonComplete } from './progress';
import type { Lesson } from './types';

import './LessonMenu.css';

interface LessonMenuProps {
  lessons: Lesson[];
  currentSlug: string;
}

export const LessonMenu: React.FC<LessonMenuProps> = ({ lessons, currentSlug }) => {
  const router = useIonRouter();
  const [open, setOpen] = useState(false);

  const goTo = (slug: string) => {
    setOpen(false);
    if (slug !== currentSlug) router.push(`/lessons/${slug}`, 'none', 'replace');
  };

  return (
    <div className="lesson-menu">
      <ButtonGhost icon={<List size={16} aria-hidden="true" />} onClick={() => setOpen((v) => !v)}>
        Lecciones
      </ButtonGhost>
      {open && (
        <>
          <button
            type="button"
            className="lesson-menu-backdrop"
            aria-label="Cerrar menú de lecciones"
            onClick={() => setOpen(false)}
          />
          <div className="lesson-menu-panel">
            {lessons.map((lesson, i) => {
              const totalExercises = lesson.blocks.filter((b) => b.type === 'exercise').length;
              const done = isLessonComplete(lesson.slug, totalExercises);
              const active = lesson.slug === currentSlug;
              return (
                <button
                  key={lesson.slug}
                  type="button"
                  className={`lesson-menu-item ${active ? 'is-active' : ''}`}
                  onClick={() => goTo(lesson.slug)}
                >
                  <span>
                    {i + 1}. {lesson.title}
                  </span>
                  {done && <Check size={16} color="var(--color-success)" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
