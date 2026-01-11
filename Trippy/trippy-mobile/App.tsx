import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TextInput, Pressable, ScrollView, Dimensions, Image } from "react-native";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import * as Font from "expo-font";
import {
  Poppins_400Regular,
  Poppins_600SemiBold,
} from "@expo-google-fonts/poppins";
import { MochiyPopOne_400Regular } from "@expo-google-fonts/mochiy-pop-one";
import {
  NunitoSans_400Regular,
  NunitoSans_600SemiBold,
  NunitoSans_700Bold,
} from "@expo-google-fonts/nunito-sans";

import { TrippyLogo, IndianFlag } from "./src/components/SvgIcons";
import { TestimonialCarousel } from "./src/components/TestimonialCarousel";
import { OtpModal } from "./src/components/OtpModal";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

// Colors
const colors = {
  cream: "#FBF6E9",
  green: "#2E8B57",
  textGray: "#666666",
  borderGray: "#666666",
  white: "#FFFFFF",
};

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function App() {
  const [fontsLoaded, setFontsLoaded] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("8008058832");
  const [showModal, setShowModal] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    async function loadFonts() {
      try {
        await Font.loadAsync({
          Poppins_400Regular,
          Poppins_600SemiBold,
          MochiyPopOne_400Regular,
          NunitoSans_400Regular,
          NunitoSans_600SemiBold,
          NunitoSans_700Bold,
        });
        setFontsLoaded(true);
      } catch (e) {
        console.log("Font error:", e);
        setFontsLoaded(true);
      } finally {
        SplashScreen.hideAsync().catch(() => {});
      }
    }
    loadFonts();
  }, []);

  const handleGenerateOTP = () => {
    const lastDigit = parseInt(phoneNumber.slice(-1));
    setIsRegistered(lastDigit % 2 === 0);
    setShowModal(true);
  };

  if (!fontsLoaded) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={["top", "bottom"]}>
        <StatusBar style="dark" />
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Logo Section */}
          <View style={styles.logoSection}>
            <View style={styles.logoBox}>
              <TrippyLogo width={36} height={36} color="white" />
            </View>
            <Text style={styles.logoText}>trippy</Text>
          </View>

          {/* Testimonial Carousel */}
          <View style={styles.carouselSection}>
            <TestimonialCarousel />
          </View>

          {/* Mobile Number Input Section */}
          <View style={styles.inputSection}>
            <Text style={styles.inputLabel}>Mobile No.</Text>
            <View style={styles.inputContainer}>
              <View style={styles.inputRow}>
                <View style={styles.flagContainer}>
                  <IndianFlag width={48} height={32} />
                </View>
                <View style={styles.divider} />
                <TextInput
                  value={phoneNumber}
                  onChangeText={(text) => setPhoneNumber(text.replace(/[^0-9]/g, "").slice(0, 10))}
                  style={styles.phoneInput}
                  keyboardType="phone-pad"
                  maxLength={10}
                  placeholder="Enter mobile number"
                  placeholderTextColor="#999"
                />
              </View>
            </View>
          </View>

          {/* Generate OTP Button */}
          <Pressable
            onPress={handleGenerateOTP}
            style={({ pressed }) => [
              styles.button,
              pressed && { opacity: 0.9 },
            ]}
          >
            <Text style={styles.buttonText}>Generate OTP</Text>
          </Pressable>

          {/* Footer */}
          <View style={styles.footer}>
            <Image
              source={require("./assets/Logo#Trippy (1).png")}
              style={styles.footerImage}
              resizeMode="contain"
            />
          </View>
        </ScrollView>

        {/* OTP Modal */}
        <OtpModal
          visible={showModal}
          onClose={() => setShowModal(false)}
          isRegistered={isRegistered}
          phoneNumber={phoneNumber}
        />
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.cream,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 32,
    minHeight: SCREEN_HEIGHT - 100,
  },
  logoSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginBottom: 48,
  },
  logoBox: {
    width: 64,
    height: 64,
    backgroundColor: colors.green,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontFamily: "MochiyPopOne_400Regular",
    fontSize: 48,
    color: colors.green,
  },
  carouselSection: {
    marginHorizontal: -24,
    marginBottom: 40,
    overflow: "visible",
  },
  inputSection: {
    marginBottom: 16,
  },
  inputLabel: {
    fontFamily: "NunitoSans_700Bold",
    fontSize: 18,
    color: colors.textGray,
    marginBottom: 12,
  },
  inputContainer: {
    borderWidth: 1.5,
    borderColor: colors.borderGray,
    borderRadius: 8,
    backgroundColor: colors.white,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  flagContainer: {
    marginRight: 12,
  },
  divider: {
    width: 1,
    height: 32,
    backgroundColor: colors.borderGray,
    marginRight: 12,
  },
  phoneInput: {
    flex: 1,
    fontFamily: "NunitoSans_700Bold",
    fontSize: 20,
    color: colors.textGray,
    letterSpacing: 8,
  },
  button: {
    backgroundColor: colors.green,
    paddingVertical: 18,
    borderRadius: 8,
    marginBottom: 48,
  },
  buttonText: {
    fontFamily: "NunitoSans_700Bold",
    fontSize: 20,
    color: colors.white,
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
    marginTop: "auto",
  },
  footerImage: {
    width: 280,
    height: 100,
  },
});
