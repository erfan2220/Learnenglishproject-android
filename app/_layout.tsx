
import { Stack } from 'expo-router';
import {useEffect, useState} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {ActivityIndicator, View} from "react-native";


export default function RootLayout()
{
    const [checking, setChecking] = useState<boolean>(true);
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

    useEffect(() => {
        const checkTokens = async () =>{
            const access = await AsyncStorage.getItem("accessToken");
            setIsLoggedIn(!!access);
            setChecking(false);
        }
        checkTokens();
    }, []);

    if(checking){
        return (
            <View style={{flex: 1 , justifyContent : "center" , alignItems:"center"}}>
                <ActivityIndicator/>
            </View>
        )
    }



  return (
   <Stack screenOptions={{ headerShown: false }}>
       {isLoggedIn ?(
           <Stack.Screen name="tabs"  />
       ):(
           <Stack.Screen name="Login" />
       )}
       <Stack.Screen name="modal" options={{presentation:"modal"}} />

   </Stack>
  );
}
