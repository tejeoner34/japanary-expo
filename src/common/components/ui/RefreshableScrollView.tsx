import { useCallback } from 'react';
import { ActivityIndicator, ScrollViewProps, StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/use-theme';

const PULL_THRESHOLD = 72;
const MAX_PULL_DISTANCE = 120;
const PULL_RESISTANCE = 0.5;
const ACTIVATION_DISTANCE = 8;

type RefreshableScrollViewProps = ScrollViewProps & {
  onRefresh?: () => void | Promise<unknown>;
};

export default function RefreshableScrollView({
  onRefresh,
  children,
  style,
  contentContainerStyle,
  ...rest
}: RefreshableScrollViewProps) {
  const theme = useTheme();
  const scrollY = useSharedValue(0);
  const startX = useSharedValue(0);
  const startY = useSharedValue(0);
  const pull = useSharedValue(0);
  const active = useSharedValue(false);
  const isRefreshing = useSharedValue(false);

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const runRefresh = useCallback(async () => {
    if (isRefreshing.value) return;

    isRefreshing.set(true);
    pull.set(withTiming(PULL_THRESHOLD, { duration: 150 }));

    try {
      await onRefresh?.();
    } catch {
      // Errors are handled by the caller.
    } finally {
      isRefreshing.set(false);
        pull.set(withTiming(0, { duration: 200 }));
    }
  }, [isRefreshing, onRefresh, pull]);

  const gesture = Gesture.Pan()
    .enabled(!!onRefresh)
    .manualActivation(true)
    .onTouchesDown((event) => {
      active.value = false;
      const touch = event.allTouches[0];
      if (!touch) return;
      startX.value = touch.absoluteX;
      startY.value = touch.absoluteY;
    })
    .onTouchesMove((event, stateManager) => {
      const touch = event.allTouches[0];
      if (!touch) return;

      const deltaX = touch.absoluteX - startX.value;
      const deltaY = touch.absoluteY - startY.value;

      if (isRefreshing.value || scrollY.value > 0) {
        stateManager.fail();
        return;
      }
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 10) {
        stateManager.fail();
        return;
      }
      if (deltaY > ACTIVATION_DISTANCE) {
        active.value = true;
        stateManager.activate();
      } else if (deltaY < -ACTIVATION_DISTANCE) {
        stateManager.fail();
      }
    })
    .onTouchesUp((event, stateManager) => {
      if (!active.value) {
        stateManager.fail();
      }
    })
    .onUpdate((event) => {
      if (scrollY.value > 0) return;
      const distance = Math.max(0, event.translationY) * PULL_RESISTANCE;
      pull.set(Math.min(distance, MAX_PULL_DISTANCE));
    })
    .onEnd(() => {
      if (pull.value >= PULL_THRESHOLD) {
        runOnJS(runRefresh)();
      } else {
      pull.set(withTiming(0, { duration: 200 }));
      }
    })
    .onFinalize(() => {
      active.value = false;
    });

  const indicatorStyle = useAnimatedStyle(() => ({
    height: pull.value,
    opacity: pull.value > 0 ? 1 : 0,
  }));

  return (
    <GestureDetector gesture={gesture}>
      <View style={styles.container}>
        <Animated.View style={[styles.indicator, indicatorStyle]}>
          <ActivityIndicator color={theme.textSecondary} />
        </Animated.View>
        <Animated.ScrollView
          {...rest}
          onScroll={scrollHandler}
          scrollEventThrottle={16}
          style={[styles.scroll, style]}
          contentContainerStyle={contentContainerStyle}>
          {children}
        </Animated.ScrollView>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignSelf: 'stretch',
  },
  indicator: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  scroll: {
    flex: 1,
  },
});
