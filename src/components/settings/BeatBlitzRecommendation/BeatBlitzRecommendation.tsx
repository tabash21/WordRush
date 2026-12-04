import { Ionicons } from "@expo/vector-icons";
import { Image } from "expo-image";
import { Alert, Linking, TouchableOpacity, useWindowDimensions, View } from "react-native";

import { ThemedText } from "@/components/common/themed-text";
import { useAppTranslation } from "@/hooks/useAppTranslation";

import { accentColor, createStyles } from "./style";

const beatBlitzStoreUrl = "https://play.google.com/store/apps/details?id=com.tal_ben_shushan.beatblitz&hl=en";
const beatBlitzName = "Beat Blitz";

export const BeatBlitzRecommendation = () => {
  const { t } = useAppTranslation();
  const { width, height } = useWindowDimensions();
  const styles = createStyles(width, height);
  const subtitle = t("common.beat_blitz_subtitle");
  const downloadLabel = t("common.download_on_google_play");

  const openStoreListing = async () => {
    try {
      await Linking.openURL(beatBlitzStoreUrl);
    } catch {
      Alert.alert(t("common.google_play_open_error"));
    }
  };

  return (
    <View style={styles.section}>
      <ThemedText accessibilityRole="header" style={styles.sectionTitle}>
        {t("common.more_games")}
      </ThemedText>
      <TouchableOpacity
        accessibilityRole="link"
        accessibilityLabel={`${beatBlitzName}, ${subtitle}, ${downloadLabel}`}
        onPress={openStoreListing}
        style={styles.link}
      >
        <Image
          source={require("@/assets/images/beat-blitz.png")}
          style={styles.artwork}
          contentFit="contain"
          accessible={false}
        />
        <View style={styles.linkCopy}>
          <ThemedText style={styles.appName}>{beatBlitzName}</ThemedText>
          <ThemedText style={styles.subtitle}>{subtitle}</ThemedText>
          <ThemedText style={styles.downloadLabel}>{downloadLabel}</ThemedText>
        </View>
        <Ionicons name="open-outline" color={accentColor} style={styles.icon} />
      </TouchableOpacity>
    </View>
  );
};
