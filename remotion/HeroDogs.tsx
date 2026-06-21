import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

const dogs = [
  { x: 0, width: 285, y: 20, scale: 1.02, phase: 0.1, amp: 9, rotate: -0.45 },
  { x: 170, width: 250, y: -6, scale: 1.01, phase: 0.7, amp: 7, rotate: 0.35 },
  { x: 315, width: 250, y: -2, scale: 1.015, phase: 1.25, amp: 8, rotate: -0.2 },
  { x: 500, width: 315, y: 8, scale: 1.025, phase: 1.8, amp: 10, rotate: 0.2 },
  { x: 660, width: 310, y: -18, scale: 1.01, phase: 2.45, amp: 6, rotate: -0.25 },
  { x: 805, width: 255, y: 3, scale: 1.02, phase: 3.0, amp: 8, rotate: 0.4 },
  { x: 995, width: 205, y: -3, scale: 1.015, phase: 3.55, amp: 7, rotate: -0.35 },
];

export function HeroDogs() {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const progress = frame / durationInFrames;

  const intro = interpolate(frame, [0, 1.4 * fps], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const cameraScale = 1.08 + Math.sin(progress * Math.PI * 2) * 0.012;
  const cameraX = Math.sin(progress * Math.PI * 2) * 24;
  const cameraY = Math.cos(progress * Math.PI * 2) * 10;
  const imageWidth = 1920;
  const imageHeight = 1080;
  const sourceWidth = 1200;

  return (
    <AbsoluteFill style={{ background: "#dededd", overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translate(${cameraX}px, ${cameraY}px) scale(${cameraScale})`,
          transformOrigin: "center center",
        }}
      >
        {dogs.map((dog, index) => {
          const left = (dog.x / sourceWidth) * imageWidth;
          const width = (dog.width / sourceWidth) * imageWidth;
          const bob = Math.sin(progress * Math.PI * 2 + dog.phase) * dog.amp;
          const breathe = Math.sin(progress * Math.PI * 4 + dog.phase) * 0.008;
          const rotate = Math.sin(progress * Math.PI * 2 + dog.phase) * dog.rotate;

          return (
            <div
              key={index}
              style={{
                position: "absolute",
                left,
                top: 0,
                width,
                height: imageHeight,
                overflow: "hidden",
                opacity: intro,
                transform: `translateY(${dog.y + bob}px) rotate(${rotate}deg) scale(${dog.scale + breathe})`,
                transformOrigin: "50% 80%",
                filter: "drop-shadow(0 28px 38px rgba(24, 20, 16, 0.16))",
              }}
            >
              <Img
                src={staticFile("hero-dogs-source.png")}
                style={{
                  position: "absolute",
                  left: -left,
                  top: 0,
                  width: imageWidth,
                  height: imageHeight,
                  objectFit: "cover",
                }}
              />
            </div>
          );
        })}
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(115deg, rgba(17, 39, 16, 0.62) 0%, rgba(42, 94, 36, 0.24) 42%, rgba(16, 8, 4, 0.58) 100%)",
        }}
      />
      <AbsoluteFill
        style={{
          background: "radial-gradient(ellipse at center, transparent 42%, rgba(0, 0, 0, 0.36) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: "auto 0 0",
          height: 220,
          background: "linear-gradient(to top, rgba(0, 0, 0, 0.28), transparent)",
        }}
      />
    </AbsoluteFill>
  );
}
