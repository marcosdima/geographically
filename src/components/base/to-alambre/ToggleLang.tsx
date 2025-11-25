import type { LayoutChangeEvent, ViewProps } from 'react-native';
import { Pressable, StyleSheet, Text, View as RNView } from 'react-native';
import { useLang, useLightDark } from '@config';
import { View } from '@base';
import { createAnimatedComponent, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const AnimatedText = createAnimatedComponent(Text);
const AnimatedLine = createAnimatedComponent(RNView);

export default ({ style }: ViewProps) => {
  const { currentLang, changeLang } = useLang();
  const { theme: { color } } = useLightDark();
  const width = useSharedValue(0);
  const progress = useSharedValue(currentLang === 'es' ? 1 : 0);

  const leftTextStyle = useAnimatedStyle(() => {
    // when progress=0 (EN selected) => fontSize ~16, when progress=1 => ~14
    const fontSize = 26 - (12 * progress.value);
    const weight = progress.value < 0.5 ? '700' : '400';
    return { fontSize, fontWeight: weight };
  });

  const rightTextStyle = useAnimatedStyle(() => {
    // when progress=1 (ES selected) => fontSize ~16, when progress=0 => ~14
    const fontSize = 14 + (12 * progress.value);
    const weight = progress.value > 0.5 ? '700' : '400';
    return { fontSize, fontWeight: weight };
  });

  const lineAnimStyle = useAnimatedStyle(() => {
    const total = width.value || 0;
    const half = total / 2;
    const lineW = Math.max(16, total * 0.3); // line width (min 16)
    const offset = (half - lineW) / 2; // center inside half
    const translateX = progress.value * half + offset;
    return {
      width: lineW,
      transform: [{ translateX }],
      backgroundColor: color,
    };
  });

  const handleLayuot = (event: LayoutChangeEvent) => {
    const { width: layoutWidth } = event.nativeEvent.layout;
    width.value = withSpring(layoutWidth);
  };

  return (
    <View
      style={[styles.container, style]}
      onLayout={handleLayuot}
    >
      <RNView style={styles.row}>
        <Pressable
          style={styles.option}
          onPress={() => {
            changeLang('en');
            progress.value = withSpring(0);
          }}
        >
          <AnimatedText
            style={[
              styles.optionText,
              { color },
              leftTextStyle,
            ]}
          >
            En
          </AnimatedText>
        </Pressable>

        <Pressable
          style={styles.option}
          onPress={() => {
            changeLang('es');
            progress.value = withSpring(1);
          }}
        >
          <AnimatedText
            style={[
              styles.optionText,
              { color },
              rightTextStyle,
            ]}
          >
            Es
          </AnimatedText>
        </Pressable>
      </RNView>

      <RNView style={styles.lineContainer} pointerEvents="none">
        <AnimatedLine style={[styles.line, lineAnimStyle]} />
      </RNView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    aspectRatio: 3,
    justifyContent: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  option: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    textAlign: 'center',
    fontSize: 14,
    color: '#000',
  },
  lineContainer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 6,
    height: 10,
    justifyContent: 'center',
    pointerEvents: 'none',
  },
  line: {
    height: 3,
    borderRadius: 2,
    alignSelf: 'flex-start', // animated translateX will position it
  },
});
