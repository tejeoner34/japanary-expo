import { useCallback, useEffect } from 'react';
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
  onRefresh?: () => void;
  refreshing?: boolean;
};

export default function RefreshableScrollView({
  onRefresh,
  refreshing = false,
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

  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const triggerRefresh = useCallback(() => {
    onRefresh?.();
  }, [onRefresh]);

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

      if (scrollY.value > 0) {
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
      pull.value = Math.min(distance, MAX_PULL_DISTANCE);
    })
    .onEnd(() => {
      if (pull.value >= PULL_THRESHOLD) {
        runOnJS(triggerRefresh)();
      } else {
        pull.value = withTiming(0, { duration: 200 });
      }
    })
    .onFinalize(() => {
      active.value = false;
    });

  useEffect(() => {
    pull.value = withTiming(refreshing ? PULL_THRESHOLD : 0, { duration: 200 });
  }, [refreshing, pull]);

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
