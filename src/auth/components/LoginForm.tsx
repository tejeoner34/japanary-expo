import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { EMAIL_REQUIREMENT_OPTIONS, PASSWORD_REQUIREMENT_OPTIONS } from '../utils';
import { Button, Input } from '@/common/components/ui';
import ErrorMessage from '@/common/components/ui/errors/ErrorMessage';
import { StyleSheet, View } from 'react-native';
import { Spacing } from '@/constants/theme';

type FormFields = {
  email: string;
  password: string;
};

interface LoginFormProps {
  onFormSubmit: (data: FormFields) => void;
}

export default function LoginForm({ onFormSubmit }: LoginFormProps) {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormFields>();

  const onSubmit: SubmitHandler<FormFields> = (data) => {
    onFormSubmit(data);
  };

  return (
    <View style={styles.form}>
      <Controller
        control={control}
        name="email"
        rules={EMAIL_REQUIREMENT_OPTIONS}
        render={({ field: { onChange, value } }) => (
          <Input
            placeholder="email..."
            value={value}
            onChangeText={onChange}
            autoCapitalize="none"
            keyboardType="email-address"
            textContentType="username"
          />
        )}
      />
      {errors.email?.message ? <ErrorMessage message={errors.email.message} /> : null}
      <Controller
        control={control}
        name="password"
        rules={PASSWORD_REQUIREMENT_OPTIONS}
        render={({ field: { onChange, value } }) => (
          <Input
            placeholder="password..."
            value={value}
            onChangeText={onChange}
            secureTextEntry
            textContentType="password"
          />
        )}
      />
      {errors.password?.message ? <ErrorMessage message={errors.password.message} /> : null}

      <Button disabled={isSubmitting} variant="default" onPress={handleSubmit(onSubmit)}>
        Login
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: Spacing.two,
  },
});