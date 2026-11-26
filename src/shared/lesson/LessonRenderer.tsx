import { useState } from 'react';

import { CodeBlock } from '../ui/CodeBlock';
import { DataTable } from '../ui/DataTable';
import { SqlExercise } from '../ui/SqlExercise';

import { getCompletedExerciseIds, markExerciseCompleted } from './progress';
import type { InlineSegment, Lesson } from './types';

import './LessonRenderer.css';

const Segments: React.FC<{ segments: InlineSegment[] }> = ({ segments }) => (
  <>
    {segments.map((seg, i) =>
      seg.kind === 'code' ? <code key={i}>{seg.text}</code> : <span key={i}>{seg.text}</span>,
    )}
  </>
);

interface LessonRendererProps {
  lesson: Lesson;
}

export const LessonRenderer: React.FC<LessonRendererProps> = ({ lesson }) => {
  const [completedIds, setCompletedIds] = useState(() => getCompletedExerciseIds(lesson.slug));

  const exerciseBlocks = lesson.blocks.filter((b) => b.type === 'exercise');
  const totalExercises = exerciseBlocks.length;
  const firstPendingId = exerciseBlocks.find((b) => !completedIds.includes(b.id))?.id;

  return (
    <div className="lesson-blocks">
      {lesson.blocks.map((block, i) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2 key={i} className={`lesson-heading level-${block.level}`}>
                {block.text}
              </h2>
            );
          case 'paragraph':
            return (
              <p key={i} className="lesson-paragraph">
                <Segments segments={block.segments} />
              </p>
            );
          case 'codeBlock':
            return <CodeBlock key={i} code={block.code} />;
          case 'calloutTip':
            return (
              <div key={i} className="lesson-callout">
                <p className="lesson-callout-title">{block.title}</p>
                <p>
                  <Segments segments={block.segments} />
                </p>
              </div>
            );
          case 'dataTable':
            return <DataTable key={i} columns={block.columns} rows={block.rows} caption={block.caption} />;
          case 'exercise': {
            const isCompleted = completedIds.includes(block.id);
            // Se revela de a uno: un ejercicio futuro (ni completado ni el actual) no se renderiza.
            if (!isCompleted && block.id !== firstPendingId) return null;
            return (
              <SqlExercise
                key={block.id}
                prompt={block.prompt}
                canonicalSql={block.canonicalSql}
                placeholder={block.placeholder}
                index={exerciseBlocks.findIndex((b) => b.id === block.id) + 1}
                total={totalExercises}
                completed={isCompleted}
                onComplete={() => setCompletedIds(markExerciseCompleted(lesson.slug, block.id))}
              />
            );
          }
          default:
            return null;
        }
      })}
    </div>
  );
};
