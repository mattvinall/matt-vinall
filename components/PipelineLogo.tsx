import Image from "next/image";

export function PipelineLogo({ size = 36 }: { size?: number }) {
  return (
    <Image
      src="/pipeline-logo.png"
      alt="Pipeline Labs"
      width={size}
      height={size}
      style={{ borderRadius: "10px" }}
    />
  );
}
