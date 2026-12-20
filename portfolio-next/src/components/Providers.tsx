"use client";

import type { ReactNode } from "react";
import { LightboxProvider } from "./Lightbox";
import { ToastProvider } from "./Toast";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <LightboxProvider>{children}</LightboxProvider>
    </ToastProvider>
  );
}
