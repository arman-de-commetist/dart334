import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { db, auth } from "../firebase";
import { doc, getDoc, setDoc, deleteDoc } from "firebase/firestore";
import { Colors, Spacing, BorderRadius } from "../tokens";

export default function ProfileScreen() {
  const [profile, setProfile] = useState({ displayName: "", bio: "" });
  const user = auth.currentUser;

  const profileRef = doc(db, "users", user.uid);

  useEffect(() => {
    const loadProfile = async () => {
      const docSnap = await getDoc(profileRef);
      if (docSnap.exists()) setProfile(docSnap.data());
    };
    loadProfile();
  }, []);

  const saveProfile = async () => {
    try {
      await setDoc(profileRef, profile, { merge: true });
      Alert.alert("Успешно", "Профиль сохранён");
    } catch (err) {
      console.log(err);
    }
  };

  const deleteProfile = async () => {
    Alert.alert(
      "Удалить профиль",
      "Вы уверены?",
      [
        { text: "Отмена", style: "cancel" },
        {
          text: "Удалить",
          style: "destructive",
          onPress: async () => {
            await deleteDoc(profileRef);
            Alert.alert("Профиль удалён");
            setProfile({ displayName: "", bio: "" });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Имя</Text>
      <TextInput
        style={styles.input}
        value={profile.displayName}
        onChangeText={(text) => setProfile({ ...profile, displayName: text })}
      />

      <Text style={styles.label}>Описание</Text>
      <TextInput
        style={styles.input}
        value={profile.bio}
        onChangeText={(text) => setProfile({ ...profile, bio: text })}
      />

      <Button title="Сохранить" onPress={saveProfile} color={Colors.primary} />
      <View style={{ height: Spacing.m }} />
      <Button title="Удалить профиль" onPress={deleteProfile} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: Spacing.m, backgroundColor: Colors.background },
  label: { fontWeight: "bold", marginBottom: 4, color: Colors.text },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: Spacing.s,
    marginBottom: Spacing.m,
    borderRadius: BorderRadius.m,
    backgroundColor: Colors.white,
  },
});
