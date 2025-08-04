import { Text, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function DetailsScreen() {
  const navigation = useNavigation();

  return (
    <View className="flex-1 items-center justify-center bg-gray-100 py-10">
          <Text className="m-5 text-center text-xl font-bold">Pagina Detalles</Text>
          <View className=" m-auto w-[90%] justify-center gap-5 rounded-lg bg-gray-200 p-5 text-center">
            <Text>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius repellendus reiciendis
              inventore similique voluptate aspernatur eveniet, ipsa ad ducimus odit. Dolorum laborum
              reprehenderit ipsam id mollitia beatae delectus sunt voluptatibus? Lorem ipsum dolor sit
              amet consectetur adipisicing elit. Eius repellendus reiciendis inventore similique
              voluptate aspernatur eveniet, ipsa ad ducimus odit. Dolorum laborum reprehenderit ipsam id
              mollitia beatae delectus sunt voluptatibus?
            </Text>
            <Text>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius repellendus reiciendis
              inventore similique voluptate aspernatur eveniet, ipsa ad ducimus odit. Dolorum laborum
              reprehenderit ipsam id mollitia beatae delectus sunt voluptatibus? Lorem ipsum dolor sit
              amet consectetur adipisicing elit. Eius repellendus reiciendis inventore similique
              voluptate aspernatur eveniet, ipsa ad ducimus odit. Dolorum laborum reprehenderit ipsam id
              mollitia beatae delectus sunt voluptatibus?
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('About')}
            className="my-3 w-[90%] rounded bg-blue-500 p-4">
            <Text className=" text-center text-xl font-bold text-white">Ir a About</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('Inicio')}
            className="my-3 w-[90%] rounded bg-blue-500 p-4">
            <Text className=" text-center text-xl font-bold text-white">Ir a Home</Text>
          </TouchableOpacity>
        </View>
  );
}