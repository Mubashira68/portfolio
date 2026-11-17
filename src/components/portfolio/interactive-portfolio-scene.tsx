import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Image, OrbitControls, RoundedBox, Sparkles, Torus } from "@react-three/drei";
import { Button } from "@/components/ui/button";
import eyeCareImage from "@/assets/project-eyecare.jpg";
import petManiaImage from "@/assets/project-petmania.jpg";
import quizImage from "@/assets/project-quiz.jpg";
import { RotateCcw, Sparkles as SparklesIcon } from "lucide-react";
import type { Mesh } from "three";

const projects = [
  { title: "Eye care", image: eyeCareImage, tint: "mint" },
  { title: "Pet Mania", image: petManiaImage, tint: "coral" },
  { title: "Quiz app", image: quizImage, tint: "sunshine" },
] as const;

type AppChoice = 0 | 1 | 2;
type Palette = { ink: string; frame: string; screen: string; primary: string; coral: string; sunshine: string; mint: string };

function readThemeColor(token: string) {
  const probe = document.createElement("span");
  probe.style.color = `var(${token})`;
  probe.className = "scene-color-probe";
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  return color;
}

function PortfolioObject({ activeApp }: { activeApp: AppChoice }) {
  const phone = useRef<Mesh | null>(null);
  const mintCard = useRef<Mesh | null>(null);
  const coralCard = useRef<Mesh | null>(null);
  const yellowCard = useRef<Mesh | null>(null);
  const rotation = useRef(0);

  useFrame((state, delta) => {
    rotation.current += Math.min(delta, 0.05) * 0.2;
    if (phone.current) {
      phone.current.position.y = Math.sin(state.clock.elapsedTime * 0.78) * 0.065;
      phone.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.42) * 0.035;
    }
    const orbit = [mintCard.current, coralCard.current, yellowCard.current];
    orbit.forEach((object, index) => {
      if (!object) return;
      const angle = rotation.current + index * ((Math.PI * 2) / 3);
      object.position.x = Math.cos(angle) * 1.62;
      object.position.y = Math.sin(angle * 1.2) * 0.26 + Math.sin(angle) * 0.78;
      object.position.z = Math.sin(angle) * 0.5 - 0.08;
      object.rotation.y = Math.sin(angle) * 0.27;
      object.rotation.z = Math.cos(angle) * 0.08;
    });
  });

  return (
    <group position={[0, -0.04, 0]}>
      <Torus args={[1.56, 0.008, 8, 100]} rotation={[0.13, 0.12, 0.2]}>
        <meshBasicMaterial color={palette.primary} transparent opacity={0.54} />
      </Torus>
      <Torus args={[1.89, 0.007, 8, 100]} rotation={[-0.1, 0.2, -0.32]}>
        <meshBasicMaterial color={palette.coral} transparent opacity={0.5} />
      </Torus>

      <group ref={phone} rotation={[-0.06, -0.12, 0.02]}>
        <RoundedBox args={[1.23, 2.48, 0.18]} radius={0.14} smoothness={5} castShadow receiveShadow>
          <meshStandardMaterial color={palette.ink} metalness={0.78} roughness={0.22} />
        </RoundedBox>
        <RoundedBox position={[0, 0, 0.1]} args={[1.15, 2.4, 0.09]} radius={0.12} smoothness={5}>
          <meshStandardMaterial color={palette.frame} metalness={0.3} roughness={0.2} />
        </RoundedBox>
        <RoundedBox position={[0, 0, 0.151]} args={[1.05, 2.18, 0.025]} radius={0.105} smoothness={5}>
          <meshBasicMaterial color={palette.screen} />
        </RoundedBox>
        <Image
          position={[0, -0.005, 0.169]}
          scale={[0.99, 2.11]}
          url={projects[activeApp].image}
          transparent
          toneMapped={false}
        />
        <RoundedBox position={[0, 1.03, 0.171]} args={[0.31, 0.052, 0.018]} radius={0.022} smoothness={3}>
          <meshBasicMaterial color="#121821" />
        </RoundedBox>
        <RoundedBox position={[0, -1.12, 0.174]} args={[0.25, 0.025, 0.015]} radius={0.012} smoothness={3}>
          <meshBasicMaterial color="#f5f7f5" />
        </RoundedBox>
        <RoundedBox position={[0.627, 0.38, 0]} args={[0.025, 0.29, 0.045]} radius={0.012} smoothness={3}>
          <meshStandardMaterial color="#505a65" metalness={0.6} roughness={0.32} />
        </RoundedBox>
        <mesh position={[0, 1.205, 0.13]}>
          <sphereGeometry args={[0.025, 16, 12]} />
          <meshBasicMaterial color={palette.ink} />
        </mesh>
      </group>

      {([mintCard, coralCard, yellowCard] as const).map((ref, index) => (
        <mesh key={projects[index]?.title} ref={ref} castShadow>
          <boxGeometry args={[0.47, 0.64, 0.055]} />
          <meshStandardMaterial
            color={index === 0 ? palette.mint : index === 1 ? palette.coral : palette.sunshine}
            roughness={0.42}
            metalness={0.05}
          />
        </mesh>
      ))}

      <Sparkles count={24} scale={[4.6, 3.8, 2.4]} size={2.1} speed={0.22} opacity={0.6} color={palette.primary} />
    </group>
  );
}

