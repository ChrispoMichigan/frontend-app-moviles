import { IonContent, IonPage, useIonRouter } from '@ionic/react';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import { clearSession, getUser } from '../../shared/auth/session';
import { LessonMenu } from '../../shared/lesson/LessonMenu';
import { LessonRenderer } from '../../shared/lesson/LessonRenderer';
import { inferColumns, seedTable } from '../../shared/lesson/sql/engine';
import type { DataTableBlock } from '../../shared/lesson/types';
import { ButtonGhost } from '../../shared/ui/ButtonGhost';

import { LESSONS } from './registry';

import './LessonPage.css';

const LessonPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const router = useIonRouter();
  const user = getUser();
  const lesson = LESSONS.find((l) => l.slug === slug);

  useEffect(() => {
    if (!lesson) return;
    const seedBlock = lesson.blocks.find(
      (b): b is DataTableBlock => b.type === 'dataTable' && b.caption === 'videogames',
    );
    if (seedBlock) seedTable('videogames', inferColumns(seedBlock.columns, seedBlock.rows), seedBlock.rows);
  }, [lesson]);

  const logout = () => {
    clearSession();
    router.push('/', 'back', 'replace');
  };

  if (!lesson) {
    return (
      <IonPage>
        <IonContent fullscreen className="lesson-content">
          <div className="lesson-header">
            <h1 className="lesson-title">Lección no encontrada</h1>
            <ButtonGhost onClick={() => router.push('/home', 'back', 'replace')}>Volver</ButtonGhost>
          </div>
        </IonContent>
      </IonPage>
    );
  }

  return (
    <IonPage>
      <IonContent fullscreen className="lesson-content">
        <div className="lesson-header">
          <div className="lesson-header-top">
            <LessonMenu lessons={LESSONS} currentSlug={lesson.slug} />
          </div>
          <h1 className="lesson-title">{lesson.title}</h1>
          {user && (
            <div className="lesson-header-user">
              <span>{user.firstName ?? user.email}</span>
              <ButtonGhost onClick={logout}>Cerrar sesión</ButtonGhost>
            </div>
          )}
        </div>
        <LessonRenderer lesson={lesson} />
      </IonContent>
    </IonPage>
  );
};

export default LessonPage;
