import React from "react";
import {Group, Text} from "react-konva";

type Props = {
  text: string;
  x: number;
  y: number;
  color: string;
  align?: "left" | "center" | "right";
  verticalAlign?: "top" | "middle" | "bottom";
  fontFamily?: string;
  fontStyle?: string;
  fontSize?: number;
  outlineColor?: string;
}

export default function OutlinedText(
  {
    text,
    x,
    y,
    color,
    align = "left",
    verticalAlign = "middle",
    fontFamily = "sans-serif",
    fontStyle = "bold",
    fontSize = 14,
    outlineColor = "#ffffff"
  }: Props) {
  return (
    <Group>
      <Text
        text={text}
        x={x}
        y={y}
        align={align}
        verticalAlign={verticalAlign}
        fontFamily={fontFamily}
        fontStyle={fontStyle}
        fontSize={fontSize}
        stroke={outlineColor}
        strokeWidth={3}
      />
      <Text
        text={text}
        x={x}
        y={y}
        align={align}
        verticalAlign={verticalAlign}
        fontFamily={fontFamily}
        fontStyle={fontStyle}
        fontSize={fontSize}
        fill={color}
      />
    </Group>
  );
}
