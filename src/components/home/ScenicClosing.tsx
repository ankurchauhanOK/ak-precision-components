import Image from "next/image";

export default function ScenicClosing() {
  return (
    <section className="relative h-[320px] w-full overflow-hidden sm:h-[380px] lg:h-[460px]">
      <Image
        src="/images/scenic-closing.jpg"
        alt="A small vintage propeller airplane flying over quiet, rolling hills."
        fill
        sizes="(max-width: 1024px) 100vw, 1100px"
        className="scenic-image object-cover object-[58%_50%] lg:object-center"
      />
    </section>
  );
}
