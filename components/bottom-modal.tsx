import { Dispatch, SetStateAction } from "react";
import { Modal, Text, TouchableOpacity, View } from "react-native";

interface Props {
    isVisible: boolean;
    setIsVisible: Dispatch<SetStateAction<boolean>>, 
    item: any
}
export const BottomModal = ({isVisible, setIsVisible, item}: Props) => {
    return (
        <Modal
  transparent
  animationType="slide"
  visible={isVisible}
  onRequestClose={() => setIsVisible(false)}
>
  <View className="flex-1 justify-end bg-black/40">
    
    {/* Bottom Sheet */}
    <View className="bg-white rounded-t-3xl p-5">

      <Text className="text-lg font-bold mb-4">
        Property Details
      </Text>

      <Text>Price: ${item.price}</Text>
      <Text>Location: {item.location}</Text>

      <TouchableOpacity
        className="mt-5 bg-primary-300 p-3 rounded-lg"
        onPress={() => setIsVisible(false)}
      >
        <Text className="text-white text-center">Close</Text>
      </TouchableOpacity>

    </View>
  </View>
</Modal>
    )
}