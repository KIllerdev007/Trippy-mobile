import React from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../types/navigation";
import { colors, fonts } from "../theme/colors";

type NotFoundScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "NotFound"
>;

export const NotFoundScreen = () => {
  const navigation = useNavigation<NotFoundScreenNavigationProp>();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>404</Text>
      <Text style={styles.subtitle}>Page Not Found</Text>
      <Text style={styles.description}>
        The page you're looking for doesn't exist or has been moved.
      </Text>
      <Pressable
        onPress={() => navigation.navigate("Home")}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed,
        ]}
      >
        <Text style={styles.buttonText}>Go Home</Text>
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
  },
  title: {
    fontFamily: fonts.mochiy,
    fontSize: 64,
    color: colors.green,
    marginBottom: 16,
  },
  subtitle: {
    fontFamily: fonts.poppinsSemibold,
    fontSize: 20,
    color: colors.textDark,
    marginBottom: 8,
  },
  description: {
    fontFamily: fonts.poppins,
    fontSize: 16,
    color: colors.textGray,
    textAlign: "center",
    marginBottom: 32,
  },
  button: {
    backgroundColor: colors.green,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 4,
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonText: {
    fontFamily: fonts.poppinsSemibold,
    fontSize: 16,
    color: colors.white,
  },
});
