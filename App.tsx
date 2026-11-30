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
import { useList } from "./useList";
import * as Notifications from "expo-notifications";
const parse = (s: string) => Math.round(100 * Number(s.replace(",", ".")));
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
const Title = ({ children }: React.PropsWithChildren) => (
  <Text style={{ fontSize: 21, fontWeight: "700", color: "#1b343a" }}>
    {children}
  </Text>
);
const Card = ({ children }: React.PropsWithChildren) => (
  <View
    style={{ padding: 18, gap: 12, borderRadius: 20, backgroundColor: "white" }}
  >
    {children}
  </View>
);
const Field = (p: React.ComponentProps<typeof TextInput>) => (
  <TextInput
    {...p}
    placeholderTextColor="#66737c"
    style={{
      padding: 16,
      backgroundColor: "white",
      color: "#182f38",
      borderRadius: 12,
      fontSize: 17,
    }}
  />
);
const Action = (p: React.ComponentProps<typeof Button>) => (
  <Button {...p} color="#21634b" />
);
export default function App() {
  const [history, set] = useList<string>(),
    [workout, select] = useState("Agachamento");
  useEffect(() => {
    const open = (url: string | null | undefined) => {
      if (url?.startsWith("ignitegym://workout/"))
        select(decodeURIComponent(url.slice(20)));
    };
    Linking.getInitialURL().then(open);
    const link = Linking.addEventListener("url", (e) => open(e.url));
    const notice = Notifications.addNotificationResponseReceivedListener((e) =>
      select(String(e.notification.request.content.data?.exercise ?? "Agachamento")),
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
