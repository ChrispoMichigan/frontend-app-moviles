import { IonContent, IonPage } from '@ionic/react';
import { Database } from 'lucide-react';
import { useState } from 'react';

import { API_URL } from '../../shared/config/env';
import { GithubIcon } from '../../shared/icons/ProviderIcons';
import { Button3D } from '../../shared/ui/Button3D';

import './LoginPage.css';

const OAUTH_STATE_KEY = 'oauth_state';

const LoginPage: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loginWithGithub = async () => {
    setLoading(true);
    setError('');
    try {
      const state = crypto.randomUUID();
      sessionStorage.setItem(OAUTH_STATE_KEY, state);

      const redirectUri = `${window.location.origin}/auth/github/callback`;
      const params = new URLSearchParams({ redirectUri, state });
      const res = await fetch(`${API_URL}/auth/github/start?${params.toString()}`);
      if (!res.ok) throw new Error('No se pudo iniciar el login con GitHub.');

      const { url } = (await res.json()) as { url: string };
      window.location.href = url;
    } catch {
      setError('No se pudo conectar con el servidor. Intenta de nuevo.');
      setLoading(false);
    }
  };

  return (
    <IonPage>
      <IonContent fullscreen className="login-content">
        <div className="login-screen">
          <div className="login-brand login-wordmark">
            <Database size={36} strokeWidth={2} aria-hidden="true" />
            <h1>Learn DB</h1>
          </div>
          <p className="login-tagline">Aprende SQL jugando.</p>
          <div className="login-actions">
            <Button3D icon={<GithubIcon />} onClick={loginWithGithub} disabled={loading}>
              {loading ? 'Conectando...' : 'GitHub'}
            </Button3D>
            {error && <p className="login-error">{error}</p>}
          </div>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default LoginPage;
