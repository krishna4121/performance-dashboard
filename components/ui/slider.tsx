"use client";
import * as React from "react";

export interface SliderProps {
  value?: number[];              // e.g., [v]
  defaultValue?: number[];
  min?: number;
  max?: number;
  step?: number;
  className?: string;
  onValueChange?: (values: number[]) => void;
}

export const Slider: React.FC<SliderProps> = ({
  value,
  defaultValue,
  min = 0,
  max = 100,
  step = 1,
  className,
  onValueChange,
}) => {
  const initial = (value ?? defaultValue ?? [min])[0];
  const [internal, setInternal] = React.useState<number>(initial);

  React.useEffect(() => {
    if (value && value[0] !== internal) setInternal(value[0]);
  }, [value?.[0]]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <input
      type="range"
      className={className}
      min={min}
      max={max}
      step={step}
      value={internal}
      onChange={(e) => {
        const v = Number(e.target.value);
        setInternal(v);
        onValueChange?.([v]);
      }}
    />
  );
};
