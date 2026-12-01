"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function ConfettiOnLoad() {
  const [viewport, setViewport] = useState(null);
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    const updateViewport = () =>
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    const updateMotionPreference = () =>
      setReduceMotion(motionPreference.matches);

    updateViewport();
    updateMotionPreference();
    window.addEventListener("resize", updateViewport);
    motionPreference.addEventListener("change", updateMotionPreference);

    return () => {
      window.removeEventListener("resize", updateViewport);
      motionPreference.removeEventListener("change", updateMotionPreference);
    };
  }, []);

  if (!viewport || reduceMotion) return null;

  return (
    <Confetti
      className="confetti"
      width={viewport.width}
      height={viewport.height}
      numberOfPieces={180}
      recycle={false}
    />
  );
}
