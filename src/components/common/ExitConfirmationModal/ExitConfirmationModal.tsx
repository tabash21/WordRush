import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Modal, TouchableOpacity, useWindowDimensions, View } from "react-native";

import { ThemedText } from "@/components/common/themed-text";
import { fp } from "@/utils/responsive";

import { accentColor, createStyles } from "./style";

interface ExitConfirmationModalProps {
  title: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ExitConfirmationModal = ({
  title,
  message,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
}: ExitConfirmationModalProps) => {
  const { width, height } = useWindowDimensions();
  const styles = createStyles(width, height);

  return (
    <Modal transparent visible animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.iconContainer}>
            <MaterialCommunityIcons
              name="alert-circle-outline"
              size={fp(48, width)}
              color={accentColor}
            />
          </View>

          <ThemedText accessibilityRole="header" style={styles.title}>{title}</ThemedText>
          <ThemedText style={styles.message}>{message}</ThemedText>

          <View style={styles.buttonContainer}>
            <TouchableOpacity
              accessibilityRole="button"
              style={[styles.button, styles.cancelButton]}
              onPress={onCancel}
            >
              <ThemedText style={styles.cancelText}>{cancelLabel}</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity
              accessibilityRole="button"
              style={[styles.button, styles.confirmButton]}
              onPress={onConfirm}
            >
              <ThemedText style={styles.confirmText}>{confirmLabel}</ThemedText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
