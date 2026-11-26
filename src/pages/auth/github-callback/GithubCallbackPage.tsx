import { IonContent, IonPage, useIonRouter } from '@ionic/react';
import { useEffect, useRef, useState } from 'react';

import { saveSession } from '../../../shared/auth/session';
import { API_URL } from '../../../shared/config/env';
import { ButtonGhost } from '../../../shared/ui/ButtonGhost';
import '../../login/LoginPage.css';
import './GithubCallbackPage.css';

const OAUTH_STATE_KEY = 'oauth_state';
const LOGIN_SUCCESS_REDIRECT = '/lessons/consultas-select-basicas';

interface Outcome {
  code: string | null;
  error: string | null;
}

function readOutcomeFromUrl(): Outcome {
  const params = new URLSearchParams(window.location.search);
  const code = params.get('code');
  const state = params.get('state');
  const providerError = params.get('error');

  const expectedState = sessionStorage.getItem(OAUTH_STATE_KEY);
  sessionStorage.removeItem(OAUTH_STATE_KEY);

  if (providerError) return { code: null, error: 'Inicio de sesión cancelado.' };
  if (!code || !state) return { code: null, error: 'Falta información en la respuesta de GitHub.' };
  if (state !== expectedState) return { code: null, error: 'No se pudo verificar la sesión. Intenta de nuevo.' };
  return { code, error: null };
}

const GithubCallbackPage: React.FC = () => {
  const router = useIonRouter();
  const [outcome] = useState(readOutcomeFromUrl);
  const [errorMessage, setErrorMessage] = useState(outcome.error ?? '');
  const hasRun = useRef(false);

  useEffect(() => {
    if (!outcome.code) return;
    // React.StrictMode monta este efecto dos veces en dev; sin este guard, la
    // segunda pasada volvería a mandar el mismo code (ya consumido por GitHub).
    if (hasRun.current) return;
    hasRun.current = true;

    const redirectUri = `${window.location.origin}/auth/github/callback`;

    fetch(`${API_URL}/auth/github/callback`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: outcome.code, redirectUri }),
    })
      .then(async (res) => {
        if (!res.ok) {
          const body = (await res.json().catch(() => null)) as { error?: string } | null;
          throw new Error(body?.error ?? 'No se pudo iniciar sesión con GitHub.');
        }
        return res.json() as Promise<{
          token: string;
          user: { id: string; email: string; firstName: string | null; lastName: string | null };
        }>;
      })
      .then(({ token, user }) => {
        saveSession(token, user);
        router.push(LOGIN_SUCCESS_REDIRECT, 'forward', 'replace');
      })
      .catch((err: Error) => setErrorMessage(err.message));
  }, [outcome, router]);

  return (
    <IonPage>
      <IonContent fullscreen className="login-content">
        <div className="login-screen">
          {errorMessage ? (
            <>
              <p className="login-error">{errorMessage}</p>
              <ButtonGhost onClick={() => router.push('/', 'back', 'replace')}>Volver</ButtonGhost>
            </>
          ) : (
            <p className="callback-status">Conectando con GitHub...</p>
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default GithubCallbackPage;
