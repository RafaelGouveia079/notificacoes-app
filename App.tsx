import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";

import {
  Ionicons,
  Feather,
} from "@expo/vector-icons";

/* =========================
   TYPESCRIPT
========================= */

type NotificationItem = {
  id: string;
  user: string;
  action: string;
  time: string;
  avatar: string;
  postImage?: string;
  comment?: string;
  button?: string;
  type: "all" | "comments" | "alerts";
};

const notifications: NotificationItem[] = [
  {
    id: "1",
    user: "nebulanomad",
    action: "Curtiu seu post",
    time: "1d",
    avatar: "https://i.pravatar.cc/150?img=32",
    postImage:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    type: "all",
  },

  {
    id: "2",
    user: "starryskies23",
    action: "Começou a seguir você",
    time: "1d",
    avatar: "https://i.pravatar.cc/150?img=44",
    button: "Ver",
    type: "alerts",
  },

  {
    id: "3",
    user: "emberecho",
    action: "Curtiu seu comentário",
    time: "2d",
    avatar: "https://i.pravatar.cc/150?img=12",
    comment: "Feliz aniversário!!! 🎉🎉",
    type: "comments",
  },

  {
    id: "4",
    user: "lunavoyager",
    action: "Salvou seu post",
    time: "3d",
    avatar: "https://i.pravatar.cc/150?img=15",
    postImage:
      "https://images.unsplash.com/photo-1494526585095-c41746248156",
    type: "alerts",
  },

  {
    id: "5",
    user: "shadowlynx",
    action: "Comentou no seu post",
    time: "4d",
    avatar: "https://i.pravatar.cc/150?img=56",
    postImage:
      "https://images.unsplash.com/photo-1494526585095-c41746248156",
    comment: "Vou em setembro. E você?",
    type: "comments",
  },

  {
    id: "6",
    user: "nebulanomad",
    action: "Compartilhou um post que você...",
    time: "5d",
    avatar: "https://i.pravatar.cc/150?img=20",
    postImage:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    type: "alerts",
  },

  {
    id: "7",
    user: "lunavoyager",
    action: "Curtiu seu comentário",
    time: "5d",
    avatar: "https://i.pravatar.cc/150?img=15",
    comment: "Que fofo!!!",
    type: "comments",
  },
];

/* =========================
   APP
========================= */

