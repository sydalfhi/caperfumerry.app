// app/welcome.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, Pressable, Image, Alert, Linking, TouchableOpacity, Modal } from 'react-native';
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
import { useLastVersionApp } from '../hooks/useLastVersionApp';
import { localVersionApp } from '../constants/versi';
export default function WelcomeScreen() {
  const router = useRouter();

  const { user } = useAuthStore();



  const handleContinue = () => {
    router.replace(user ? '/tabs/home' : '/(auth)/login');
  };

  const { data: versionApp, isLoading, isError } = useLastVersionApp();
  // console.log("🚀 ~ WelcomeScreen ~ versionApp:", versionApp)
  const [needsUpdate, setNeedsUpdate] = useState(false);

  useEffect(() => {
    if (versionApp?.data) {
      // alert(versionApp?.data.response[0].versi_app);
      if (versionApp?.data.response[0].versi_app == localVersionApp) {
        setNeedsUpdate(false);
      } else {
        setNeedsUpdate(true);
      }
    }
  }, [versionApp]);





  const ForceUpdateModal = ({ visible }) => {
    const handleUpdate = () => {
      const playStoreUrl = 'https://play.google.com/store/apps/details?id=com.syadalfhi.ca_original_react';
      Linking.openURL(playStoreUrl).catch(() => {
        Alert.alert('Gagal membuka Play Store', 'Silakan coba lagi nanti.');
      });
    };

    return (
      <Modal
        visible={visible}
        transparent={true}
        animationType="fade"
        statusBarTranslucent={true}
        onRequestClose={() => { }} // Nonaktifkan tombol back
      >
        <View className="items-center justify-center flex-1 px-6 bg-black/70">
          <View className="w-full max-w-md p-6 bg-white shadow-2xl rounded-2xl">
            {/* Icon */}
            <View className="items-center mb-4">
              <Text className="mb-3 text-4xl">🚀</Text>
            </View>

            {/* Title */}
            <Text className="mb-4 text-2xl font-bold text-center text-gray-900">
              Update Diperlukan
            </Text>

            {/* Message */}
            <Text className="mb-6 text-base leading-6 text-center text-gray-600">
              Versi baru aplikasi telah tersedia.
              {'\n'}
              Anda harus memperbarui untuk melanjutkan menggunakan aplikasi.
            </Text>

            {/* Update Button */}
            <TouchableOpacity
              onPress={handleUpdate}
              className="py-4 mb-2 bg-blue-600 rounded-xl"
              activeOpacity={0.8}
            >
              <Text className="text-base font-semibold text-center text-white">
                Update Sekarang
              </Text>
            </TouchableOpacity>

            {/* Warning Text */}
            <Text className="mt-2 text-xs text-center text-red-500">
              Tidak dapat melanjutkan tanpa update
            </Text>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <View className="relative items-center flex-1 bg-black juctify-center">
      <ForceUpdateModal visible={needsUpdate} />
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
      <Text className='text-white w-[300px] text-lg font-semibold -mt-10'>Salfasoft POS</Text>
      <Text className='text-white w-[300px] font-black text-5xl'>CA PERFUMERRY</Text>
      <Text className='text-white w-[300px]'>Apikasi POS lengkap untuk CA Perfumerry</Text>
      <Image source={slice} width={377} height={400} className='absolute bottom-0 left-0 right-0 rotate-180' />

      <Pressable
        onPress={handleContinue}
      >
        <Text className='text-white w-[300px] text-center mt-14 '>Tap here to start</Text>
      </Pressable>
    </View>
  );



}


