import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { TrippyLogo, IndianFlag, HeartIcon } from "../components/SvgIcons";
import { TestimonialCarousel } from "../components/TestimonialCarousel";
import { OtpModal } from "../components/OtpModal";
import { colors, fonts } from "../theme/colors";

export const HomeScreen = () => {
  const [phoneNumber, setPhoneNumber] = useState("8008058832");
  const [showModal, setShowModal] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  const handleGenerateOTP = () => {
    const lastDigit = parseInt(phoneNumber.slice(-1));
    setIsRegistered(lastDigit % 2 === 0);
    setShowModal(true);
  };

  const formatPhoneNumber = (text: string) => {
    const cleaned = text.replace(/[^0-9]/g, "");
    return cleaned.slice(0, 10);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.flex}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            {/* Logo Section */}
            <View style={styles.logoSection}>
              <View style={styles.logoBox}>
                <TrippyLogo width={32} height={32} color="white" />
              </View>
              <Text style={styles.logoText}>trippy</Text>
            </View>

            {/* Testimonial Carousel */}
            <TestimonialCarousel />

            {/* Mobile Number Input Section */}
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>Mobile No.</Text>
              <View style={styles.inputContainer}>
                <View style={styles.inputRow}>
                  <View style={styles.flagContainer}>
                    <IndianFlag width={47} height={32} />
                  </View>
                  <View style={styles.divider} />
                  <TextInput
                    value={phoneNumber}
                    onChangeText={(text) =>
                      setPhoneNumber(formatPhoneNumber(text))
                    }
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
                pressed && styles.buttonPressed,
              ]}
            >
              <Text style={styles.buttonText}>Generate OTP</Text>
            </Pressable>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerHashtag}>#goTrippy</Text>
              <View style={styles.footerRow}>
                <Text style={styles.footerText}>Crafted with</Text>
                <HeartIcon width={16} height={16} />
                <Text style={styles.footerText}>in Bharat</Text>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* OTP Modal */}
      <OtpModal
        visible={showModal}
        onClose={() => setShowModal(false)}
        isRegistered={isRegistered}
        phoneNumber={phoneNumber}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.cream,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 32,
    justifyContent: "space-between",
  },
  logoSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    marginBottom: 32,
  },
  logoBox: {
    width: 56,
    height: 56,
    backgroundColor: colors.green,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontFamily: fonts.mochiy,
    fontSize: 36,
    color: colors.green,
  },
  inputSection: {
    marginBottom: 32,
  },
  inputLabel: {
    fontFamily: fonts.nunitoSemibold,
    fontSize: 18,
    color: colors.textGray,
    marginBottom: 12,
  },
  inputContainer: {
    borderWidth: 1.5,
    borderColor: colors.borderGray,
    borderRadius: 4,
    backgroundColor: colors.white,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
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
    fontFamily: fonts.nunitoBold,
    fontSize: 18,
    color: colors.textGray,
    letterSpacing: 6,
  },
  button: {
    backgroundColor: colors.green,
    paddingVertical: 16,
    borderRadius: 4,
    marginBottom: 32,
  },
  buttonPressed: {
    opacity: 0.9,
  },
  buttonText: {
    fontFamily: fonts.nunitoSemibold,
    fontSize: 18,
    color: colors.white,
    textAlign: "center",
  },
  footer: {
    alignItems: "center",
  },
  footerHashtag: {
    fontFamily: fonts.mochiy,
    fontSize: 28,
    color: colors.textGray,
    opacity: 0.8,
    marginBottom: 12,
  },
  footerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  footerText: {
    fontFamily: fonts.nunito,
    fontSize: 16,
    color: colors.textGray,
    opacity: 0.8,
  },
});
