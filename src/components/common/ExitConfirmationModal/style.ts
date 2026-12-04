import { StyleSheet } from "react-native";

import { fp, hp, wp } from "@/utils/responsive";

export const accentColor = "#e74c3c";

export const createStyles = (width: number, height: number) => StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: wp(24, width),
    paddingVertical: hp(24, height),
  },
  container: {
    width: "100%",
    backgroundColor: "#1e1e1e",
    borderRadius: wp(28, width),
    paddingHorizontal: wp(32, width),
    paddingVertical: hp(32, height),
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#333",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: hp(10, height) },
    shadowOpacity: 0.5,
    shadowRadius: wp(20, width),
    elevation: wp(10, width),
  },
  iconContainer: {
    width: wp(80, width),
    aspectRatio: 1,
    borderRadius: wp(40, width),
    backgroundColor: "rgba(231, 76, 60, 0.1)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: hp(20, height),
  },
  title: {
    fontSize: fp(24, width),
    lineHeight: fp(28, width),
    fontWeight: "900",
    color: "#fff",
    textAlign: "center",
    marginBottom: hp(12, height),
    letterSpacing: wp(1, width),
  },
  message: {
    fontSize: fp(16, width),
    color: "#aaa",
    textAlign: "center",
    lineHeight: fp(24, width),
    marginBottom: hp(32, height),
  },
  buttonContainer: {
    flexDirection: "row",
    gap: wp(12, width),
    width: "100%",
  },
  button: {
    flex: 1,
    minHeight: hp(56, height),
    borderRadius: wp(16, width),
    justifyContent: "center",
    alignItems: "center",
  },
  cancelButton: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  confirmButton: {
    backgroundColor: accentColor,
    shadowColor: accentColor,
    shadowOffset: { width: 0, height: hp(4, height) },
    shadowOpacity: 0.3,
    shadowRadius: wp(8, width),
    elevation: wp(4, width),
  },
  cancelText: {
    color: "#888",
    fontSize: fp(14, width),
    fontWeight: "800",
    letterSpacing: wp(1, width),
    textAlign: "center",
  },
  confirmText: {
    color: "#fff",
    fontSize: fp(14, width),
    fontWeight: "900",
    letterSpacing: wp(1, width),
    textAlign: "center",
  },
});
