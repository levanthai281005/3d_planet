import * as THREE from "three";
import { init3DPlanet } from "@/app/components/3D/planet";

const init3DPlanet = (): { scene: THREE.Scene } => {
  const canvas = document.querySelector(
    "canvas.planet_3d",
  ) as HTMLCanvasElement;

  //Scene
  const scene = new THREE.Scene();

  //Camera
  const camera = new THREE.PerspectiveCamera(
    15,
    window.innerWidth / window.innerHeight,
    0.1,
    1000,
  );
  camera.position.x = 0;
  //Renderer

  //Animation Loop
  return { scene };
};

export default init3DPlanet;
