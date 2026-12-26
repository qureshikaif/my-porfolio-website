import { cn } from "@/utils/cn";

export const TiltCard = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => <div className={cn("relative", className)}>{children}</div>;
