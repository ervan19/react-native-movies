import { SIZING } from "@/constants/sizing";
import { StyleSheet } from "react-native";

export const layoutStyles = StyleSheet.create({
  // Flexbox Layouts
  flexRow: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#fff",
  },
  flexColumn: {
    flex: 1,
    flexDirection: "column",
    backgroundColor: "#fff",
  },

  // Alignment
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  centerRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  centerColumn: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },

  // Space Distribution
  spaceBetween: {
    justifyContent: "space-between",
  },
  spaceAround: {
    justifyContent: "space-around",
  },
  spaceEvenly: {
    justifyContent: "space-evenly",
  },

  // Flex Properties
  flex1: {
    flex: 1,
  },
  flex2: {
    flex: 2,
  },
  flex3: {
    flex: 3,
  },
  allCenter: {
    justifyContent: "center",
    alignItems: "center",
  },

  // Alignment Individual
  alignStart: {
    alignItems: "flex-start",
  },
  alignEnd: {
    alignItems: "flex-end",
  },
  justifyStart: {
    justifyContent: "flex-start",
  },
  justifyEnd: {
    justifyContent: "flex-end",
  },

  // Grid-like Layouts
  row: {
    flexDirection: "row",
  },
  rowVerticalCenter: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowVerticalStretch: {
    flexDirection: "row",
    alignItems: "stretch",
  },
  rowVerticalStart: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  rowVerticalEnd: {
    flexDirection: "row",
    alignItems: "flex-end",
  },
  wrap: {
    flexWrap: "wrap",
  },
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  rowSpaceBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  // Common Spacing
  padding: {
    padding: 16,
  },
  margin: {
    margin: 16,
  },
  paddingHorizontal: {
    paddingHorizontal: 16,
  },
  paddingVertical: {
    paddingVertical: 16,
  },
  marginHorizontal: {
    marginHorizontal: 16,
  },
  marginVertical: {
    marginVertical: 16,
  },

  // Common Combinations
  centerRowSpaceBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  centerRowSpaceAround: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  centerColumnSpaceBetween: {
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
  },
  startColumn: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
  commonContainer: {
    flex: 1,
    paddingHorizontal: SIZING.spacing16,
    paddingVertical: SIZING.spacing12,
  },
  commonContainerWideVertical: {
    flex: 1,
    paddingHorizontal: SIZING.spacing16,
    paddingVertical: SIZING.spacing24,
  },
  commonContainerWideVerticalNoVerticalPadding: {
    flex: 1,
    paddingHorizontal: SIZING.spacing16,
  },
});
