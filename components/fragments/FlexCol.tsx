// components/FlexCol.tsx
import React from "react";
import { View, ViewProps } from "react-native";

interface FlexColProps extends ViewProps {
    className?: string;
}

export default function FlexCol({ className = "", ...props }: FlexColProps) {
    return (
        <View
            className={["flex-col items-center", className].join(" ")}
            {...props}
        />
    );
}


// use
/* 

<FlexCol className="justify-start gap-3 mt-4">
  <Text>Atas</Text>
  <Text>Bawah</Text>
</FlexCol>

*/