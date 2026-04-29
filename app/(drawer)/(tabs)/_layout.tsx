import { Tabs } from "expo-router";
import React from "react";

import { Ionicons } from "@expo/vector-icons";
import Header from "../../components/Header";

export default function TabLayout() {
  const titles: Record<string, { title: string; subTitle: string }> = {
    index: {
      title: "Projeto Viver Melhor",
      subTitle: "Levantamento de Satisfação",
    },
    coletas: {
      title: "Coletas",
      subTitle: "Gerenciamento de coletas",
    },
    mapas: {
      title: "Mapas",
      subTitle: "Visualização de mapas",
    },
    indicadores: {
      title: "Indicadores",
      subTitle: "Análise de indicadores",
    },
  };
  return (
    <Tabs
      screenOptions={({ route }) => ({
        tabBarActiveTintColor: "#1E3A8A",
        header: () => {
          const currentTitle = titles[route.name];

          return (
            <Header
              title={currentTitle?.title || "App"}
              subTitle={currentTitle?.subTitle || undefined}
            />
          );
        },
      })}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Dashboards",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="coletas"
        options={{
          title: "Coletas",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="document-text" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="mapas"
        options={{
          title: "Mapa",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="map" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="indicadores"
        options={{
          title: "Indicadores",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="bar-chart" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
