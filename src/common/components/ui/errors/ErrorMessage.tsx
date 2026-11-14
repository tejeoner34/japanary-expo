import { StyleSheet, Text } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export type ErrorMessageProps = {
  message: string;
};

export default function ErrorMessage({ message }: ErrorMessageProps) {
  const theme = useTheme();
  return <Text style={[styles.error, { color: theme.error }]}>{message}</Text>;
}

const styles = StyleSheet.create({
  error: {
    fontSize: 12,
  },
});