import { usePushNotifications } from "@/hooks/usePushNotifications"
import { Platform, Text, View } from "react-native"

export default function Index() {
  const { expoPushToken, notification } = usePushNotifications()
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}>
      <Text>Edit app/index.tsx ssdsdsto .</Text>
      <Text>Push Notification Token:</Text>
      <Text>{expoPushToken}</Text>
      <Text>Last Notification:</Text>
      <Text>{JSON.stringify(notification)}</Text>
    </View>
  )
}
