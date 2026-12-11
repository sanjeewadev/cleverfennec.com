import Image from "next/image";

/** The parent link supplies the accessible studio name. */
export function BrandLogo({ eager = false }: { eager?: boolean }) {
  return (
    <Image
      src="/brand/clever-fennec-studio.svg"
      alt=""
      width={363}
      height={104}
      unoptimized
      loading={eager ? "eager" : "lazy"}
      style={{ width: "100%", height: "auto" }}
      className="brand-logo"
    />
  );
}

export function BrandMark() {
  return (
    <Image
      src="/brand/fennec-mark.svg"
      alt=""
      width={100}
      height={104}
      unoptimized
      style={{ width: "100%", height: "auto" }}
      className="brand-mark"
    />
  );
}
