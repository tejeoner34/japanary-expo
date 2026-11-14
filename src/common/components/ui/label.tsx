import { StyleSheet, Text } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export type LabelProps = {
  children?: React.ReactNode;
};

export function Label({ children }: LabelProps) {
  const theme = useTheme();
  return <Text style={[styles.label, { color: theme.text }]}>{children}</Text>;
}

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: '600',
  },
});