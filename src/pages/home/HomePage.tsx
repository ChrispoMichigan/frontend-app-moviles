import { IonContent, IonPage, useIonRouter } from '@ionic/react';
import { Sparkles } from 'lucide-react';

import { clearSession, getUser } from '../../shared/auth/session';
import { ButtonGhost } from '../../shared/ui/ButtonGhost';
import '../login/LoginPage.css';

const HomePage: React.FC = () => {
  const router = useIonRouter();
  const user = getUser();

  const logout = () => {
    clearSession();
    router.push('/', 'back', 'replace');
  };

  return (
    <IonPage>
      <IonContent fullscreen className="login-content">
        <div className="login-screen">
          <Sparkles size={36} color="var(--color-primary)" aria-hidden="true" />
          <h1 style={{ fontFamily: 'var(--font-display)', color: 'var(--color-text)', margin: 0 }}>
            {user ? `Hola, ${user.firstName ?? user.email}` : 'Próximamente'}
          </h1>
          {user && <ButtonGhost onClick={logout}>Cerrar sesión</ButtonGhost>}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default HomePage;
