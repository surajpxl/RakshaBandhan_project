import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function RakhiTying() {
  const handRef = useRef(null);
  const rakhiRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

    tl.from(handRef.current, { x: 300, opacity: 0, duration: 1 }) // Hand slides in
      .from(rakhiRef.current, { y: -200, opacity: 0, duration: 1 }, "-=0.5") // Rakhi drops
      .to(rakhiRef.current, { x: -50, rotate: 20, duration: 0.8 }) // Moves to wrist
      .to(rakhiRef.current, { scale: 0.9, duration: 0.3, yoyo: true, repeat: 1 }); // Tying effect
  }, []);

  return (
    <div className="relative w-full flex justify-center items-center">
      <img ref={handRef} src="/hand.png" alt="Hand" className="w-48" />
      <img
        ref={rakhiRef}
        src="https://www.pngfind.com/pngs/m/671-6719445_rakhi-designs-png-raksha-bandhan-logo-png-transparent.png"
        alt="Rakhi"
        className="w-16 absolute top-16 right-20"
      />
    </div>
  );
}
