
import {ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {useEffect, useState} from "react";
import api from "@/api/client";

type Course = {
  id: number;
  title: string;
  description: string;
  language: string;
  level:string
  price_per_hour: string;
}


export default function HomeScreen()
{

  const [courses,setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get("/api/courses/");
        setCourses(res.data);
      } catch (e) {
        console.log("Error loading courses", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if(loading){
    return (
        <View style={styles.center}>
          <ActivityIndicator/>
        </View>
    )
  }


  return (
      <FlatList
          data={courses}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          renderItem={({item})=>(
              <TouchableOpacity style={styles.card}>
                <Text style={styles.title}>{item.title}</Text>
                <Text numberOfLines={2}>{item.description}</Text>
                <Text >{item.language} . {item.level}</Text>
                <Text >{item.price_per_hour} per hour</Text>
              </TouchableOpacity>
          )}


      />
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  list: { padding: 12 },
  card: {
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 10,
  },
  title: { fontWeight: "bold", marginBottom: 4 },
});
