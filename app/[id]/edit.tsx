import { router, Stack, useLocalSearchParams } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Edit() {
  const {id} = useLocalSearchParams<{id: string}>()
  return (
    <>
      <Stack.Screen options={{
        title: 'Edit'
      }} />
      <View>
        <Text>Edit</Text>
        <Text>{id}</Text>
        <Button title="Navigate forward" onPress={() => router.push('/123/sub-edit')} />
      </View>
    </>
  )
}