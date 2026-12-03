import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Image, OrbitControls, RoundedBox, Sparkles, useGLTF } from "@react-three/drei";
import { Button } from "@/components/ui/button";
import eyeCareImage from "@/assets/project-eyecare.jpg";
import petManiaImage from "@/assets/project-petmania.jpg";
import quizImage from "@/assets/project-quiz.jpg";
import { RotateCcw, Sparkles as SparklesIcon } from "lucide-react";
import { SkeletonUtils } from "three-stdlib";
import type { Group, Mesh } from "three";

const projects = [
  { title: "Eye care", image: eyeCareImage, tint: "mint" },
  { title: "Pet Mania", image: petManiaImage, tint: "coral" },
  { title: "Quiz app", image: quizImage, tint: "sunshine" },
] as const;

const smartphoneModelUrl = `${import.meta.env.BASE_URL}models/portfolio-smartphone.glb`;

type AppChoice = 0 | 1 | 2;
type Palette = { primary: string; coral: string; sunshine: string; mint: string };

function readThemeColor(token: string) {
  const probe = document.createElement("span");
  probe.style.color = `var(${token})`;
  probe.className = "scene-color-probe";
  document.body.append(probe);
  const color = getComputedStyle(probe).color;
  probe.remove();
  const context = document.createElement("canvas").getContext("2d");
  if (!context) return color;
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [red, green, blue] = context.getImageData(0, 0, 1, 1).data;
  return `rgb(${red} ${green} ${blue})`;
}

function PortfolioObject({ activeApp, palette }: { activeApp: AppChoice; palette: Palette }) {
  const model = useGLTF(smartphoneModelUrl);
  const phone = useRef<Group | null>(null);
  const mintCard = useRef<Mesh | null>(null);
  const coralCard = useRef<Mesh | null>(null);
  const yellowCard = useRef<Mesh | null>(null);
  const rotation = useRef(0);
  const screenImages = [useRef<Mesh | null>(null), useRef<Mesh | null>(null), useRef<Mesh | null>(null)];

  useEffect(() => {
    if (!phone.current) return;
    const clone = SkeletonUtils.clone(model.scene);
    clone.scale.set(15.3, 15.3, 15.3);
    clone.rotation.set(Math.PI / 2, 0, 0);
    phone.current.add(clone);
    return () => {
      phone.current?.remove(clone);
    };
  }, [model.scene]);

  useFrame((state, delta) => {
    rotation.current += Math.min(delta, 0.05) * 0.2;
    if (phone.current) {
      phone.current.position.y = Math.sin(state.clock.elapsedTime * 0.78) * 0.065;
      phone.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.42) * 0.035;
    }
    [mintCard.current, coralCard.current, yellowCard.current].forEach((object, index) => {
      if (!object) return;
      const angle = rotation.current + index * ((Math.PI * 2) / 3);
      object.position.x = Math.cos(angle) * 1.62;
      object.position.y = Math.sin(angle * 1.2) * 0.26 + Math.sin(angle) * 0.78;
      object.position.z = Math.sin(angle) * 0.5 - 0.08;
      object.rotation.y = Math.sin(angle) * 0.27;
      object.rotation.z = Math.cos(angle) * 0.08;
    });
    screenImages.forEach((screen, index) => {
      if (screen.current) screen.current.visible = activeApp === index;
    });
  });

  const imagePanel = (index: number) => (
    <Image
      key={projects[index]?.title ?? index}
      ref={screenImages[index] ?? null}
      position={[0, 0, 0.09]}
      scale={[0.9, 1.86]}
      url={projects[index]?.image ?? eyeCareImage}
      toneMapped={false}
      transparent
    />
  );

  return (
    <group position={[0, -0.04, 0]}>
      <group ref={phone} position={[0, 0, 0]} rotation={[0.02, -0.12, 0]}>
        {projects.map((_, index) => imagePanel(index))}
      </group>
      <RoundedBox ref={mintCard} args={[0.48, 0.66, 0.07]} radius={0.075} smoothness={4} castShadow>
        <meshStandardMaterial color={palette.mint} roughness={0.4} />
      </RoundedBox>
      <RoundedBox ref={coralCard} args={[0.48, 0.66, 0.07]} radius={0.075} smoothness={4} castShadow>
        <meshStandardMaterial color={palette.coral} roughness={0.4} />
      </RoundedBox>
      <RoundedBox ref={yellowCard} args={[0.48, 0.66, 0.07]} radius={0.075} smoothness={4} castShadow>
        <meshStandardMaterial color={palette.sunshine} roughness={0.4} />
      </RoundedBox>
      <Sparkles count={22} scale={[4.6, 3.8, 2.4]} size={2.1} speed={0.22} opacity={0.52} color={palette.primary} />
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
          >
            <ambientLight intensity={1.15} />
            <directionalLight position={[-3, 5, 6]} intensity={2.1} color={palette.sunshine} />
            <directionalLight position={[4, 1, 2]} intensity={1.1} color={palette.mint} />
            <Suspense fallback={null}>
              <PortfolioObject activeApp={activeApp} palette={palette} />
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

useGLTF.preload(smartphoneModelUrl);