"use client";
import { cn } from "@/utils/cn";

export const Marquee = ({
  children,
  reverse = false,
  className,
  duration = 32,
}: {
  children: React.ReactNode;
  reverse?: boolean;
  className?: string;
  duration?: number;
}) => {
  return (
    <div
      className={cn(
        "overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]",
        className
      )}
    >
      <div
        className="flex w-max animate-marquee"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        }}
      >
        <div className="flex items-center gap-4 pr-4">{children}</div>
        <div aria-hidden="true" className="flex items-center gap-4 pr-4">
          {children}
        </div>
      </div>
    </div>
  );
};
