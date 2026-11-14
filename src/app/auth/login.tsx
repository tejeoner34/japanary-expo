import { Link } from 'expo-router';
import AuthModuleLayout from '@/auth/layout/AuthModuleLayout';
import LoginForm from '@/auth/components/LoginForm';
import { useAuth } from '@/auth/hooks/useAuth';
import CustomText from '@/common/components/ui/CustomText';
import { Spinner } from '@/common/components/ui';
import { useTheme } from '@/hooks/use-theme';

export default function LoginScreen() {
  const theme = useTheme();
  const { errorMessage, isFetching, signInUser } = useAuth();

  if (isFetching) return <Spinner />;
  return (
    <AuthModuleLayout>
      <CustomText tag="h1" text="Sign In" />
      <LoginForm onFormSubmit={signInUser} />
      {errorMessage ? (
        <CustomText tag="p" text={errorMessage} styles={{ textAlign: 'center', color: theme.error }} />
      ) : null}
      <Link href="/auth/register" style={{ alignSelf: 'center' }}>
        <CustomText tag="p" text="Don't have an account? Register" styles={{ textAlign: 'center' }} />
      </Link>
    </AuthModuleLayout>
  );
}