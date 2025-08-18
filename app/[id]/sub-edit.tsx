import { router, Stack, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";

export default function SubEdit() {
  const {id} = useLocalSearchParams<{id: string}>()
  return (
    <>
      <Stack.Screen options={{
        title: 'SubEdit'
      }} />
      <View>
        <Text>SubEdit</Text>
        <Text>{id}</Text>
        <Button title="Navigate forward" onPress={() => router.push('/123/sub-sub-edit')} />
      </View>
    </>
  )
}