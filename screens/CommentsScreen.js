import React, { useEffect, useState } from "react";
import { View, Text, FlatList, TextInput, Button, StyleSheet } from "react-native";
import { db, auth } from "../firebase";
import { doc, updateDoc, arrayUnion, arrayRemove, onSnapshot } from "firebase/firestore";
import { Colors, Spacing, BorderRadius } from "../tokens";

export default function CommentsScreen({ route }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const user = auth.currentUser;
  const postId = route.params?.postId || "examplePost";

  const postRef = doc(db, "posts", postId);

  useEffect(() => {
    const unsubscribe = onSnapshot(postRef, (docSnap) => {
      if (docSnap.exists()) setComments(docSnap.data().comments || []);
    });
    return unsubscribe;
  }, []);

  const addComment = async () => {
    if (!text.trim()) return;
    await updateDoc(postRef, {
      comments: arrayUnion({
        userId: user.uid,
        email: user.email,
        text,
        createdAt: new Date().toISOString(),
      }),
    });
    setText("");
  };

  const deleteComment = async (comment) => {
    await updateDoc(postRef, { comments: arrayRemove(comment) });
  };

  const updateComment = async (oldComment, newText) => {
    await deleteComment(oldComment);
    await updateDoc(postRef, { comments: arrayUnion({ ...oldComment, text: newText }) });
  };

  return (
    <View style={styles.container}>
      <Text>Комментарии: {comments.length}</Text>
      <FlatList
        data={comments}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.comment}>
            <Text style={{ fontWeight: "bold" }}>{item.email}</Text>
            <Text>{item.text}</Text>
            {item.userId === user.uid && (
              <View style={{ flexDirection: "row", marginTop: 4 }}>
                <Button
                  title="Редактировать"
                  onPress={() => {
                    const newText = prompt("Редактировать комментарий", item.text);
                    if (newText) updateComment(item, newText);
                  }}
                />
                <View style={{ width: Spacing.s }} />
                <Button title="Удалить" onPress={() => deleteComment(item)} color="red" />
              </View>
            )}
          </View>
        )}
      />
      <TextInput
        placeholder="Новый комментарий"
        value={text}
        onChangeText={setText}
        style={styles.input}
      />
      <Button title="Добавить" onPress={addComment} color={Colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.m, backgroundColor: Colors.background },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: BorderRadius.m,
    padding: Spacing.s,
    marginVertical: Spacing.m,
    backgroundColor: Colors.white,
  },
  comment: {
    backgroundColor: Colors.white,
    padding: Spacing.s,
    borderRadius: BorderRadius.m,
    marginBottom: Spacing.s,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
});
