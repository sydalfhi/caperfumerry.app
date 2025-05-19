



import React from "react";
import { View, ScrollView, Text } from "react-native";

import Background from "../../../assets/image/Backround.svg";
import { getDeviceWidth } from "../../../utils/dimensions";
import SectionTitle from "../../../components/elements/SectionTitle";
import { Link } from "expo-router";
import FlexRow from "../../../components/fragments/FlexRow";
import { StatusBar } from "expo-status-bar";


export default function HomeScreen() {
  const width = getDeviceWidth();

  return (
    <ScrollView className="bg-white">
      <StatusBar style="light" />

      <View>
        <View className="relative mb-5 ">
          <Background className="relative z-10" width={width} height={width} />

          <View className="absolute top-20 left-1/2 -translate-x-1/2  z-40 w-[100vw] px-14 py-2 bg-red-500/0">

            <FlexRow className="items-center justify-between">
              <View className="w-[35px] bg-white rounded-full  h-[35px]"></View>
              <View className="w-[35px] bg-white rounded-full  h-[35px]"></View>
            </FlexRow>
          </View>

          <View className="absolute top-0 -left-[100px] rounded-full w-[280px] h-[280px] bg-white/10 blur-xl"></View>
          <View className="absolute -top-[120px] -right-[120px] rounded-full w-[280px] h-[280px] bg-white/10 blur-xl"></View>
          <View className="absolute z-30 -top-[120px] left-[0px] rounded-full w-[280px] h-[280px] bg-black"></View>
          <View className="absolute z-30 top-[80px] -right-[110px] rounded-full w-[280px] h-[280px] bg-black"></View>
          <View className="absolute -z-10 top-[240px] left-1/2 -translate-x-1/2 rounded-full w-[280px] h-[180px] bg-black/20 blur-xl "></View>
          <View className="absolute -z-10 top-[155px]  -right-[60px]  rounded-full w-[280px] h-[250px] bg-black blur-xl "></View>
          <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-[100vw] h-[340px] backdrop-blur-3xl"></View>
          <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-[350px] h-[300px] bg-red-500/0">
            <View className="relative flex flex-col items-center justify-center w-full h-full">
              <Text className="text-lg text-center text-white ">Today's Income (Rp)</Text>
              <Text className="mt-4 text-5xl font-black text-center text-white">Rp 15.759.360</Text>
              <View className="flex-row items-center justify-around w-full mt-6">
                <View className="flex-row items-center justify-center gap-3 p-2 bg-white/40">
                  <Text className="text-white ">Product Sold</Text>
                  <Text className="text-xl font-bold text-white">360</Text>
                </View>
                <View className="flex-row items-center justify-center gap-3 p-2 bg-white/40">
                  <Text className="text-white ">Customer</Text>
                  <Text className="text-xl font-bold text-white">120</Text>
                </View>
              </View>
            </View>

          </View>


        </View>

        <View className="px-6">
          {/* service */}
          <View>
            <SectionTitle
              title="Service"
              className="mb-4 "
            />


            <FlexRow className="justify-between gap-1 ">
              <View className="w-[32%] h-[150px] bg-black rounded-md my-2">
                <View className="relative w-full h-[100px] ">
                  <View className="absolute left-1/3 -translate-x-1/2 top-1/3 -translate-y-1/2 w-[40px] h-[40px] bg-primary z-10 rounded-full"></View>
                  <View className=" absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex z-20 justify-center items-center w-[60px] h-[60px] bg-black rounded-full ">
                    <View><Text className="text-5xl">📃</Text></View>
                  </View>
                  <View className="w-[40px] h-[40px] bg-secondary z-10 rounded-full absolute left-2/3 -translate-x-1/2 top-2/3 -translate-y-1/2"></View>
                </View>
                <Text className="mt-2 text-lg font-semibold text-center text-white">Check Stok</Text>
              </View>
              <View className="w-[32%] h-[150px] bg-black rounded-md my-2">
                <View className="relative w-full h-[100px] ">
                  <View className="absolute left-1/3 -translate-x-1/2 top-1/3 -translate-y-1/2 w-[40px] h-[40px] bg-primary z-10 rounded-full"></View>
                  <View className=" absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex z-20 justify-center items-center w-[60px] h-[60px] bg-black rounded-full ">
                    <View><Text className="text-5xl">📃</Text></View>
                  </View>
                  <View className="w-[40px] h-[40px] bg-secondary z-10 rounded-full absolute left-2/3 -translate-x-1/2 top-2/3 -translate-y-1/2"></View>
                </View>
                <Text className="mt-2 text-lg font-semibold text-center text-white">Bill Pay</Text>

              </View>
              <View className="w-[32%] h-[150px] bg-black rounded-md my-2">
                <View className="relative w-full h-[100px] ">
                  <View className="absolute left-1/3 -translate-x-1/2 top-1/3 -translate-y-1/2 w-[40px] h-[40px] bg-primary z-10 rounded-full"></View>
                  <View className=" absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 flex z-20 justify-center items-center w-[60px] h-[60px] bg-black rounded-full ">
                    <View><Text className="text-5xl">📃</Text></View>
                  </View>
                  <View className="w-[40px] h-[40px] bg-secondary z-10 rounded-full absolute left-2/3 -translate-x-1/2 top-2/3 -translate-y-1/2"></View>
                </View>
                <Text className="mt-2 text-lg font-semibold text-center text-white">More</Text>

              </View>
            </FlexRow>
          </View>


          {/* Last Transaction */}
          <View className="mt-7">
            <FlexRow className="justify-between gap-4 mb-5">
              <SectionTitle
                title="Recent Transaction"
                className="mb-4 "
              />
              <Link href="/tabs/transactions">Show All</Link>
            </FlexRow>



            <View>
              <View className="flex-row items-start mb-3">
                <View className="items-center justify-center w-16 h-16 mr-4 bg-purple-100 rounded-xl">
                  <Text className="text-2xl">💎</Text>
                </View>

                <View className="flex-1">
                  <Text className="text-xl font-bold text-gray-900">Umum</Text>
                  <Text className="text-sm text-gray-500">2025-05-19</Text>
                </View>
                <View className="">
                  <Text className="text-lg">Rp 700K</Text>
                </View>
              </View>
            </View>

            {/*  */}

            <View>
              <View className="flex-row items-start mb-3">
                <View className="items-center justify-center w-16 h-16 mr-4 bg-purple-100 rounded-xl">
                  <Text className="text-2xl">💎</Text>
                </View>

                <View className="flex-1">
                  <Text className="text-xl font-bold text-gray-900">Umum</Text>
                  <Text className="text-sm text-gray-500">2025-05-19</Text>
                </View>
                <View className="">
                  <Text className="text-lg">Rp 700K</Text>
                </View>
              </View>
            </View>

            {/*  */}

            <View>
              <View className="flex-row items-start mb-3">
                <View className="items-center justify-center w-16 h-16 mr-4 bg-purple-100 rounded-xl">
                  <Text className="text-2xl">💎</Text>
                </View>

                <View className="flex-1">
                  <Text className="text-xl font-bold text-gray-900">Umum</Text>
                  <Text className="text-sm text-gray-500">2025-05-19</Text>
                </View>
                <View className="">
                  <Text className="text-lg">Rp 700K</Text>
                </View>
              </View>
            </View>



          </View>
        </View>

      </View>
    </ScrollView>
  );
}
