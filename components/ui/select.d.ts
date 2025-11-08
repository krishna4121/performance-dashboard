import * as React from "react";

export interface SelectProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  children?: React.ReactNode;
  className?: string;
}

export const Select: React.ComponentType<SelectProps>;

export const SelectTrigger: React.ComponentType<{
  className?: string;
  children?: React.ReactNode;
}>;

export const SelectValue: React.ComponentType<{
  placeholder?: string;
  className?: string;
}>;

export const SelectContent: React.ComponentType<{
  className?: string;
  children?: React.ReactNode;
}>;

export const SelectItem: React.ComponentType<{
  value: string;
  className?: string;
  children?: React.ReactNode;
}>;
