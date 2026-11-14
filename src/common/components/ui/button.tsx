import { ActivityIndicator, Pressable, StyleSheet, ViewStyle } from 'react-native';
import { Spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type ButtonVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'destructive'
  | 'outline'
  | 'ghost'
  | 'link';

type ButtonSize = 'default' | 'sm' | 'lg' | 'icon';

export interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  onPress?: () => void;
  style?: ViewStyle;
  children?: React.ReactNode;
}

export function Button({
  variant = 'default',
  size = 'default',
  disabled = false,
  loading = false,
  onPress,
  style,
  children,
}: ButtonProps) {
  const theme = useTheme();

  const isDisabled = disabled || loading;
  return (
    <Pressable
      disabled={isDisabled}
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.base,
        styleByVariant[variant](theme),
        stylesBySize[size],
        pressed && !isDisabled && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}>
      {loading ? (
        <ActivityIndicator color={foregroundByVariant[variant](theme)} />
      ) : (
        children
      )}
    </Pressable>
  );
}

const styleByVariant: Record<ButtonVariant, (theme: Record<string, string>) => ViewStyle> = {
  default: (theme) => ({ backgroundColor: theme.primary }),
  primary: (theme) => ({ backgroundColor: theme.ctaPrimary }),
  secondary: (theme) => ({ backgroundColor: theme.ctaSecondary }),
  destructive: (theme) => ({ backgroundColor: theme.destructive }),
  outline: (theme) => ({
    backgroundColor: theme.background,
    borderWidth: 1,
    borderColor: theme.border,
  }),
  ghost: () => ({ backgroundColor: 'transparent' }),
  link: () => ({ backgroundColor: 'transparent' }),
};

const foregroundByVariant: Record<ButtonVariant, (theme: Record<string, string>) => string> = {
  default: (theme) => theme.primaryForeground,
  primary: (theme) => theme.primaryForeground,
  secondary: (theme) => theme.primaryForeground,
  destructive: (theme) => theme.destructiveForeground,
  outline: (theme) => theme.text,
  ghost: (theme) => theme.text,
  link: (theme) => theme.primary,
};

const stylesBySize: Record<ButtonSize, ViewStyle> = {
  default: { height: 40, paddingHorizontal: Spacing.four, borderRadius: Spacing.two },
  sm: { height: 36, paddingHorizontal: Spacing.three, borderRadius: Spacing.two },
  lg: { height: 44, paddingHorizontal: Spacing.five, borderRadius: Spacing.two },
  icon: { height: 40, width: 40, borderRadius: Spacing.two },
};

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.5,
  },
});