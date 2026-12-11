import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Animated,
  Linking,
  Pressable,
  Image,
} from "react-native";
import { useList } from "../infrastructure/storage";
import * as Notifications from "expo-notifications";
import { Title, Card, Field, Action } from "./components";
import { exerciseName } from "../domain/workouts";
export default function App() {
  const [history, set] = useList<string>(),
    [workout, select] = useState("Agachamento");
  useEffect(() => {
    const open = (url: string | null | undefined) => {
      if (url?.startsWith("ignitegym://workout/")) select(exerciseName(url));
    };
    Linking.getInitialURL().then(open);
    const link = Linking.addEventListener("url", (e) => open(e.url));
    const notice = Notifications.addNotificationResponseReceivedListener((e) =>
      select(
        String(e.notification.request.content.data?.exercise ?? "Agachamento"),
      ),
    );
    return () => {
      link.remove();
      notice.remove();
    };
  }, []);
  async function remind() {
    const permission = await Notifications.requestPermissionsAsync();
    if (!permission.granted) return Alert.alert("Permissão necessária");
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Hora do treino",
        body: workout,
        data: { exercise: workout },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: 60,
      },
    });
    Alert.alert("Lembrete em um minuto");
  }

  return (
    <ScrollView
      style={{ backgroundColor: "#ecf3f0" }}
      contentContainerStyle={{ padding: 22, paddingVertical: 68, gap: 14 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 34, fontWeight: "900", color: "#215842" }}>
        Ignite Gym
      </Text>
      <Title>{workout}</Title>
      {["Agachamento", "Supino", "Remada"].map((x) => (
        <Action key={x} title={x} onPress={() => select(x)} />
      ))}
      <Action title="Lembrar em 1 minuto" onPress={remind} />
      <Action
        title="Concluir treino"
        onPress={() =>
          set([workout + " • " + new Date().toLocaleString(), ...history])
        }
      />
      <Title>Histórico</Title>
      {history.map((x, i) => (
        <Card key={i}>
          <Text>{x}</Text>
        </Card>
      ))}
    </ScrollView>
  );
}
