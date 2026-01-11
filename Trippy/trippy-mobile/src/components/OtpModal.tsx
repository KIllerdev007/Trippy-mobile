import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  Modal,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";
import { ShieldIcon, CloseIcon } from "./SvgIcons";

const colors = {
  cream: "#FBF6E9",
  green: "#2E8B57",
  textDark: "#101010",
  borderGray: "#666666",
  white: "#FFFFFF",
};

interface OtpModalProps {
  visible: boolean;
  onClose: () => void;
  isRegistered: boolean;
  phoneNumber: string;
}

export const OtpModal = ({
  visible,
  onClose,
  isRegistered,
  phoneNumber,
}: OtpModalProps) => {
  const [userName, setUserName] = useState("");
  const [otpValues, setOtpValues] = useState(["", "", "", ""]);
  const otpRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  useEffect(() => {
    if (visible) {
      setOtpValues(["", "", "", ""]);
      setUserName("");
    }
  }, [visible]);

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      value = value.slice(-1);
    }

    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);

    if (value && index < 3) {
      otpRefs[index + 1].current?.focus();
    }
  };

  const handleOtpKeyPress = (index: number, key: string) => {
    if (key === "Backspace" && !otpValues[index] && index > 0) {
      otpRefs[index - 1].current?.focus();
    }
  };

  const handleRegister = () => {
    console.log("Registering:", {
      phoneNumber,
      userName,
      otp: otpValues.join(""),
    });
    onClose();
  };

  const handleLogin = () => {
    console.log("Logging in:", { phoneNumber, otp: otpValues.join("") });
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.modalContainer}
      >
        {/* Backdrop */}
        <Pressable style={styles.backdrop} onPress={onClose} />

        {/* Modal Content */}
        <View style={styles.modalContent}>
          {/* Shield Icon */}
          <View style={styles.shieldIcon}>
            <ShieldIcon width={30} height={30} />
          </View>

          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>One Trippy Password</Text>
            <Pressable onPress={onClose}>
              <CloseIcon width={35} height={35} />
            </Pressable>
          </View>

          {/* Conditional Content: Register vs Login */}
          {!isRegistered ? (
            /* REGISTER FORM */
            <View style={styles.form}>
              {/* Your Name Field */}
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>Your Name</Text>
                <TextInput
                  value={userName}
                  onChangeText={setUserName}
                  style={styles.textInput}
                  placeholder=""
                  placeholderTextColor="#999"
                />
              </View>

              {/* OTP Fields */}
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>OTP</Text>
                <View style={styles.otpRow}>
                  {[0, 1, 2, 3].map((index) => (
                    <TextInput
                      key={index}
                      ref={otpRefs[index]}
                      value={otpValues[index]}
                      onChangeText={(value) => handleOtpChange(index, value)}
                      onKeyPress={({ nativeEvent }) =>
                        handleOtpKeyPress(index, nativeEvent.key)
                      }
                      keyboardType="numeric"
                      maxLength={1}
                      style={styles.otpInput}
                    />
                  ))}
                </View>
              </View>

              {/* Register Button */}
              <Pressable
                onPress={handleRegister}
                style={({ pressed }) => [
                  styles.submitButton,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text style={styles.submitButtonText}>Register</Text>
              </Pressable>
            </View>
          ) : (
            /* LOGIN FORM */
            <View style={styles.form}>
              {/* OTP Fields */}
              <View style={styles.field}>
                <Text style={styles.fieldLabel}>OTP</Text>
                <View style={styles.otpRow}>
                  {[0, 1, 2, 3].map((index) => (
                    <TextInput
                      key={index}
                      ref={otpRefs[index]}
                      value={otpValues[index]}
                      onChangeText={(value) => handleOtpChange(index, value)}
                      onKeyPress={({ nativeEvent }) =>
                        handleOtpKeyPress(index, nativeEvent.key)
                      }
                      keyboardType="numeric"
                      maxLength={1}
                      style={styles.otpInput}
                    />
                  ))}
                </View>
              </View>

              {/* Login Button */}
              <Pressable
                onPress={handleLogin}
                style={({ pressed }) => [
                  styles.submitButton,
                  pressed && { opacity: 0.8 },
                ]}
              >
                <Text style={styles.submitButtonText}>Login</Text>
              </Pressable>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    backgroundColor: colors.cream,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 24,
  },
  shieldIcon: {
    position: "absolute",
    top: 32,
    left: 24,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 32,
    marginLeft: 48,
  },
  headerTitle: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 18,
    color: colors.textDark,
  },
  form: {
    gap: 24,
  },
  field: {
    marginBottom: 8,
  },
  fieldLabel: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 18,
    color: colors.textDark,
    marginBottom: 12,
  },
  textInput: {
    borderWidth: 2,
    borderColor: colors.borderGray,
    backgroundColor: colors.white,
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 16,
    fontSize: 16,
  },
  otpRow: {
    flexDirection: "row",
    gap: 12,
  },
  otpInput: {
    flex: 1,
    aspectRatio: 1,
    borderWidth: 1.5,
    borderColor: colors.borderGray,
    backgroundColor: colors.white,
    borderRadius: 4,
    textAlign: "center",
    fontSize: 24,
    fontWeight: "600",
  },
  submitButton: {
    backgroundColor: colors.green,
    paddingVertical: 16,
    borderRadius: 4,
    marginTop: 16,
  },
  submitButtonText: {
    fontFamily: "Poppins_600SemiBold",
    fontSize: 18,
    color: colors.white,
    textAlign: "center",
  },
});
