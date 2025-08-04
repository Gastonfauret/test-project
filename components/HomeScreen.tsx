import { Text, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();
  return (
    <View className='flex-1 items-center justify-center bg-gray-100 py-10' >
      <Text className='text-center font-bold text-xl m-5'>Página Principal</Text>
      <View className=' w-[90%] bg-gray-200 m-auto p-5 rounded-lg text-center justify-center gap-5'>
        <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius repellendus reiciendis inventore similique voluptate aspernatur eveniet, ipsa ad ducimus odit. Dolorum laborum reprehenderit ipsam id mollitia beatae delectus sunt voluptatibus?
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius repellendus reiciendis inventore similique voluptate aspernatur eveniet, ipsa ad ducimus odit. Dolorum laborum reprehenderit ipsam id mollitia beatae delectus sunt voluptatibus?    
        </Text>
        <Text>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius repellendus reiciendis inventore similique voluptate aspernatur eveniet, ipsa ad ducimus odit. Dolorum laborum reprehenderit ipsam id mollitia beatae delectus sunt voluptatibus?
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Eius repellendus reiciendis inventore similique voluptate aspernatur eveniet, ipsa ad ducimus odit. Dolorum laborum reprehenderit ipsam id mollitia beatae delectus sunt voluptatibus?    
        </Text>        
      </View>
      <TouchableOpacity onPress={() => navigation.navigate('Detalles')}
        className='bg-blue-500 p-4 rounded w-[90%] my-3'>
        <Text className=' text-center text-white font-bold text-xl'>Ir a Detalles</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('About')}
        className='bg-blue-500 p-4 rounded w-[90%] my-3'>
        <Text className=' text-center text-white font-bold text-xl'>Ir a About</Text>
      </TouchableOpacity>     
    </View>
  );
}