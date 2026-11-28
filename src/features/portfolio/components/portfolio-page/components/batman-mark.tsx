import Image from "next/image";
import { cn } from "@/src/features/shared/lib/utils";

type BatmanMarkProps = {
  className?: string;
};

export function BatmanMark({ className }: BatmanMarkProps) {
  return (
    <Image
      src="/icons/batman-head.svg"
      alt=""
      width={256}
      height={256}
      className={cn("size-full object-contain", className)}
      aria-hidden="true"
    />
  );
}
