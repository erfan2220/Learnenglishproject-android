// app/login.tsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet, Alert } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Link, router } from "expo-router";
import api from "../api/client";

export default function LoginScreen() {
    const [email, setEmail] = useState("test@test.com");
    const [password, setPassword] = useState("123456");
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        try {
            setLoading(true);
            const res = await api.post("/api/login/", { email, password });
            const { access, refresh } = res.data;

            await AsyncStorage.setItem("access_token", access);
            await AsyncStorage.setItem("refresh_token", refresh);

            const me = await api.get("/api/me/");
            console.log("ME =", me.data);

            router.replace("/tabs");
        } catch (err: any) {
            console.log(err.response?.data || err.message);
            Alert.alert("Login error", "Invalid email or password.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Login</Text>

            <Text>Email</Text>
            <TextInput
                style={styles.input}
                autoCapitalize="none"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
            />

            <Text>Password</Text>
            <TextInput
                style={styles.input}
                secureTextEntry
                value={password}
                onChangeText={setPassword}
            />

            <Button title={loading ? "..." : "Sign in"} onPress={handleLogin} />

            <View style={{ marginTop: 16 }}>
                <Text>
                    New here? <Link href="/register">Create an account</Link>
                </Text>
            </View>

            <View style={{ marginTop: 8 }}>
                <Link href="/forgot-password">Forgot password?</Link>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, justifyContent: "center" },
    title: { fontSize: 22, marginBottom: 20, fontWeight: "bold" },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 8,
        marginBottom: 12,
        borderRadius: 6,
    },
});
