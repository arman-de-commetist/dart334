import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors, Spacing } from "../tokens";

export default function ProfileMenu({ displayName, commentCount }) {
  return (
    <View style={styles.container}>
      <Text style={styles.name}>{displayName}</Text>
      <Text>Комментарии написано: {commentCount}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: Spacing.m, backgroundColor: Colors.white },
  name: { fontWeight: "bold", fontSize: 18, marginBottom: Spacing.s },
});
