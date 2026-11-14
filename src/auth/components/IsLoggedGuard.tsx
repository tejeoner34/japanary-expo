import { Redirect } from 'expo-router';
import { useAuth } from '../hooks/useAuth';

export default function IsLoggedGuard({ children }: { children?: React.ReactNode }) {
  const { isUserLogged } = useAuth();
  if (isUserLogged) {
    return <Redirect href="/" />;
  }
  return <>{children}</>;
}