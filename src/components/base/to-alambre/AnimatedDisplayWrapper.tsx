import React, { useEffect, useRef, useState } from 'react';
import Animated, {
  useSharedValue,
  withTiming,
  useAnimatedStyle,
  withDelay,
} from 'react-native-reanimated';
import { StyleSheet } from 'react-native';

export default ({
  display,
  children,
}: {
  display: 'none' | 'flex';
  children: React.ReactNode;
}) => {
  const prev = useRef(display);
  const opacity = useSharedValue(display === 'none' ? 0 : 1);
  const [mounted, setMounted] = useState(display === 'flex');
  const [animating, setAnimating] = useState(false);

  const becameVisible = prev.current === 'none' && display === 'flex';
  const becameInvisible = prev.current === 'flex' && display === 'none';

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const clearTimer = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };
  useEffect(() => {
    const fadeInDelay = 500;
    const fadeDuration = 700;

    if (becameVisible) {
      clearTimer();
      setMounted(true);
      setAnimating(true);
      opacity.value = withDelay(
        fadeInDelay,
        withTiming(1, { duration: fadeDuration }),
      );
      timerRef.current = setTimeout(() => {
        setAnimating(false);
        timerRef.current = null;
      }, fadeInDelay + fadeDuration);
    }

    if (becameInvisible) {
      clearTimer();
      setAnimating(true);
      const fadeOutDuration = 700;
      opacity.value = withTiming(0, { duration: fadeOutDuration });
      timerRef.current = setTimeout(() => {
        setMounted(false);
        setAnimating(false);
        timerRef.current = null;
      }, fadeOutDuration);
    }

    prev.current = display;

    return () => {
      clearTimer();
    };
  }, [becameInvisible, becameVisible, display, opacity]);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  if (!mounted) return null;

  return (
    <Animated.View
      style={[
        style,
        animating && styles.absolute,
      ]}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
  },
});
