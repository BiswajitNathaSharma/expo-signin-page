// App.js

import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { AntDesign, Feather, FontAwesome } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";

const PRIMARY = "#97D80F";

export default function App() {
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
    showPassword: false,
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setCredentials((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo */}
          <View style={styles.logoWrapper}>
            <Feather name="user" size={50} color={PRIMARY} />
          </View>

          {/* Heading */}
          <Text style={styles.heading}>Sign In</Text>

          <Text style={styles.subHeading}>
            Let&apos;s experience the joy of telecare AI.
          </Text>

          {/* Email */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>Email Address</Text>

            <View style={[styles.inputContainer]}>
              <Feather name="mail" size={20} color="#7A7A7A" />

              <TextInput
                value={credentials.email}
                onChangeText={(value) => handleInputChange("email", value)}
                placeholder="Enter your email"
                placeholderTextColor="#A0A0A0"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />
            </View>
          </View>

          {/* Password */}
          <View style={styles.fieldWrapper}>
            <Text style={styles.label}>Password</Text>

            <View style={[styles.inputContainer]}>
              <Feather name="lock" size={20} color="#7A7A7A" />

              <TextInput
                value={credentials.password}
                onChangeText={(value) => handleInputChange("password", value)}
                placeholder="Enter your password..."
                placeholderTextColor="#A0A0A0"
                secureTextEntry={!credentials.showPassword}
                style={styles.input}
              />

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() =>
                  handleInputChange("showPassword", !credentials.showPassword)
                }
              >
                <Feather
                  name={credentials.showPassword ? "eye" : "eye-off"}
                  size={20}
                  color="#B0B0B0"
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Button */}
          <TouchableOpacity activeOpacity={0.8} style={styles.signInButton}>
            <Text style={styles.signInText}>Sign In</Text>

            <Feather name="arrow-right" size={18} color="#FFFFFF" />
          </TouchableOpacity>

          {/* Socials */}
          <View style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialButton}>
              <FontAwesome name="facebook" size={22} color="#222" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton}>
              <AntDesign name="google" size={22} color="#222" />
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton}>
              <AntDesign name="instagram" size={22} color="#222" />
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Don&apos;t have an account?{" "}
              <Text style={styles.greenText}>Sign Up.</Text>
            </Text>

            <TouchableOpacity activeOpacity={0.7}>
              <Text style={styles.forgotPassword}>Forgot your password?</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    paddingHorizontal: 28,
    paddingTop: 40,
    paddingBottom: 50,
  },

  logoWrapper: {
    alignSelf: "center",
    marginBottom: 28,
  },

  heading: {
    textAlign: "center",
    fontSize: 40,
    fontWeight: "800",
    color: "#1D1D1D",
    marginBottom: 10,
  },

  subHeading: {
    textAlign: "center",
    fontSize: 15,
    color: "#8A8A8A",
    marginBottom: 42,
    lineHeight: 22,
  },

  fieldWrapper: {
    marginBottom: 22,
  },

  label: {
    fontSize: 15,
    fontWeight: "700",
    color: "#2B2B2B",
    marginBottom: 10,
  },

  inputContainer: {
    height: 62,
    borderRadius: 18,
    backgroundColor: "#F8F8F8",
    borderWidth: 1.2,
    borderColor: "#ECECEC",
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
  },

  activeInput: {
    borderColor: PRIMARY,

    shadowColor: PRIMARY,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,

    elevation: 5,
  },

  input: {
    flex: 1,
    marginLeft: 12,
    fontSize: 15,
    color: "#1D1D1D",
  },

  signInButton: {
    height: 60,
    borderRadius: 18,
    backgroundColor: PRIMARY,
    marginTop: 12,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  signInText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 16,
    marginTop: 40,
  },

  socialButton: {
    width: 62,
    height: 62,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E8E8E8",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  footer: {
    marginTop: 36,
    alignItems: "center",
  },

  footerText: {
    color: "#555",
    fontSize: 14,
    marginBottom: 10,
  },

  greenText: {
    color: PRIMARY,
    fontWeight: "700",
  },

  forgotPassword: {
    color: PRIMARY,
    fontWeight: "700",
    fontSize: 14,
  },
});
