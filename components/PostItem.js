import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Colors, Spacing, BorderRadius } from "../tokens";

export default function PostItem({ post }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{post.title}</Text>
      <Text>{post.content}</Text>
      <Text>Комментарии: {post.comments?.length || 0}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.m,
    backgroundColor: Colors.white,
    marginBottom: Spacing.m,
    borderRadius: BorderRadius.m,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  title: {
    fontWeight: "bold",
    marginBottom: Spacing.s,
  },
});
