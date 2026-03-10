import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider, useAuth } from "@/contexts/auth-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs as WebTabs } from "expo-router/tabs";
import { NativeTabs } from "expo-router/unstable-native-tabs";
import { Slot } from "expo-router";
import { Platform, ActivityIndicator, View } from "react-native";
import * as AC from "@bacons/apple-colors";

export default function Layout() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RootGate />
      </AuthProvider>
    </ThemeProvider>
  );
}

function RootGate() {
  const { session, loading } = useAuth();

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: AC.systemBackground as any,
        }}
      >
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!session) {
    return <Slot />;
  }

  return <TabsLayout />;
}

function TabsLayout() {
  if (process.env.EXPO_OS === "web") {
    return <WebTabsLayout />;
  }
  return <NativeTabsLayout />;
}

function WebTabsLayout() {
  return (
    <WebTabs
      screenOptions={{ headerShown: false }}
    >
      <WebTabs.Screen
        name="(home)"
        options={{
          title: "Mountain",
          tabBarIcon: (props) => <MaterialIcons {...props} name="terrain" />,
        }}
      />
      <WebTabs.Screen
        name="(feed)"
        options={{
          title: "Feed",
          tabBarIcon: (props) => <MaterialIcons {...props} name="photo-library" />,
        }}
      />
      <WebTabs.Screen
        name="(viewpoints)"
        options={{
          title: "Viewpoints",
          tabBarIcon: (props) => <MaterialIcons {...props} name="place" />,
        }}
      />
      <WebTabs.Screen
        name="(profile)"
        options={{
          title: "Profile",
          tabBarIcon: (props) => <MaterialIcons {...props} name="person" />,
        }}
      />
      <WebTabs.Screen name="photo" options={{ href: null }} />
      <WebTabs.Screen name="viewpoint" options={{ href: null }} />
      <WebTabs.Screen name="(auth)" options={{ href: null }} />
    </WebTabs>
  );
}

function NativeTabsLayout() {
  return (
    <NativeTabs>
      <NativeTabs.Trigger name="(home)">
        <NativeTabs.Trigger.Label>Mountain</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: { default: "mountain.2", selected: "mountain.2.fill" } },
            default: {
              src: (
                <NativeTabs.Trigger.VectorIcon
                  family={MaterialIcons}
                  name="terrain"
                />
              ),
            },
          })}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="(feed)">
        <NativeTabs.Trigger.Label>Feed</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: {
              sf: { default: "photo.on.rectangle", selected: "photo.on.rectangle.fill" },
            },
            default: {
              src: (
                <NativeTabs.Trigger.VectorIcon
                  family={MaterialIcons}
                  name="photo-library"
                />
              ),
            },
          })}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="(viewpoints)">
        <NativeTabs.Trigger.Label>Viewpoints</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: { default: "mappin.circle", selected: "mappin.circle.fill" } },
            default: {
              src: (
                <NativeTabs.Trigger.VectorIcon
                  family={MaterialIcons}
                  name="place"
                />
              ),
            },
          })}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="(profile)">
        <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon
          {...Platform.select({
            ios: { sf: { default: "person.crop.circle", selected: "person.crop.circle.fill" } },
            default: {
              src: (
                <NativeTabs.Trigger.VectorIcon
                  family={MaterialIcons}
                  name="person"
                />
              ),
            },
          })}
        />
      </NativeTabs.Trigger>
      <NativeTabs.Trigger name="photo" hidden />
      <NativeTabs.Trigger name="viewpoint" hidden />
      <NativeTabs.Trigger name="(auth)" hidden />
    </NativeTabs>
  );
}
