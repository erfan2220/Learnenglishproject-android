// app/forgot-password.tsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import { Link, router } from "expo-router";
import api from "../api/client";

export default function ForgotPasswordScreen() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!email) {
            Alert.alert("Required", "Please enter your email.");
            return;
        }
        try {
            setLoading(true);
            const res = await api.post("/accounts/forgot-password/", { email });
            console.log(res.data);
            Alert.alert(
                "Email found",
                "Now set a new password.",
                [{ text: "Continue", onPress: () => router.push({ pathname: "/reset-password", params: { email } }) }]
            );
        } catch (err: any) {
            console.log(err.response?.data || err.message);
            Alert.alert(
                "Error",
                err.response?.data?.error ?? "User not found."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Forgot password</Text>
            <Text>Enter your email address.</Text>

            <TextInput
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />

            <Button
                title={loading ? "..." : "Submit"}
                onPress={handleSubmit}
            />

            <View style={{ marginTop: 16 }}>
                <Link href="/login">Back to login</Link>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, justifyContent: "center" },
    title: { fontSize: 22, fontWeight: "bold", marginBottom: 12 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 8,
        marginTop: 10,
        marginBottom: 12,
        borderRadius: 6,
    },
});
