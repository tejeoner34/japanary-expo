import { useEffect, useMemo } from 'react';
import { Animated, StyleSheet, View, ViewStyle } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type SkeletonProps = {
  style?: ViewStyle;
};

export function Skeleton({ style }: SkeletonProps) {
  const scheme = useColorScheme();
  const baseColor = scheme === 'dark' ? '#333333' : '#e5e7eb';
  const highlightColor = scheme === 'dark' ? '#444444' : '#f3f4f6';

  const opacity = useMemo(() => new Animated.Value(0.4), []);

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 0.8, duration: 700, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <View style={[styles.base, { backgroundColor: baseColor }, style]}>
      <Animated.View style={[StyleSheet.absoluteFill, { backgroundColor: highlightColor, opacity }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
    borderRadius: 4,
  },
});