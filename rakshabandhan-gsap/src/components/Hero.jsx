import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Hero() {
  const rakhiRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Background fade-in
    gsap.from(containerRef.current, {
      opacity: 0,
      duration: 1,
      ease: "power2.out",
    });

    // Rakhi scale & spin
    gsap.fromTo(
      rakhiRef.current,
      { scale: 0, rotate: 0 },
      { scale: 1, rotate: 360, duration: 1.5, ease: "back.out(1.7)", delay: 0.5 }
    );

    // Title reveal
    gsap.from(titleRef.current, {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 1.5,
    });

    // Subtitle reveal
    gsap.from(subtitleRef.current, {
      y: 30,
      opacity: 0,
      duration: 1,
      ease: "power3.out",
      delay: 2,
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-pink-200 to-yellow-100 relative overflow-hidden"
    >
      <img ref={rakhiRef} src="https://www.pngfind.com/pngs/m/671-6719445_rakhi-designs-png-raksha-bandhan-logo-png-transparent.png" alt="Rakhi" className="w-40 h-40 mb-6" />
      <h1 ref={titleRef} className="text-5xl font-bold text-pink-700 drop-shadow-lg">
        Happy Rakshabandhan
      </h1>
      <p ref={subtitleRef} className="text-lg text-pink-600 mt-2">
        Celebrating the bond of love and protection
      </p>
    </div>
  );
}
