import { StyleSheet } from "react-native";
import { getScreenHeight, getScreenWidth } from "../lib/screen";
import { globalStyles } from "./global";

// Base width for scaling (using iPhone 12/13 as reference)
const BASE_WIDTH = 375;
const BASE_HEIGHT = 915;

// Calculate scale factor based on screen width
export const scaleFactor = Math.max(
  Math.min(getScreenWidth() / BASE_WIDTH, 1.5),
  0.8
);
export const heightScaleFactor = getScreenHeight() / BASE_HEIGHT;

// Helper function to scale font size
export const scaleFontSize = (size: number) => Math.round(size * scaleFactor);
export const scaleLineHeight = (size: number) =>
  Math.round(size * heightScaleFactor);

// Helper function to calculate line height as percentage of scaled font size
export const calculateLineHeight = (fontSize: number, percentage: number) =>
  Math.round(scaleFontSize(fontSize) * (percentage / 100));

export const textStyles = StyleSheet.create({
  h1: {
    ...globalStyles.textBold,
    fontSize: scaleFontSize(32),
  },
  h2: {
    ...globalStyles.textBold,
    fontSize: scaleFontSize(24),
  },
  h3: {
    ...globalStyles.textBold,
    fontSize: scaleFontSize(20),
  },
  body: {
    ...globalStyles.textRegular,
    fontSize: scaleFontSize(16),
  },
  displayXLarge: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(28),
    lineHeight: calculateLineHeight(28, 150), // 42/28 = 150%
    letterSpacing: scaleFontSize(-0.28),
  },
  displayLarge: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(24),
    lineHeight: calculateLineHeight(24, 150), // 36/24 = 150%
    letterSpacing: scaleFontSize(-0.24),
  },
  displayMedium: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(20),
    lineHeight: calculateLineHeight(20, 150), // 30/20 = 150%
    letterSpacing: scaleFontSize(-0.2),
  },
  headingLarge: {
    ...globalStyles.textSemiBold,
    fontSize: scaleFontSize(18),
    lineHeight: calculateLineHeight(18, 130), // 23.4/18 = 130%
    letterSpacing: scaleFontSize(-0.18),
  },
  headingMedium: {
    ...globalStyles.textSemiBold,
    fontSize: scaleFontSize(16),
    lineHeight: calculateLineHeight(16, 130), // 20.8/16 = 130%
    letterSpacing: scaleFontSize(-0.16),
  },
  headingSmall: {
    ...globalStyles.textSemiBold,
    fontSize: scaleFontSize(14),
    lineHeight: calculateLineHeight(14, 130), // 18.2/14 = 130%
    letterSpacing: scaleFontSize(-0.14),
  },
  caption: {
    ...globalStyles.textLight,
    fontSize: scaleFontSize(12),
  },
  labelXLarge: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(16),
    lineHeight: calculateLineHeight(16, 140), // 20.8/16 = 140%
    letterSpacing: scaleFontSize(0.32),
  },
  labelLarge: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(16),
    lineHeight: calculateLineHeight(16, 140), // 22.4/16 = 140%
    letterSpacing: scaleFontSize(0.32),
  },
  labelMedium: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(13.5),
    lineHeight: calculateLineHeight(13.5, 140), // 18.2/13.5 = 135%
    letterSpacing: scaleFontSize(0.16),
  },
  labelSmall: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(12),
    lineHeight: calculateLineHeight(12, 140), // 16.8/12 = 140%
    letterSpacing: scaleFontSize(0.12),
  },
  labelXSmall: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(10),
    lineHeight: calculateLineHeight(10, 140), // 14/10 = 140%
    letterSpacing: scaleFontSize(0.1),
  },
  labelXXSmall: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(8),
    lineHeight: calculateLineHeight(8, 140), // 11.2/8 = 140%
    letterSpacing: scaleFontSize(0.08),
  },
  bodyXLarge: {
    ...globalStyles.textLight,
    fontSize: scaleFontSize(18),
    lineHeight: calculateLineHeight(18, 140), // 25.2/18 = 140%
  },
  bodyLarge: {
    ...globalStyles.textLight,
    fontSize: scaleFontSize(16),
    lineHeight: calculateLineHeight(16, 140), // 22.4/16 = 140%
  },
  bodyMedium: {
    ...globalStyles.textLight,
    fontSize: scaleFontSize(13.5),
    fontWeight: "400",
    lineHeight: calculateLineHeight(13.5, 140), // 18.9/13.5 = 140%
  },
  bodySmall: {
    ...globalStyles.textLight,
    fontSize: scaleFontSize(12),
    lineHeight: calculateLineHeight(12, 140), // 16.8/12 = 140%
  },
  bodyXSmall: {
    ...globalStyles.textLight,
    fontSize: scaleFontSize(10),
    lineHeight: calculateLineHeight(10, 140), // 14/10 = 140%
  },
  captionRegular: {
    ...globalStyles.textLight,
    fontSize: scaleFontSize(12),
    lineHeight: calculateLineHeight(12, 140), // 16.8/12 = 140%
  },
  captionItalic: {
    ...globalStyles.textMedium,
    fontSize: scaleFontSize(12),
    lineHeight: calculateLineHeight(12, 140), // 16.8/12 = 140%
    fontStyle: "italic",
  },
});
