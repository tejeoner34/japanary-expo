import { Pressable, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, { runOnJS, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Spacing } from '@/constants/theme';
import { dismissToast, useToast, ToastProps, ToastVariant } from './use-toast';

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

function ToastItem({
  id,
  title,
  description,
  variant = 'default',
}: {
  id: string;
  title: ToastProps['title'];
  description: ToastProps['description'];
  variant?: ToastVariant;
}) {
  const translateX = useSharedValue(0);
  const opacity = useSharedValue(1);

  const dismiss = () => {
    if (id) dismissToast(id);
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-10, 10])
    .failOffsetY([-10, 10])
    .onUpdate((e) => {
      translateX.value = e.translationX;
      opacity.value = 1 - Math.min(Math.abs(e.translationX) / 180, 0.5);
    })
    .onEnd((e) => {
      const shouldDismiss = Math.abs(e.translationX) > 80 || Math.abs(e.velocityX) > 800;
      if (shouldDismiss) {
        const to = e.translationX >= 0 ? 400 : -400;
        translateX.value = withTiming(to, { duration: 150 });
        opacity.value = withTiming(0, { duration: 150 }, (finished) => {
          if (finished) runOnJS(dismiss)();
        });
      } else {
        translateX.value = withTiming(0);
        opacity.value = withTiming(1);
      }
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    opacity: opacity.value,
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.toast, { backgroundColor: toastColorByVariant[variant] }, animatedStyle]}>
        <View style={styles.row}>
          <View style={styles.content}>
            <ThemedText style={{ color: textColorByVariant[variant] }}>{title}</ThemedText>
            {description ? (
              <ThemedText style={[styles.description, { color: textColorByVariant[variant] }]}>
                {description}
              </ThemedText>
            ) : null}
          </View>
          <Pressable onPress={dismiss} hitSlop={8} accessibilityRole="button" accessibilityLabel="Close notification">
            <ThemedText style={{ color: textColorByVariant[variant] }}>x</ThemedText>
          </Pressable>
        </View>
      </Animated.View>
    </GestureDetector>
  );
}

export function Toaster() {
  const { toasts } = useToast();

  return (
    <ThemedView pointerEvents="box-none" style={styles.viewport}>
      {toasts.map(({ id, title, description, variant = 'default' }) => (
        <ToastItem key={id} id={id!} title={title} description={description} variant={variant} />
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
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.two,
    backgroundColor: 'transparent',
  },
  content: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  description: {
    marginTop: Spacing.one,
  },
});