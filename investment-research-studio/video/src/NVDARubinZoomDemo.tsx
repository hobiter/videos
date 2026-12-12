import React, {useEffect, useMemo, useState} from 'react';
import {
  AbsoluteFill,
  Easing,
  cancelRender,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  applyTrayExplode,
  buildVeraRubinTray,
  createStudioEnvironment,
  setColdPlateLift,
  setLids,
} from './veraRubin3d/api.ts';

export const rubinZoomSeconds = 18;
export const rubinZoomFrames = rubinZoomSeconds * 30; // 540 frames

const C = {
  bg: '#061019',
  lime: '#b7eb50',
  teal: '#2ee6d6',
  sky: '#59c3ff',
  amber: '#fbbf24',
  ink: '#f1f5f9',
  dim: '#94a3b8',
};

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(frame: number, start: number, dur: number) {
  return interpolate(frame, [start, start + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
}

let cachedRackScene: THREE.Group | null = null;
let rackLoadPromise: Promise<THREE.Group> | null = null;

function loadRackScene(): Promise<THREE.Group> {
  if (cachedRackScene) return Promise.resolve(cachedRackScene);
  if (!rackLoadPromise) {
    const loader = new GLTFLoader();
    rackLoadPromise = new Promise((resolve, reject) => {
      loader.load(
        staticFile('models/ocp-rack-v2.glb'),
        (gltf) => {
          cachedRackScene = gltf.scene;
          resolve(gltf.scene);
        },
        undefined,
        (err) => reject(err),
      );
    });
  }
  return rackLoadPromise;
}

let cachedEnvMap: THREE.Texture | null = null;

function StudioEnvironmentRig() {
  const {gl, scene} = useThree();
  useEffect(() => {
    if (!cachedEnvMap) {
      cachedEnvMap = createStudioEnvironment(gl);
    }
    scene.environment = cachedEnvMap;
    scene.environmentIntensity = 1.05;
  }, [gl, scene]);
  return null;
}

function CameraRig({
  pos,
  target,
  fov,
}: {
  pos: [number, number, number];
  target: [number, number, number];
  fov: number;
}) {
  const {camera} = useThree();
  camera.position.set(pos[0], pos[1], pos[2]);
  if (camera instanceof THREE.PerspectiveCamera) {
    camera.fov = fov;
    camera.near = 0.005;
    camera.far = 40;
    camera.updateProjectionMatrix();
  }
  camera.lookAt(target[0], target[1], target[2]);
  camera.updateMatrixWorld();
  return null;
}

function OcpRackModel({rackScene, opacity}: {rackScene: THREE.Group; opacity: number}) {
  const cloned = useMemo(() => {
    const copy = rackScene.clone(true);
    copy.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.material = new THREE.MeshStandardMaterial({
          color: '#64748b',
          metalness: 0.4,
          roughness: 0.45,
          side: THREE.DoubleSide,
          transparent: opacity < 0.99,
          opacity,
          depthWrite: opacity > 0.6,
        });
      }
    });
    return copy;
  }, [rackScene]);

  useEffect(() => {
    cloned.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.material instanceof THREE.MeshStandardMaterial) {
        obj.material.transparent = opacity < 0.99;
        obj.material.opacity = opacity;
        obj.material.depthWrite = opacity > 0.6;
        obj.material.needsUpdate = true;
      }
    });
  }, [cloned, opacity]);

  if (opacity <= 0.02) return null;
  return <primitive object={cloned} />;
}

function VeraRubinTrayModel({
  trayZ,
  explodeAmount,
  lidsOn,
}: {
  trayZ: number;
  explodeAmount: number;
  lidsOn: boolean;
}) {
  const tray = useMemo(() => buildVeraRubinTray(), []);

  setLids(tray, lidsOn);
  setColdPlateLift(tray, lidsOn);
  applyTrayExplode(tray, explodeAmount);

  return <primitive object={tray} position={[0, 0.1, trayZ]} scale={[0.001, 0.001, 0.001]} />;
}

type ArcSpec = {
  from: [number, number, number];
  to: [number, number, number];
  arcHeight: number;
  color: string;
  tubeRadius: number;
  pulseRadius: number;
  speed: number;
  count: number;
};

