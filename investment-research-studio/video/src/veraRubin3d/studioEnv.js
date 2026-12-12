import * as THREE from 'three';

/** Build an environment scene of emissive softboxes and prefilter it with PMREM. */
export function createStudioEnvironment(renderer) {
  const env = new THREE.Scene();
  const roomGeo = new THREE.SphereGeometry(50, 48, 24);
  const cols = [];
  const pos = roomGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const y = pos.getY(i) / 50;
    const v = y > 0 ? 0.045 + Math.pow(y, 3) * 0.3 : 0.03 + (y + 1) * 0.02;
    cols.push(v, v * 1.01, v * 1.03);
  }
  roomGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  env.add(new THREE.Mesh(roomGeo, new THREE.MeshBasicMaterial({vertexColors: true, side: THREE.BackSide})));

  const panel = (w, h, intensity, p, look, color = 0xffffff) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide}),
    );
    m.position.set(...p);
    m.lookAt(...look);
    env.add(m);
  };

  panel(40, 26, 3.0, [0, 34, 0], [0, 0, 0]);
  panel(40, 5, 5.0, [0, 22, -26], [0, 0, 0], 0xf4f6ff);
  panel(40, 4, 3.5, [0, 20, 27], [0, 0, 0], 0xfff6ea);
  panel(5, 40, 4.5, [-26, 22, 0], [0, 0, 0], 0xf2f5ff);
  panel(5, 40, 3.5, [26, 20, 0], [0, 0, 0], 0xfff4e6);
  panel(14, 14, 2.5, [-18, 24, 18], [0, 0, 0], 0xffffff);
  panel(14, 14, 2.0, [18, 24, -18], [0, 0, 0], 0xffffff);
  panel(60, 10, 1.6, [0, 4, 34], [0, 8, 0], 0xfff3e2);
  panel(60, 10, 1.0, [0, 4, -34], [0, 8, 0], 0xeef3ff);
  panel(2.0, 34, 9.0, [-30, 10, 8], [0, 0, 0], 0xffffff);
  panel(2.0, 34, 7.0, [30, 9, -8], [0, 0, 0], 0xffffff);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const rt = pmrem.fromScene(env, 0.03);
  pmrem.dispose();
  return rt.texture;
}
