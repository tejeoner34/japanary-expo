import AuthModuleLayout from '@/auth/layout/AuthModuleLayout';
import RegisterForm from '@/auth/components/RegisterForm';
import { useAuth } from '@/auth/hooks/useAuth';
import CustomText from '@/common/components/ui/CustomText';
import { Spinner } from '@/common/components/ui';
import { useTheme } from '@/hooks/use-theme';

export default function RegisterScreen() {
  const theme = useTheme();
  const { errorMessage, isFetching, signUpUser } = useAuth();

  if (isFetching) return <Spinner />;
  return (
    <AuthModuleLayout>
      <CustomText tag="h1" text="Sign Up" />
      <CustomText
        tag="h4"
        text="Create an account to create decks and flash cards and access them from different devices"
        styles={{ textAlign: 'center' }}
      />
      <RegisterForm onFormSubmit={signUpUser} />
      {errorMessage ? (
        <CustomText tag="p" text={errorMessage} styles={{ textAlign: 'center', color: theme.error }} />
      ) : null}
    </AuthModuleLayout>
  );
}