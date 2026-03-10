import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as AC from "@bacons/apple-colors";
import { Link } from "expo-router";
import { supabase } from "@/lib/supabase";
import * as AppleAuthentication from "expo-apple-authentication";
import * as Crypto from "expo-crypto";

export default function SignUpScreen() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignUp() {
    if (!displayName || !email || !password) return;
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { display_name: displayName },
      },
    });
    setLoading(false);
    if (error) {
      Alert.alert("Sign up failed", error.message);
    } else {
      Alert.alert(
        "Check your email",
        "We sent you a confirmation link to complete your sign up."
      );
    }
  }

  async function handleAppleSignIn() {
    try {
      const nonce = Crypto.randomUUID();
      const hashedNonce = await Crypto.digestStringAsync(
        Crypto.CryptoDigestAlgorithm.SHA256,
        nonce
      );
      const credential = await AppleAuthentication.signInAsync({
        requestedScopes: [
          AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
          AppleAuthentication.AppleAuthenticationScope.EMAIL,
        ],
        nonce: hashedNonce,
      });
      if (credential.identityToken) {
        const { error } = await supabase.auth.signInWithIdToken({
          provider: "apple",
          token: credential.identityToken,
          nonce,
        });
        if (error) Alert.alert("Apple sign in failed", error.message);
      }
    } catch (e: any) {
      if (e.code !== "ERR_REQUEST_CANCELED") {
        Alert.alert("Apple sign in failed", e.message);
      }
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, backgroundColor: AC.systemBackground as any }}
    >
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          paddingHorizontal: 24,
          gap: 16,
        }}
      >
        {/* Header */}
        <View style={{ alignItems: "center", marginBottom: 24 }}>
          <Text style={{ fontSize: 48, marginBottom: 8 }}>{"\u26F0\uFE0F"}</Text>
          <Text
            style={{
              color: AC.label as any,
              fontSize: 28,
              fontWeight: "700",
            }}
          >
            Join Mountain Out?
          </Text>
          <Text
            style={{
              color: AC.secondaryLabel as any,
              fontSize: 16,
              marginTop: 4,
            }}
          >
            Track Mt. Rainier sightings with the community
          </Text>
        </View>

        {/* Display name */}
        <TextInput
          placeholder="Display name"
          placeholderTextColor={AC.tertiaryLabel as any}
          value={displayName}
          onChangeText={setDisplayName}
          autoCapitalize="words"
          textContentType="name"
          style={{
            backgroundColor: AC.secondarySystemBackground as any,
            color: AC.label as any,
            borderRadius: 12,
            borderCurve: "continuous",
            paddingHorizontal: 16,
            paddingVertical: 14,
            fontSize: 16,
          }}
        />

        {/* Email */}
        <TextInput
          placeholder="Email"
          placeholderTextColor={AC.tertiaryLabel as any}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          textContentType="emailAddress"
          style={{
            backgroundColor: AC.secondarySystemBackground as any,
            color: AC.label as any,
            borderRadius: 12,
            borderCurve: "continuous",
            paddingHorizontal: 16,
            paddingVertical: 14,
            fontSize: 16,
          }}
        />

        {/* Password */}
        <TextInput
          placeholder="Password"
          placeholderTextColor={AC.tertiaryLabel as any}
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          textContentType="newPassword"
          style={{
            backgroundColor: AC.secondarySystemBackground as any,
            color: AC.label as any,
            borderRadius: 12,
            borderCurve: "continuous",
            paddingHorizontal: 16,
            paddingVertical: 14,
            fontSize: 16,
          }}
        />

        {/* Sign up button */}
        <Pressable
          onPress={handleSignUp}
          disabled={loading}
          style={({ pressed }) => ({
            backgroundColor: AC.systemBlue as any,
            borderRadius: 12,
            borderCurve: "continuous",
            paddingVertical: 14,
            alignItems: "center",
            opacity: pressed || loading ? 0.7 : 1,
          })}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={{ color: "white", fontSize: 17, fontWeight: "600" }}>
              Create Account
            </Text>
          )}
        </Pressable>

        {/* Divider */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            marginVertical: 4,
          }}
        >
          <View
            style={{
              flex: 1,
              height: 0.5,
              backgroundColor: AC.separator as any,
            }}
          />
          <Text style={{ color: AC.tertiaryLabel as any, fontSize: 13 }}>
            or
          </Text>
          <View
            style={{
              flex: 1,
              height: 0.5,
              backgroundColor: AC.separator as any,
            }}
          />
        </View>

        {/* Apple Sign In */}
        {Platform.OS === "ios" && (
          <AppleAuthentication.AppleAuthenticationButton
            buttonType={
              AppleAuthentication.AppleAuthenticationButtonType.SIGN_UP
            }
            buttonStyle={
              AppleAuthentication.AppleAuthenticationButtonStyle.BLACK
            }
            cornerRadius={12}
            style={{ height: 48 }}
            onPress={handleAppleSignIn}
          />
        )}

        {/* Link to sign in */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginTop: 8,
          }}
        >
          <Text style={{ color: AC.secondaryLabel as any, fontSize: 15 }}>
            Already have an account?{" "}
          </Text>
          <Link href="/(auth)/sign-in" asChild>
            <Pressable>
              <Text
                style={{
                  color: AC.systemBlue as any,
                  fontSize: 15,
                  fontWeight: "600",
                }}
              >
                Sign In
              </Text>
            </Pressable>
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
