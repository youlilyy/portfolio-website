"use client"; // this is a client component because it uses the ShaderGradientCanvas component which is a client component

import { ShaderGradientCanvas, ShaderGradient } from "@shadergradient/react";

export default function BackgroundShader() {
  return (
    <ShaderGradientCanvas
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
      }}
      pixelDensity={1}
      fov={45}
    >
      <ShaderGradient
        control="query"
        urlString="https://shadergradient.co/customize?animate=on&axesHelper=on&bgColor1=%23000000&bgColor2=%23000000&brightness=1.5&cAzimuthAngle=60&cDistance=7.1&cPolarAngle=90&cameraZoom=15.3&color1=%23161617&color2=%23252525&color3=%236d6d6d&destination=onCanvas&embedMode=off&envPreset=dawn&format=gif&fov=45&frameRate=10&gizmoHelper=hide&grain=off&lightType=3d&loop=on&loopDuration=10&pixelDensity=1&positionX=0&positionY=-0.15&positionZ=0&range=disabled&rangeEnd=40&rangeStart=0&reflection=0.1&rotationX=0&rotationY=0&rotationZ=0&shader=defaults&type=sphere&uAmplitude=1.4&uDensity=1.1&uFrequency=5.5&uSpeed=0.1&uStrength=0.4&uTime=0&wireframe=false"
      />
    </ShaderGradientCanvas>
  );
}