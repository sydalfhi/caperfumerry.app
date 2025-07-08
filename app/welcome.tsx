// app/welcome.tsx
import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import parfume from "../assets/image/perfume.png";
import slice from "../assets/image/slice.png";
import Ca from "../assets/icon/Ca.svg";
import Bintangone from "../assets/icon/Bintangone.svg";
import Bintangtwo from "../assets/icon/Bintangtwo.svg";
import Bintangthree from "../assets/icon/Bintangthree.svg";
import Bintangfourth from "../assets/icon/Bintangfourth.svg";
import Bintangfive from "../assets/icon/Bintangfive.svg";
import { useAuthStore } from '../store/authStore';
export default function WelcomeScreen() {
  const router = useRouter();

  const { user } = useAuthStore();

  const handleContinue = () => {
    router.replace(user ? '/tabs/home' : '/(auth)/login');
  };

  return (
    <View className="relative items-center flex-1 bg-black juctify-center">
      <Ca
        width={34}
        height={33}
        style={{
          position: 'absolute',
          top: 40,   // ~10 in Tailwind (40px)
          left: 40,
        }}
      />
      <Bintangone
        width={13}
        height={17}
        style={{
          position: 'absolute',
          top: 100,   // ~10 in Tailwind (40px)
          right: 150,
        }}
      />
      <Bintangtwo
        width={19}
        height={19}
        style={{
          position: 'absolute',
          top: 150,   // ~10 in Tailwind (40px)
          left: 100,
        }}
      />
      <Bintangthree
        width={36}
        height={36}
        style={{
          position: 'absolute',
          top: 170,   // ~10 in Tailwind (40px)
          right: 80,
        }}
      />
      <Bintangfourth
        width={25}
        height={25}
        style={{
          position: 'absolute',
          top: 250,   // ~10 in Tailwind (40px)
          left: 80,
        }}
      />
      <Bintangfive
        width={25}
        height={25}
        style={{
          position: 'absolute',
          top: 290,   // ~10 in Tailwind (40px)
          right: 80,
        }}
      />

      <Image source={parfume} width={302} height={325} className='mt-14' />
      <Image source={slice} width={377} height={400} className='absolute top-0 left-0 right-0' />
      <Text className='text-white w-[300px] text-lg font-semibold -mt-10'>Hello There</Text>
      <Text className='text-white w-[300px] font-black text-5xl'>Welcome back.</Text>
      <Text className='text-white w-[300px]'>sinta let's do our best and achieve the best sales
        today with us.</Text>
      <Image source={slice} width={377} height={400} className='absolute bottom-0 left-0 right-0 rotate-180' />

      <Pressable
        onPress={handleContinue}
      >
        <Text className='text-white w-[300px] text-center mt-14 '>Tap here to start</Text>
      </Pressable>
    </View>
  );
}