function ReadyOnFrame({ onReady }: { onReady: () => void }) {
  const done = useRef(false);
  useFrame(() => {
    if (!done.current) {
      done.current = true;
      onReady();
    }
  });
  return null;
}

export default function InteractivePortfolioScene() {
  const [activeApp, setActiveApp] = useState<AppChoice>(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [palette, setPalette] = useState<Palette | null>(null);
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    setPalette({
      ink: readThemeColor("--foreground"),
      frame: readThemeColor("--muted-foreground"),
      screen: readThemeColor("--background"),
      primary: readThemeColor("--primary"),
      coral: readThemeColor("--coral"),
      sunshine: readThemeColor("--sunshine"),
      mint: readThemeColor("--mint"),
    });
  }, []);

  return (
    <div className="portfolio-3d" data-scene-ready={sceneReady ? "true" : undefined}>
      <div className="portfolio-3d-stage" aria-label="Interactive 3D phone showing Mubashira's app projects">
        {palette ? (
          <Canvas
            camera={{ position: [0, 0.05, 6.8], fov: 32 }}
            dpr={[1, 1.4]}
            gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
            shadows
          >
            <ambientLight intensity={1.15} />
            <directionalLight position={[-3, 5, 6]} intensity={2.3} color={palette.sunshine} />
            <directionalLight position={[4, 1, 2]} intensity={1.25} color={palette.mint} />
            <pointLight position={[0, -3, 3]} intensity={24} distance={8} color={palette.coral} />
            <Suspense fallback={null}>
              <PortfolioObject activeApp={activeApp} />
            </Suspense>
            <OrbitControls
              makeDefault
              enablePan={false}
              enableZoom
              minDistance={5.6}
              maxDistance={8.4}
              autoRotate={autoRotate}
              autoRotateSpeed={0.65}
              enableDamping
              dampingFactor={0.08}
            />
            <ReadyOnFrame onReady={() => setSceneReady(true)} />
          </Canvas>
        ) : (
          <img className="portfolio-3d-poster" src={eyeCareImage} alt="Eye care mobile app concept" />
        )}
        <div className="scene-index" aria-hidden="true"><span /> 3D / 01</div>
        <div className="scene-caption"><SparklesIcon aria-hidden="true" /> Little ideas, brought to life</div>
      </div>

      <div className="portfolio-3d-toolbar">
        <div className="app-switcher" role="group" aria-label="Choose a project for the 3D phone">
          {projects.map((project, index) => (
            <Button
              key={project.title}
              type="button"
              size="sm"
              variant={activeApp === index ? "secondary" : "ghost"}
              aria-pressed={activeApp === index}
              className={`app-choice${activeApp === index ? " is-active" : ""}`}
              onClick={() => setActiveApp(index as AppChoice)}
            >
              <span className={`app-dot app-dot-${project.tint}`} />
              {project.title}
            </Button>
          ))}
        </div>
        <Button
          type="button"
          size="icon"
          variant="outline"
          className="scene-motion-toggle"
          title={autoRotate ? "Pause automatic rotation" : "Resume automatic rotation"}
          aria-label={autoRotate ? "Pause automatic rotation" : "Resume automatic rotation"}
          onClick={() => setAutoRotate((value) => !value)}
        >
          {autoRotate ? <RotateCcw aria-hidden="true" /> : <SparklesIcon aria-hidden="true" />}
        </Button>
      </div>
      <p className="scene-touch-hint">Drag to turn <span>·</span> Pinch or scroll to zoom</p>
    </div>
  );
}