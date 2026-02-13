"use client";

import { useLenis } from "@/hooks/useLenis";

type SmoothScrollProviderProps = {
  children: React.ReactNode;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useLenis();
  return <>{children}</>;
}
