import { Redirect } from 'expo-router';
import { useAuth } from '../hooks/useAuth';

export default function ProtectedRoute({ children }: { children?: React.ReactNode }) {
  const { isUserLogged } = useAuth();
  if (!isUserLogged) {
    return <Redirect href="/auth/login" />;
  }
  return <>{children}</>;
}