import { StyleSheet } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { useToast, ToastVariant } from './use-toast';

const toastColorByVariant: Record<ToastVariant, string> = {
  default: '#ffffff',
  success: '#ecfdf5',
  destructive: '#fef2f2',
};

const textColorByVariant: Record<ToastVariant, string> = {
  default: '#111827',
  success: '#065f46',
  destructive: '#991b1b',
};

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ThemedView pointerEvents="box-none" style={styles.viewport}>
      {toasts.map(({ id, title, description, variant = 'default' }) => (
        <ThemedView key={id} style={[styles.toast, { backgroundColor: toastColorByVariant[variant] }]}>
          <ThemedText style={{ color: textColorByVariant[variant] }}>{title}</ThemedText>
          {description ? (
            <ThemedText style={[styles.description, { color: textColorByVariant[variant] }]}>
              {description}
            </ThemedText>
          ) : null}
        </ThemedView>
      ))}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  viewport: {
    position: 'absolute',
    top: Spacing.six,
    left: Spacing.three,
    right: Spacing.three,
    zIndex: 100,
    alignItems: 'center',
    gap: Spacing.two,
  },
  toast: {
    borderRadius: Spacing.two,
    paddingVertical: Spacing.three,
    paddingHorizontal: Spacing.four,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    maxWidth: 420,
    alignSelf: 'stretch',
  },
  description: {
    marginTop: Spacing.one,
  },
});