"use client";
import { useEffect } from "react";
import { init3DPlanet } from "@/app/components/3D/planet";

export default function Home() {
  useEffect(() => {
    init3DPlanet();
  }, []);
  return (
    <>
      <div className="page">
        <section className="hero_main">
          <canvas className="planet_3d" />
        </section>
      </div>
    </>
  );
}
