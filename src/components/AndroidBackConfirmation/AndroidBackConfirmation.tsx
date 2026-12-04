import { useFocusEffect, usePathname } from "expo-router";
import { useCallback, useState } from "react";
import { BackHandler, Platform } from "react-native";

import { ExitConfirmationModal } from "@/components/common/ExitConfirmationModal";
import { useGameContext } from "@/context/GameContext";
import { useAppTranslation } from "@/hooks/useAppTranslation";

import { getAndroidBackAction } from "./utils/getAndroidBackAction/getAndroidBackAction";

export const AndroidBackConfirmation = () => {
  const pathname = usePathname();
  const { gameState, setIsQuitModalVisible } = useGameContext();
  const { t } = useAppTranslation();
  const [isExitPromptVisible, setIsExitPromptVisible] = useState(false);
  const backAction = getAndroidBackAction(pathname, gameState);

  useFocusEffect(useCallback(() => {
    if (Platform.OS !== "android") return;

    const subscription = BackHandler.addEventListener("hardwareBackPress", () => {
      if (backAction === "quitGame") {
        setIsQuitModalVisible(true);
      } else {
        setIsExitPromptVisible(true);
      }

      return true;
    });

    return () => subscription.remove();
  }, [backAction, setIsQuitModalVisible]));

  if (!isExitPromptVisible) return null;

  return (
    <ExitConfirmationModal
      title={t("modals.exit_app.title")}
      message={t("modals.exit_app.message")}
      cancelLabel={t("modals.exit.cancel")}
      confirmLabel={t("modals.exit_app.confirm")}
      onCancel={() => setIsExitPromptVisible(false)}
      onConfirm={() => {
        setIsExitPromptVisible(false);
        BackHandler.exitApp();
      }}
    />
  );
};
