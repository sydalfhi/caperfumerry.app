// components/FlexRow.tsx
import React from "react";
import { View, ViewProps } from "react-native";

interface FlexRowProps extends ViewProps {
    className?: string;
}

export default function FlexRow({ className = "", ...props }: FlexRowProps) {
    return (
        <View
            className={["flex-row items-center", className].join(" ")}
            {...props}
        />
    );
}

// use
/* 


<FlexRow className="justify-between gap-4 mb-2">
  <Text>Item 1</Text>
  <Text>Item 2</Text>
</FlexRow>

*/