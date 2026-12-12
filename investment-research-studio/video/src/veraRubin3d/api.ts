import * as THREE from 'three';
import {buildSuperchip, setLids} from './assemblies/superchip.js';
import {buildComputeTray, setColdPlateLift, setCooling} from './assemblies/tray.js';
import {createStudioEnvironment} from './studioEnv.js';

export function buildVeraRubinTray(): THREE.Group {
  const tray = buildComputeTray(buildSuperchip) as THREE.Group;
  tray.traverse((obj) => {
    obj.userData.basePos = obj.position.clone();
  });
  return tray;
}

export function applyTrayExplode(tray: THREE.Group, amount: number): void {
  tray.traverse((obj) => {
    const base = obj.userData.basePos as THREE.Vector3 | undefined;
    const ex = obj.userData.explode as [number, number, number] | undefined;
    if (base && ex) {
      obj.position.set(base.x + ex[0] * amount, base.y + ex[1] * amount, base.z + ex[2] * amount);
    }
  });
}

export {setLids, setCooling, setColdPlateLift, createStudioEnvironment};
