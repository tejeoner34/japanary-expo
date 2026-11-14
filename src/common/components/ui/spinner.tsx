import { ActivityIndicator, StyleSheet, View, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export type SpinnerProps = {
  color?: string;
  size?: number | 'small' | 'large';
  show?: boolean;
  children?: React.ReactNode;
  style?: ViewStyle;
};

export function Spinner({ color, size = 'large', show = true, children, style }: SpinnerProps) {
  const theme = useTheme();
  if (!show) {
    return null;
  }
  return (
    <View style={[styles.container, style]}>
      <ActivityIndicator color={color ?? theme.textSecondary} size={size} />
      {children ? <View style={styles.content}>{children}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    gap: 8,
  },
  content: {
    alignItems: 'center',
  },
});