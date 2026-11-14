import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { useTheme } from '@/hooks/use-theme';

export type BadgeProps = {
  children?: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'outline';
  style?: ViewStyle;
};

export function Badge({ children, variant = 'default', style }: BadgeProps) {
  const theme = useTheme();
  return (
    <View
      style={[
        styles.base,
        { backgroundColor: badgeBgByVariant[variant](theme), borderColor: theme.border },
        variant === 'outline' && styles.outline,
        style,
      ]}>
      <Text style={[styles.text, { color: badgeTextByVariant[variant](theme) }]}>{children}</Text>
    </View>
  );
}

const badgeBgByVariant: Record<string, (theme: Record<string, string>) => string> = {
  default: (theme) => theme.backgroundElement,
  primary: (theme) => theme.primary,
  success: (theme) => theme.success,
  outline: () => 'transparent',
};

const badgeTextByVariant: Record<string, (theme: Record<string, string>) => string> = {
  default: (theme) => theme.text,
  primary: (theme) => theme.primaryForeground,
  success: (theme) => theme.primaryForeground,
  outline: (theme) => theme.text,
};

const styles = StyleSheet.create({
  base: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
  },
  outline: {},
  text: {
    fontSize: 12,
    fontWeight: '600',
  },
});