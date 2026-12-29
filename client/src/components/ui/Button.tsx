import type { ButtonProps } from "../../types/button";

export default function Button({
  children,
  variant,
  size,
  className = "",
  isSelected,
  ...props
}: ButtonProps) {
  const variants = {
    genre:
      "rounded-xl bg-blue-800 font-bold text-zinc-100 enabled:hover:bg-blue-700 active:translate-y-px active:bg-blue-700/80 aria-pressed:bg-blue-600",
    primary:
      "rounded-full bg-white font-semibold text-black enabled:hover:bg-neutral-200",
    logout:
      "rounded-full border border-red-700/60 bg-red-900 font-semibold text-white enabled:hover:bg-red-800",
  };

  const sizes = {
    sm: "px-5 py-2 text-xs",
    md: "p-2",
    lg: "px-14 py-3",
  };

  return (
    <button
      {...props}
      className={`cursor-pointer transition disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${sizes[size]} ${className}`}
      aria-pressed={isSelected}
    >
      {children}
    </button>
  );
}
