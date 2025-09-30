import React from "react";
import { View, StyleSheet } from "react-native";
import { PanGestureHandler, State } from "react-native-gesture-handler";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedGestureHandler,
  withSpring,
  runOnJS,
} from "react-native-reanimated";

import { useTheme } from "../../theme/ThemeContext";
import GridCell from "./GridCell";

const GameBlock = ({ block, onDrag, onDrop, style }) => {
  const { theme } = useTheme();
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const scale = useSharedValue(1);

  const gestureHandler = useAnimatedGestureHandler({
    onStart: (_, context) => {
      context.startX = translateX.value;
      context.startY = translateY.value;
      scale.value = withSpring(1.1);
      runOnJS(onDrag?.(true));
    },
    onActive: (event, context) => {
      translateX.value = context.startX + event.translationX;
      translateY.value = context.startY + event.translationY;
    },
    onEnd: (event) => {
      scale.value = withSpring(1);

      // Check if dropped on valid position
      const dropResult = runOnJS(
        onDrop?.({
          x: event.absoluteX,
          y: event.absoluteY,
        })
      );

      // Return to original position if drop failed
      if (!dropResult) {
        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      }

      runOnJS(onDrag?.(false));
    },
  });

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
    };
  });

  const renderBlockShape = () => {
    if (!block || !block.shape) return null;

    return block.shape.map((row, rowIndex) => (
      <View key={rowIndex} style={styles.row}>
        {row.map((cell, colIndex) => (
          <View key={colIndex} style={styles.cellContainer}>
            {cell === 1 && (
              <GridCell filled={true} color={block.color} size={30} />
            )}
          </View>
        ))}
      </View>
    ));
  };

  return (
    <PanGestureHandler onGestureEvent={gestureHandler}>
      <Animated.View style={[styles.container, style, animatedStyle]}>
        {renderBlockShape()}
      </Animated.View>
    </PanGestureHandler>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
  },
  cellContainer: {
    width: 30,
    height: 30,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default GameBlock;
