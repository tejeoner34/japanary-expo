import { StyleSheet, Text, TextInput, TextInputProps, View, ViewStyle } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

export type InputProps = TextInputProps & {
  label?: string;
  error?: string;
  wrapperStyle?: ViewStyle;
};

export function Input({ label, error, wrapperStyle, style, ...props }: InputProps) {
  const theme = useTheme();

  return (
    <View style={[styles.wrapper, wrapperStyle]}>
      {label ? <TextInputLabel label={label} /> : null}
      <TextInput
        placeholderTextColor={theme.muted}
        style={[
          styles.input,
          {
            color: theme.text,
            backgroundColor: theme.background,
            borderColor: error ? theme.destructive : theme.border,
          },
          style,
        ]}
        {...props}
      />
      {error ? <TextInputError message={error} /> : null}
    </View>
  );
}

export function TextInputLabel({ label }: { label: string }) {
  const theme = useTheme();
  return <Text style={[styles.label, { color: theme.text }]}>{label}</Text>;
}

export function TextInputError({ message }: { message: string }) {
  const theme = useTheme();
  return <Text style={[styles.error, { color: theme.destructive }]}>{message}</Text>;
}

const styles = StyleSheet.create({
  wrapper: {
    gap: Spacing.one,
  },
  input: {
    height: 40,
    borderWidth: 1,
    borderRadius: Spacing.two,
    paddingHorizontal: Spacing.three,
    fontSize: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
  error: {
    fontSize: 12,
  },
});