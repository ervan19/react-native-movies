import { Dimensions, NativeScrollEvent } from "react-native";

export const getScreenWidth = () => {
  return Dimensions.get("window").width;
};

export const getScreenHeight = () => {
  return Dimensions.get("window").height;
};

export const isCloseToBottom = (
  { layoutMeasurement, contentOffset, contentSize }: NativeScrollEvent,
  scrollViewHeight = 150
) => {
  return (
    layoutMeasurement.height + contentOffset.y >=
    contentSize.height - scrollViewHeight
  );
};
