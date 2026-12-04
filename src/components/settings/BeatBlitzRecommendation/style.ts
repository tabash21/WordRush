import { StyleSheet } from "react-native";

import { fp, hp, wp } from "@/utils/responsive";

export const accentColor = "#e74c3c";

export const createStyles = (width: number, height: number) => StyleSheet.create({
  section: {
    marginTop: hp(16, height),
    paddingHorizontal: wp(16, width),
    paddingVertical: hp(16, height),
    borderRadius: wp(16, width),
    borderWidth: 1,
    borderColor: "rgba(127, 127, 127, 0.2)",
  },
  sectionTitle: {
    fontSize: fp(18, width),
    lineHeight: fp(24, width),
    fontWeight: "bold",
    marginBottom: hp(12, height),
  },
  link: {
    flexDirection: "row",
    alignItems: "center",
    columnGap: wp(12, width),
    paddingHorizontal: wp(14, width),
    paddingVertical: hp(12, height),
    borderRadius: wp(12, width),
    backgroundColor: "rgba(127, 127, 127, 0.1)",
  },
  artwork: {
    width: wp(64, width),
    aspectRatio: 1,
    borderRadius: wp(10, width),
  },
  linkCopy: {
    flex: 1,
    alignItems: "flex-start",
  },
  appName: {
    fontSize: fp(16, width),
    lineHeight: fp(24, width),
    fontWeight: "600",
  },
  subtitle: {
    fontSize: fp(14, width),
    lineHeight: fp(20, width),
    opacity: 0.8,
  },
  downloadLabel: {
    fontSize: fp(14, width),
    lineHeight: fp(20, width),
  },
  icon: {
    fontSize: fp(22, width),
  },
});
