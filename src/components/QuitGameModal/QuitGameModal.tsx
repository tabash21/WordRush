import { ExitConfirmationModal } from "@/components/common/ExitConfirmationModal";
import { useGameContext } from "@/context/GameContext";
import { useAppTranslation } from "@/hooks/useAppTranslation";

export const QuitGameModal = () => {
  const { isQuitModalVisible, setIsQuitModalVisible, onReturnToSetup } = useGameContext();
  const { t } = useAppTranslation();

  if (!isQuitModalVisible) return null;

  return (
    <ExitConfirmationModal
      title={t("modals.exit.title")}
      message={t("modals.exit.message")}
      cancelLabel={t("modals.exit.cancel")}
      confirmLabel={t("modals.exit.confirm")}
      onCancel={() => setIsQuitModalVisible(false)}
      onConfirm={onReturnToSetup}
    />
  );
};
