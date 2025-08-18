import { Stack, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

export default function SubEdit() {
  const {id} = useLocalSearchParams<{id: string}>()
  return (
    <>
      <Stack.Screen options={{
        title: 'SubSubEdit'
      }} />
      <View>
        <Text>SubSubEdit</Text>
        <Text>{id}</Text>
      </View>
    </>
  )
}