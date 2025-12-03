// app/tabs/explore.tsx
import React, { useEffect, useState } from "react";
import { View, Text, Button, ActivityIndicator, StyleSheet } from "react-native";
import api from "../../api/client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";

type Me = {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    is_teacher: boolean;
    profile_picture: string | null;
    has_tutor_profile: boolean;
    tutor_id: number | null;
    tutor_approved: boolean | null;
};

export default function ProfileTab() {
    const [me, setMe] = useState<Me | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadMe = async () => {
            try {
                const res = await api.get("/accounts/me/");
                setMe(res.data);
            } catch (e) {
                console.log("Error loading me", e);
            } finally {
                setLoading(false);
            }
        };
        loadMe();
    }, []);

    const handleLogout = async () => {
        try {
            // optional: tell backend to blacklist refresh
            await api.post("/accounts/logout/");
        } catch {
            // ignore errors here, we mainly care about clearing client
        }
        await AsyncStorage.multiRemove(["access_token", "refresh_token"]);
        router.replace("/login");
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator />
            </View>
        );
    }

    if (!me) {
        return (
            <View style={styles.center}>
                <Text>Could not load profile.</Text>
                <Button title="Logout" onPress={handleLogout} />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                {me.first_name} {me.last_name}
            </Text>
            <Text>{me.email}</Text>
            <Text>Role: {me.is_teacher ? "Teacher" : "Student"}</Text>

            <Text style={{ marginTop: 16 }}>
                Tutor profile:{" "}
                {me.has_tutor_profile
                    ? me.tutor_approved
                        ? "Approved ✅"
                        : "Pending/Not approved"
                    : "Not created"}
            </Text>

            <View style={{ marginTop: 24 }}>
                <Button title="Logout" onPress={handleLogout} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    container: { flex: 1, padding: 16, paddingTop: 40 },
    title: { fontSize: 20, fontWeight: "bold", marginBottom: 8 },
});
