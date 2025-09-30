import React from "react";
import { Text, StyleSheet } from "react-native";

const CustomText = ({
  children,
  style,
  numberOfLines,
  ellipsizeMode = "tail",
  ...props
}) => {
  return (
    <Text
      style={[styles.text, style]}
      numberOfLines={numberOfLines}
      ellipsizeMode={ellipsizeMode}
      {...props}
    >
      {children}
    </Text>
  );
};

const styles = StyleSheet.create({
  text: {
    fontFamily: "System", // Use system font, can be customized later
    fontSize: 16,
    color: "#FFFFFF",
    textAlign: "center",
    margin: "auto",
  },
});

export default CustomText;
