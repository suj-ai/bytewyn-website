"use client";

import dynamic from "next/dynamic";
import type { BrandLottieProps } from "@/components/lottie";
import { cn } from "@/lib/utils";

const Player = dynamic(() => import("@/components/lottie").then((module) => module.BrandLottie), { ssr: false });

/** Brand animation, loaded only where it is shown. Give it a size so nothing moves when it arrives. */
export function Lottie({ className, ...props }: Pick<BrandLottieProps, "name" | "loop" | "className">) {
  return (
    <div aria-hidden="true" className={cn("*:size-full", className)}>
      <Player {...props} />
    </div>
  );
}