function SignalArcs({
  frame,
  arcs,
  opacity,
}: {
  frame: number;
  arcs: ArcSpec[];
  opacity: number;
}) {
  const curves = useMemo(
    () =>
      arcs.map((a) => {
        const p0 = new THREE.Vector3(...a.from);
        const p2 = new THREE.Vector3(...a.to);
        const mid = p0.clone().add(p2).multiplyScalar(0.5);
        mid.y += a.arcHeight;
        return new THREE.QuadraticBezierCurve3(p0, mid, p2);
      }),
    [arcs],
  );

  const tubeGeos = useMemo(
    () => curves.map((c, i) => new THREE.TubeGeometry(c, 28, arcs[i].tubeRadius, 8, false)),
    [curves, arcs],
  );

  useEffect(() => {
    return () => {
      tubeGeos.forEach((g) => g.dispose());
    };
  }, [tubeGeos]);

  if (opacity <= 0.02) return null;

  return (
    <group>
      {arcs.map((a, i) => {
        const curve = curves[i];
        return (
          <group key={i}>
            <mesh geometry={tubeGeos[i]}>
              <meshBasicMaterial
                color={a.color}
                transparent
                opacity={0.42 * opacity}
                depthWrite={false}
              />
            </mesh>
            {Array.from({length: a.count}).map((_, k) => {
              const t = ((frame * a.speed + k / a.count + i * 0.19) % 1 + 1) % 1;
              const pt = curve.getPoint(t);
              return (
                <mesh key={k} position={[pt.x, pt.y, pt.z]}>
                  <sphereGeometry args={[a.pulseRadius, 10, 10]} />
                  <meshBasicMaterial color={a.color} transparent opacity={0.95 * opacity} />
                </mesh>
              );
            })}
          </group>
        );
      })}
    </group>
  );
}

type SceneRigState = {
  s1: number;
  s2: number;
  s3: number;
  rackOpacity: number;
  trayZ: number;
  explodeAmount: number;
  lidsOn: boolean;
  heroX: number;
  heroY: number;
  heroZ: number;
  camPos: [number, number, number];
  camTarget: [number, number, number];
  fov: number;
};

