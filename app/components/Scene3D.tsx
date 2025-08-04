"use client";

import React, { Suspense, useRef, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, useAnimations } from "@react-three/drei";

function SolarSystem(props: any) {
  const group = useRef();
  const { nodes, materials, animations } = useGLTF(
    "/solar_system_animation.glb"
  );
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    for (const actionName in actions) {
      const action = actions[actionName];
      if (action) {
        action.play();
      }
    }
    return () => {
      for (const actionName in actions) {
        const action = actions[actionName];
        if (action) {
          action.stop();
        }
      }
    };
  }, [actions]);

  return <primitive ref={group} object={nodes.Sketchfab_Scene} {...props} />;
}
useGLTF.preload("/solar_system_animation.glb");

export default function Scene3D() {
  return (
    <div className="absolute top-0 left-0 w-full h-full">
      <Canvas shadows camera={{ position: [0, 50, 150], fov: 50 }}>
        <Suspense fallback={null}>
          <pointLight color="#FFDAB9" intensity={10000} position={[0, 0, 0]} />
          <ambientLight intensity={0.3} />
          <SolarSystem scale={2} position={[0, -10, 0]} />
        </Suspense>
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.2}
          minDistance={50}
          maxDistance={400}
        />
      </Canvas>
    </div>
  );
}