export default function App() {
  const [selectedTab, setSelectedTab] = useState<
    "all" | "comments" | "alerts"
  >("all");

  const filteredNotifications =
    selectedTab === "all"
      ? notifications
      : notifications.filter(
          (item) => item.type === selectedTab
        );

  const renderItem = ({
    item,
  }: {
    item: NotificationItem;
  }) => (
    <View style={styles.notificationContainer}>
      {/* Bolinha Azul */}
      <View style={styles.blueDot} />

      {/* Avatar */}
      <Image
        source={{ uri: item.avatar }}
        style={styles.avatar}
      />

      {/* Conteúdo */}
      <View style={styles.content}>
        <Text style={styles.mainText}>
          <Text style={styles.username}>
            {item.user}
          </Text>{" "}
          <Text style={styles.time}>
            {item.time}
          </Text>
        </Text>

        <Text style={styles.action}>
          {item.action}
        </Text>

        {item.comment && (
          <View style={styles.commentBox}>
            <View style={styles.commentBar} />
            <Text style={styles.commentText}>
              {item.comment}
            </Text>
          </View>
        )}
      </View>

      {/* Botão ou imagem */}
      {item.button ? (
        <TouchableOpacity style={styles.followButton}>
          <Text style={styles.followText}>
            {item.button}
          </Text>
        </TouchableOpacity>
      ) : item.postImage ? (
        <Image
          source={{ uri: item.postImage }}
          style={styles.postImage}
        />
      ) : null}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Ionicons
          name="chevron-back"
          size={34}
          color="black"
        />

        <Text style={styles.title}>
          Notificações
        </Text>

        <View style={{ width: 34 }} />
      </View>

      {/* FILTROS */}
      <View style={styles.tabsContainer}>

        {/* TUDO */}
        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === "all"
              ? styles.activeBlueTab
              : styles.yellowTab,
          ]}
          onPress={() => setSelectedTab("all")}
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === "all"
                ? styles.activeWhiteText
                : styles.blackText,
            ]}
          >
            Tudo
          </Text>
        </TouchableOpacity>

        {/* COMENTÁRIOS */}
        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === "comments"
              ? styles.activeBlueTab
              : styles.yellowTab,
          ]}
          onPress={() =>
            setSelectedTab("comments")
          }
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === "comments"
                ? styles.activeWhiteText
                : styles.blackText,
            ]}
          >
            Comentários
          </Text>
        </TouchableOpacity>

        {/* ALERTAS */}
        <TouchableOpacity
          style={[
            styles.tabButton,
            selectedTab === "alerts"
              ? styles.activeBlueTab
              : styles.yellowTab,
          ]}
          onPress={() =>
            setSelectedTab("alerts")
          }
        >
          <Text
            style={[
              styles.tabText,
              selectedTab === "alerts"
                ? styles.activeWhiteText
                : styles.blackText,
            ]}
          >
            Alertas
          </Text>
        </TouchableOpacity>
      </View>

      {/* LISTA */}
      <FlatList
        data={filteredNotifications}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

      {/* MENU INFERIOR */}
      <View style={styles.bottomTab}>
        <Ionicons
          name="home"
          size={34}
          color="#2EA7FF"
        />

        <Feather
          name="message-circle"
          size={32}
          color="#2EA7FF"
        />

        <Ionicons
          name="camera-outline"
          size={38}
          color="#2EA7FF"
        />

        <Ionicons
          name="notifications-outline"
          size={34}
          color="#2EA7FF"
        />

        <Ionicons
          name="person-outline"
          size={34}
          color="#2EA7FF"
        />
      </View>
    </SafeAreaView>
  );
}

/* =========================
   ESTILOS
========================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingTop: 10,
    marginBottom: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#000",
  },

  tabsContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginBottom: 20,
  },

  tabButton: {
    paddingVertical: 14,
    paddingHorizontal: 26,
    borderRadius: 30,
  },

  /* BOTÃO ATIVO */
  activeBlueTab: {
    backgroundColor: "#9CCBFF",
  },

  /* BOTÃO INATIVO */
  yellowTab: {
    backgroundColor: "#FFD400",
  },

  tabText: {
    fontSize: 18,
    fontWeight: "600",
  },

  /* TEXTO BOTÃO ATIVO */
  activeWhiteText: {
    color: "#FFF",
  },

  /* TEXTO BOTÃO INATIVO */
  blackText: {
    color: "#000",
  },

  notificationContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingHorizontal: 12,
    marginBottom: 28,
  },

  blueDot: {
    width: 12,
    height: 12,
    borderRadius: 10,
    backgroundColor: "#2EA7FF",
    marginTop: 32,
    marginRight: 10,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
  },

  content: {
    flex: 1,
    marginLeft: 14,
  },

  mainText: {
    flexDirection: "row",
    alignItems: "center",
  },

  username: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000",
  },

  time: {
    fontSize: 18,
    color: "#8E8E8E",
  },

  action: {
    fontSize: 17,
    color: "#8E8E8E",
    marginTop: 2,
  },

  commentBox: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  commentBar: {
    width: 5,
    height: 32,
    backgroundColor: "#D9D9D9",
    borderRadius: 10,
    marginRight: 10,
  },

  commentText: {
    fontSize: 16,
    color: "#666",
  },

  postImage: {
    width: 70,
    height: 70,
    borderRadius: 18,
  },

  followButton: {
    backgroundColor: "#FFD400",
    width: 95,
    height: 55,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  followText: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "600",
  },

  bottomTab: {
    height: 90,
    backgroundColor: "#F8ECD7",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#EEE",
  },
});