import {useState} from "react";
import {Text, TextInput, View,StyleSheet} from "react-native";


export default function RegisterScreen(){
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [isTeacher, setIsTeacher] = useState(false);
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);


    const handleRegister = async () => {
    }



    return (
        <View style={styles.container}>
            <Text style={styles.title}>Create account</Text>

            <Text>First name</Text>
            <TextInput
                style={styles.input}
                value={firstName}
                onChangeText={setFirstName}
            />

            <Text>Last name</Text>
            <TextInput
                style={styles.input}
                value={lastName}
                onChangeText={setLastName}
            />

            <Text>Email</Text>
            <TextInput
                style={styles.input}
                value={email}
                autoCapitalize="none"
                keyboardType="email-address"
                onChangeText={setEmail}
            />

            <Text>Password</Text>
            <TextInput
                style={styles.input}
                value={password}
                secureTextEntry
                onChangeText={setPassword}
            />

            {/* if you want to toggle is_teacher later, use a switch; for now keep false */}
            {/* <View style={{ marginVertical: 8 }}>
        <Text>Are you a teacher?</Text>
        <Switch value={isTeacher} onValueChange={setIsTeacher} />
      </View> */}

            <Button
                title={loading ? "..." : "Sign up"}
                onPress={handleRegister}
            />

            <View style={{ marginTop: 16 }}>
                <Text>
                    Already have an account? <Link href="/login">Login</Link>
                </Text>
            </View>
        </View>
    );
}


const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", padding: 16 },
    title: { fontSize: 22, fontWeight: "bold", marginBottom: 16 },
    input: {
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 8,
        marginBottom: 10,
        borderRadius: 6,
    },
});
