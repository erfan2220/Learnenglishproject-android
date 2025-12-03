// app/reset-password.tsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { useLocalSearchParams, Link, router } from "expo-router";
import api from "../api/client";

export default function ResetPasswordScreen() {
    const params = useLocalSearchParams<{ email?: string }>();
    const [email, setEmail] = useState(params.email ?? "");
    const [newPassword, setNewPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleReset = async () => {
        if (!email || !newPassword) {
            Alert.alert("Required", "Email and new password are required.");
            return;
        }

        try {
            setLoading(true);
            const res = await api.post("/accounts/reset-password/", {
                email,
                new_password: newPassword,
            });
            console.log(res.data);
            Alert.alert("Success", "Password updated.", [
                { text: "OK", onPress: () => router.replace("/login") },
            ]);
        } catch (err: any) {
            console.log(err.response?.data || err.message);
            Alert.alert(
                "Error",
                err.response?.data?.error ?? "Could not reset password."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Reset password</Text>

            <Text>Email</Text>
            <TextInput
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />

            <Text>New password</Text>
            <TextInput
                style={styles.input}
                secureTextEntry
                value={newPassword}
                onChangeText={setNewPassword}
            />

            <Button
                title={loading ? "..." : "Change password"}
                onPress={handleReset}
            />

            <View style={{ marginTop: 16 }}>
                <Link href="/login">Back to login</Link>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, justifyContent: "center" },
    title: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 8,
        marginBottom: 12,
        borderRadius: 6,
    },
});
