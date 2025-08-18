import { router, Stack, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Index() {
  const {id} = useLocalSearchParams<{id: string}>()
  return (
    <>
      <Stack.Screen options={{
        title: 'Id'
      }} />
      <View>
        <Text>Index</Text>
        <Text>{id}</Text>
        <Button title="Navigate forward" onPress={() => router.push('/123/edit')} />
      </View>
    </>
  )
}