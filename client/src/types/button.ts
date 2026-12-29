import type { ComponentProps } from "react";

export interface ButtonProps extends ComponentProps<"button"> {
  variant: "genre" | "primary" | "logout";
  size: "sm" | "md" | "lg";
  isSelected?: boolean;
}
