// components/SectionTitle.tsx
import React from "react";
import { Text, TextProps } from "react-native";

interface SectionTitleProps extends TextProps {
  title: string;
  className?: string;
}

export default function SectionTitle({
  title,
  className = "",
  ...props
}: SectionTitleProps) {
  return (
    <Text
      className={["text-[20px] font-semibold", className].join(" ")}
      {...props}
    >

      {title}
    </Text>
  );
}

// use

// <SectionTitle
//   title="Recent Transaction"
//   className="mb-4 "
// />
