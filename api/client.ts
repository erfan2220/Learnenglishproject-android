import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {API_URL} from "@/config";



const api = axios.create({
    baseURL: API_URL,
})



api.interceptors.request.use(async (config)=>{
    const token= await AsyncStorage.getItem("access_token")
    if(token){
     config.headers = {
      ...config.headers,
      Authorization:`Bearer ${token}`
     };
    }
    return config;
})


api.interceptors.response.use(
    (response)=>response,
    async (error)=>{
        const original = error.config;

        if(error.response?.status === 401 && !original._retry){
            original._retry = true;


            const refresh = await AsyncStorage.getItem("refresh_token")

            if(!refresh) throw error;

            try{
                    const res = axios.post(`${API_URL}/accounts/token/refresh/`, {refresh});

                    const newAccess = res.data.access;

                    await AsyncStorage.setItem("access_token", newAccess);

                    original.headers = {
                        ...(original.headers || {}),
                        Authorization: `Bearer ${newAccess}`
                    };

                    return api(original);
            }
            catch(error){
                await AsyncStorage.multiRemove(["access_token","refresh_token"]);
            }
        }
    });


export default api;