function computeSceneRig(frame: number): SceneRigState {
  const s1 = smoothstep(frame, 0, 145);
  const s2 = smoothstep(frame, 135, 140);
  const s3 = smoothstep(frame, 305, 150);

  const rackOpacity = 1 - s2 * 0.78 - s3 * 0.22;
  const trayZ = 0.04 + s2 * 0.58;
  const explodeAmount =
    smoothstep(frame, 200, 100) * 0.65 + smoothstep(frame, 310, 90) * 0.35;
  const lidsOn = frame < 345;

  const heroX = 0.0585;
  const heroY = 0.108 + 0.125 * explodeAmount;
  const heroZ = trayZ - 0.312;

  const cam1Pos: [number, number, number] = [
    interpolate(s1, [0, 1], [2.35, 0.85]),
    interpolate(s1, [0, 1], [0.45, 0.34]),
    interpolate(s1, [0, 1], [2.85, 1.45]),
  ];
  const cam2Pos: [number, number, number] = [
    interpolate(s2, [0, 1], [0.85, -0.44]),
    interpolate(s2, [0, 1], [0.34, 0.56]),
    interpolate(s2, [0, 1], [1.45, trayZ + 0.58]),
  ];
  const orbit3 = interpolate(frame, [380, 540], [0, 0.07], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cam3Pos: [number, number, number] = [
    heroX + 0.11 - orbit3,
    heroY + 0.185,
    heroZ - 0.145,
  ];

  const camPos: [number, number, number] = [
    cam1Pos[0] * (1 - s2) + cam2Pos[0] * s2 * (1 - s3) + cam3Pos[0] * s3,
    cam1Pos[1] * (1 - s2) + cam2Pos[1] * s2 * (1 - s3) + cam3Pos[1] * s3,
    cam1Pos[2] * (1 - s2) + cam2Pos[2] * s2 * (1 - s3) + cam3Pos[2] * s3,
  ];

  const target1: [number, number, number] = [0, 0.05, 0];
  const target2: [number, number, number] = [0, 0.14, trayZ - 0.08];
  const target3: [number, number, number] = [heroX, heroY + 0.004, heroZ];

  const camTarget: [number, number, number] = [
    target1[0] * (1 - s2) + target2[0] * s2 * (1 - s3) + target3[0] * s3,
    target1[1] * (1 - s2) + target2[1] * s2 * (1 - s3) + target3[1] * s3,
    target1[2] * (1 - s2) + target2[2] * s2 * (1 - s3) + target3[2] * s3,
  ];

  const fov = interpolate(s3, [0, 1], [36, 32]);

  return {
    s1,
    s2,
    s3,
    rackOpacity,
    trayZ,
    explodeAmount,
    lidsOn,
    heroX,
    heroY,
    heroZ,
    camPos,
    camTarget,
    fov,
  };
}

function DemoScene({
  frame,
  rackScene,
  rig,
}: {
  frame: number;
  rackScene: THREE.Group;
  rig: SceneRigState;
}) {
  const {rackOpacity, trayZ, explodeAmount, lidsOn, heroX, heroY, heroZ, camPos, camTarget, fov} = rig;

  const scY = 0.108 + 0.07 * explodeAmount;
  const trayFlowOpacity =
    smoothstep(frame, 180, 35) * (1 - smoothstep(frame, 325, 30));
  const dieFlowOpacity = smoothstep(frame, 365, 35);

  // Stage 2: Board-level signal arcs (ConnectX-9 -> Vera CPU -> Rubin GPUs -> NVLink 6 Spine)
  const trayArcs = useMemo<ArcSpec[]>(() => {
    const nicL: [number, number, number] = [-0.147 - 0.02 * explodeAmount, scY + 0.015, trayZ + 0.22];
    const nicR: [number, number, number] = [0.147 + 0.02 * explodeAmount, scY + 0.015, trayZ + 0.22];
    const cpuL: [number, number, number] = [-0.1105, scY + 0.012, trayZ - 0.173];
    const cpuR: [number, number, number] = [0.1105, scY + 0.012, trayZ - 0.173];
    const gpuLL: [number, number, number] = [-0.1625, heroY + 0.008, heroZ];
    const gpuLR: [number, number, number] = [-0.0585, heroY + 0.008, heroZ];
    const gpuRL: [number, number, number] = [0.0585, heroY + 0.008, heroZ];
    const gpuRR: [number, number, number] = [0.1625, heroY + 0.008, heroZ];
    const spineL: [number, number, number] = [-0.1105, scY + 0.012, trayZ - 0.405];
    const spineR: [number, number, number] = [0.1105, scY + 0.012, trayZ - 0.405];

    return [
      // PCIe Gen6 / SuperNIC -> Vera CPU
      {from: nicL, to: cpuL, arcHeight: 0.055, color: C.sky, tubeRadius: 0.0022, pulseRadius: 0.0055, speed: 0.022, count: 2},
      {from: nicR, to: cpuR, arcHeight: 0.055, color: C.sky, tubeRadius: 0.0022, pulseRadius: 0.0055, speed: 0.022, count: 2},
      // NVLink-C2C (Vera CPU -> Rubin GPUs)
      {from: cpuL, to: gpuLL, arcHeight: 0.032, color: C.lime, tubeRadius: 0.002, pulseRadius: 0.005, speed: 0.028, count: 2},
      {from: cpuL, to: gpuLR, arcHeight: 0.032, color: C.lime, tubeRadius: 0.002, pulseRadius: 0.005, speed: 0.028, count: 2},
      {from: cpuR, to: gpuRL, arcHeight: 0.032, color: C.lime, tubeRadius: 0.002, pulseRadius: 0.005, speed: 0.028, count: 2},
      {from: cpuR, to: gpuRR, arcHeight: 0.032, color: C.lime, tubeRadius: 0.002, pulseRadius: 0.005, speed: 0.028, count: 2},
      // NVLink 6 Scale-Up (Rubin GPUs -> Rear Spine)
      {from: gpuLL, to: spineL, arcHeight: 0.035, color: C.teal, tubeRadius: 0.0026, pulseRadius: 0.006, speed: 0.032, count: 2},
      {from: gpuLR, to: spineL, arcHeight: 0.035, color: C.teal, tubeRadius: 0.0026, pulseRadius: 0.006, speed: 0.032, count: 2},
      {from: gpuRL, to: spineR, arcHeight: 0.035, color: C.teal, tubeRadius: 0.0026, pulseRadius: 0.006, speed: 0.032, count: 2},
      {from: gpuRR, to: spineR, arcHeight: 0.035, color: C.teal, tubeRadius: 0.0026, pulseRadius: 0.006, speed: 0.032, count: 2},
    ];
  }, [explodeAmount, scY, trayZ, heroY, heroZ]);

  // Stage 3: Package-level HBM4 -> Dual Rubin Compute Dies data arcs
  const dieArcs = useMemo<ArcSpec[]>(() => {
    const hbmY = heroY + 0.005 + 0.016 * explodeAmount;
    const dieY = heroY + 0.005 + 0.01 * explodeAmount;
    const out: ArcSpec[] = [];
    for (const sx of [-1, 1]) {
      for (const zOff of [-0.0219, -0.0073, 0.0073, 0.0219]) {
        const targetDieZ = zOff < 0 ? heroZ - 0.0185 : heroZ + 0.0185;
        out.push({
          from: [heroX + sx * 0.0256, hbmY, heroZ + zOff],
          to: [heroX + sx * 0.008, dieY, targetDieZ],
          arcHeight: 0.008,
          color: C.teal,
          tubeRadius: 0.00055,
          pulseRadius: 0.0014,
          speed: 0.036,
          count: 2,
        });
      }
    }
    return out;
  }, [heroX, heroY, heroZ, explodeAmount]);

  return (
    <>
      <color attach="background" args={[C.bg]} />
      <fog attach="fog" args={[C.bg, 3.8, 10.5]} />
      <StudioEnvironmentRig />
      <CameraRig pos={camPos} target={camTarget} fov={fov} />

      <ambientLight intensity={0.28} />
      <directionalLight position={[-1.5, 3.5, 2.0]} intensity={2.1} color="#fff6ea" castShadow />
      <directionalLight position={[2.2, 1.5, -2.0]} intensity={0.85} color="#b8d4ff" />

      <gridHelper args={[8, 24, '#1e3a5f', '#0d1f30']} position={[0, -1.21, 0]} />

      <OcpRackModel rackScene={rackScene} opacity={clamp01(rackOpacity)} />
      <VeraRubinTrayModel trayZ={trayZ} explodeAmount={explodeAmount} lidsOn={lidsOn} />

      <SignalArcs frame={frame} arcs={trayArcs} opacity={trayFlowOpacity} />
      <SignalArcs frame={frame} arcs={dieArcs} opacity={dieFlowOpacity} />
    </>
  );
}

type CalloutItem = {
  id: string;
  worldPos: [number, number, number];
  dx: number;
  dy: number;
  title: string;
  sub: string;
  color: string;
};

function LeaderCallouts({
  rig,
  frame,
}: {
  rig: SceneRigState;
  frame: number;
}) {
  const {trayZ, explodeAmount, heroX, heroY, heroZ, camPos, camTarget, fov} = rig;
  const scY = 0.108 + 0.07 * explodeAmount;

  const trayCalloutsOpacity =
    smoothstep(frame, 185, 25) * (1 - smoothstep(frame, 320, 25));
  const dieCalloutsOpacity = smoothstep(frame, 375, 28);

  let activeList: CalloutItem[] = [];
  let activeOpacity = 0;

  if (trayCalloutsOpacity > 0.02) {
    activeOpacity = trayCalloutsOpacity;
    activeList = [
      {
        id: 'coldplate',
        worldPos: [-0.11, scY + 0.08 + 0.09 * explodeAmount, trayZ - 0.25],
        dx: -160,
        dy: -70,
        title: '铜质液冷冷板',
        sub: '直接接触式全液冷散热',
        color: C.amber,
      },
      {
        id: 'veracpu',
        worldPos: [0.1105, scY + 0.015, trayZ - 0.173],
        dx: 150,
        dy: -55,
        title: 'Vera CPU · 88 核',
        sub: '1.8 TB/s NVLink-C2C 互联',
        color: C.sky,
      },
      {
        id: 'nic',
        worldPos: [0.147 + 0.02 * explodeAmount, scY + 0.015, trayZ + 0.22],
        dx: -155,
        dy: -95,
        title: 'ConnectX-9 SuperNIC',
        sub: 'PCIe Gen6 无缆直连',
        color: C.teal,
      },
    ];
  } else if (dieCalloutsOpacity > 0.02) {
    activeOpacity = dieCalloutsOpacity;
    const hbmY = heroY + 0.005 + 0.016 * explodeAmount;
    const dieY = heroY + 0.005 + 0.01 * explodeAmount;
    activeList = [
      {
        id: 'hbm4',
        worldPos: [heroX + 0.0256, hbmY, heroZ - 0.014],
        dx: -210,
        dy: 105,
        title: 'HBM4 立体堆叠 ×8',
        sub: '20.7 TB 整柜显存 (S53)',
        color: C.sky,
      },
      {
        id: 'rubindie',
        worldPos: [heroX, dieY, heroZ + 0.0185],
        dx: -195,
        dy: -115,
        title: '双计算芯粒 (Dual-Reticle)',
        sub: '3.60 EF NVFP4 推理算力',
        color: C.lime,
      },
      {
        id: 'cowos',
        worldPos: [heroX - 0.036, heroY + 0.003, heroZ + 0.032],
        dx: 175,
        dy: 55,
        title: 'CoWoS-L 硅中介层',
        sub: '高密度微米级硅桥互联',
        color: C.teal,
      },
    ];
  }

  if (activeOpacity <= 0.02 || activeList.length === 0) return null;

  const cam = new THREE.PerspectiveCamera(fov, 1920 / 1080, 0.005, 40);
  cam.position.set(...camPos);
  cam.lookAt(...camTarget);
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();

  const projected = activeList.map((item) => {
    const v = new THREE.Vector3(...item.worldPos).project(cam);
    const sx = (v.x * 0.5 + 0.5) * 1920;
    const sy = (-v.y * 0.5 + 0.5) * 1080;
    return {...item, sx, sy};
  });

  return (
    <svg
      width={1920}
      height={1080}
      viewBox="0 0 1920 1080"
      style={{position: 'absolute', inset: 0, pointerEvents: 'none', opacity: activeOpacity}}
    >
      {projected.map((p) => {
        const elbowX = p.sx + p.dx * 0.55;
        const elbowY = p.sy + p.dy;
        const endX = p.sx + p.dx;
        const alignRight = p.dx < 0;
        const boxW = 285;
        const boxX = alignRight ? endX - boxW : endX;
        const boxY = elbowY - 30;
        return (
          <g key={p.id}>
            <circle cx={p.sx} cy={p.sy} r={6} fill={p.color} />
            <circle cx={p.sx} cy={p.sy} r={12} fill="none" stroke={p.color} strokeWidth={2} opacity={0.6} />
            <polyline
              points={`${p.sx},${p.sy} ${elbowX},${elbowY} ${endX},${elbowY}`}
              fill="none"
              stroke={p.color}
              strokeWidth={2.5}
            />
            <rect
              x={boxX}
              y={boxY}
              width={boxW}
              height={60}
              rx={8}
              fill="rgba(8, 20, 31, 0.88)"
              stroke={p.color}
              strokeOpacity={0.65}
              strokeWidth={1.5}
            />
            <text
              x={boxX + 14}
              y={boxY + 25}
              fill={p.color}
              fontSize={19}
              fontWeight={800}
              fontFamily="Microsoft YaHei UI, Arial, sans-serif"
            >
              {p.title}
            </text>
            <text
              x={boxX + 14}
              y={boxY + 47}
              fill="#cbd5e1"
              fontSize={15}
              fontWeight={600}
              fontFamily="Microsoft YaHei UI, Arial, sans-serif"
            >
              {p.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function NVDARubinZoomDemo() {
  const frame = useCurrentFrame();
  const [rackScene, setRackScene] = useState<THREE.Group | null>(cachedRackScene);

  useEffect(() => {
    if (cachedRackScene) {
      setRackScene(cachedRackScene);
      return;
    }
    const handle = delayRender('Loading OCP Open Rack V2 GLB');
    let active = true;
    loadRackScene()
      .then((loaded) => {
        if (active) setRackScene(loaded);
        continueRender(handle);
      })
      .catch((err) => cancelRender(err));
    return () => {
      active = false;
    };
  }, []);

  const rig = computeSceneRig(frame);

  const stage = frame < 155 ? 1 : frame < 340 ? 2 : 3;
  const stageBadge =
    stage === 1
      ? '01 / 整柜级算力域 · OCP Open Rack + NVL72'
      : stage === 2
        ? '02 / 1U MGX 液冷刀片 · 内部信号全互联'
        : '03 / Rubin GPU · HBM4 喂入双计算芯粒';

  const scaleLabel =
    stage === 1
      ? 'SCALE: 2.2m RACK'
      : stage === 2
        ? 'SCALE: 45cm 1U MGX TRAY'
        : 'SCALE: 92×106mm RUBIN GPU';

  const cardTitle =
    stage === 1
      ? '从标准机柜到 72-GPU 液冷计算域'
      : stage === 2
        ? '1U 无缆化 MGX 刀片：高速信号全链路打通'
        : '掀开顶盖：HBM4 高速显存直连双计算芯粒';

  const cardBody =
    stage === 1
      ? '外层采用开源 OCP Open Rack V2 机柜，内部集成 18 组 1U Vera Rubin 计算刀片与盲插液冷/供电背板。'
      : stage === 2
        ? 'ConnectX-9 网卡通过 PCIe Gen6 无缆中板直连 Vera CPU 与 Rubin GPU，再经 NVLink 6 背板实现 260 TB/s 整柜互联（S53）。'
        : '8 颗 HBM4 立体堆叠通过 CoWoS-L 硅中介层高速喂入双计算芯粒，单柜提供 20.7 TB 显存与 3.60 EF NVFP4 算力。';

  const progressPct = (frame / rubinZoomFrames) * 100;

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: 'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
      {rackScene && (
        <ThreeCanvas
          width={1920}
          height={1080}
          shadows
          gl={{toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05}}
        >
          <DemoScene frame={frame} rackScene={rackScene} rig={rig} />
        </ThreeCanvas>
      )}

      {/* 3D->2D Projected Leader Callouts */}
      {rackScene && <LeaderCallouts rig={rig} frame={frame} />}

      {/* Top HUD Bar */}
      <div
        style={{
          position: 'absolute',
          top: 44,
          left: 64,
          right: 64,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            background: 'rgba(8, 20, 31, 0.8)',
            border: '1px solid rgba(46, 230, 214, 0.28)',
            padding: '8px 18px',
            borderRadius: 999,
          }}
        >
          <div style={{width: 24, height: 4, background: C.lime, borderRadius: 2}} />
          <span style={{color: C.teal, fontSize: 21, fontWeight: 700, letterSpacing: 1.5}}>
            NVDA / 3D 架构钻入 DEMO
          </span>
          <span
            style={{
              background: 'rgba(15, 36, 56, 0.9)',
              border: `1px solid ${C.teal}66`,
              color: C.ink,
              padding: '5px 15px',
              borderRadius: 999,
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            {stageBadge}
          </span>
        </div>
        <div
          style={{
            background: 'rgba(8, 20, 31, 0.85)',
            border: `1px solid ${C.lime}66`,
            color: C.lime,
            padding: '8px 18px',
            borderRadius: 8,
            fontSize: 18,
            fontWeight: 700,
            fontFamily: 'Consolas, monospace',
          }}
        >
          {scaleLabel}
        </div>
      </div>

      {/* Bottom Callout Card */}
      <div
        style={{
          position: 'absolute',
          left: 64,
          bottom: 58,
          width: 780,
          background: 'rgba(8, 20, 31, 0.86)',
          border: `1px solid ${stage === 3 ? C.lime : C.teal}55`,
          borderLeft: `5px solid ${stage === 3 ? C.lime : C.teal}`,
          borderRadius: 12,
          padding: '20px 26px',
          backdropFilter: 'blur(8px)',
        }}
      >
        <div style={{fontSize: 28, fontWeight: 800, color: C.ink, marginBottom: 8}}>{cardTitle}</div>
        <div style={{fontSize: 20, lineHeight: 1.5, color: C.dim}}>{cardBody}</div>
        <div style={{marginTop: 12, fontSize: 15, color: '#64748b'}}>
          3D 模型：OCP Open Rack V2 + Vera Rubin 3D (github.com/bddicken/nvidia) · 规格来源：S05 / S36 / S53
        </div>
      </div>

      {/* Bottom Right Key Spec Pills */}
      <div
        style={{
          position: 'absolute',
          right: 64,
          bottom: 58,
          display: 'flex',
          gap: 14,
        }}
      >
        {[
          {label: 'NVLink 6 带宽', val: '260 TB/s', color: C.teal},
          {label: 'HBM4 显存', val: '20.7 TB', color: C.sky},
          {label: 'NVFP4 推理', val: '3.60 EF', color: C.lime},
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: 'rgba(8, 20, 31, 0.86)',
              border: `1px solid ${item.color}55`,
              borderRadius: 10,
              padding: '14px 18px',
              minWidth: 165,
            }}
          >
            <div style={{fontSize: 15, color: C.dim, marginBottom: 4}}>{item.label}</div>
            <div style={{fontSize: 26, fontWeight: 800, color: item.color}}>{item.val}</div>
          </div>
        ))}
      </div>

      {/* Bottom Progress Bar */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 6, background: '#0e2233'}}>
        <div style={{width: `${progressPct}%`, height: '100%', background: C.lime}} />
      </div>
    </AbsoluteFill>
  );
}
