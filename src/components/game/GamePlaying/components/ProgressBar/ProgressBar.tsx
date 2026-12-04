import { useEffect, useState } from "react";
import { Animated } from "react-native";

import { useGameContext } from "@/context/GameContext";
import { useTurnContext } from "@/context/TurnContext";
import { styles } from "./style";

interface ProgressBarProps {
  topInset: number;
}

export const ProgressBar = ({ topInset }: ProgressBarProps) => {
  const { settings } = useGameContext();
  const { timeLeft } = useTurnContext();

  const roundTimer = settings.roundTimer;
  const timePassedPercentage = ((roundTimer - timeLeft) / roundTimer) * 100;
  const [progressAnim] = useState(() => new Animated.Value(timePassedPercentage));

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: timePassedPercentage,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [progressAnim, timePassedPercentage]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ["0%", "100%"],
  });

  return (
    <Animated.View style={[styles.container, { top: topInset }]}>
      <Animated.View
        style={[
          styles.fill,
          {
            width: progressWidth,
          },
        ]}
      />
    </Animated.View>
  );
};
