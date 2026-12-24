// The apprentices (4.2) in the real scene: hidden until their guild works, each on clear floor (rays straight down, as
// spots.mjs), and gone when it stops. Then pictures of each room and of the keep by evening and by night, to look at.
//
//   node tools/world-check/apprentices.mjs <url of the render check page> <folder for the pictures>
import { chromium } from 'playwright-core';

const [url, out] = process.argv.slice(2);
if (!url || !out) {
  console.error('usage: node apprentices.mjs <url> <folder>');
  process.exit(2);
}
const browser = await chromium.launch({ channel: 'msedge', headless: true });
let failed = 0;
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
  page.on('pageerror', (e) => {
    failed++;
    console.log('pageerror:', e.message);
  });
  await page.goto(url);
  await page.waitForFunction(() => window.__world?.ready, null, { timeout: 60000 });
  const show = (working) =>
    page.evaluate(async (on) => {
      const w = window.__world;
      const list = on ? ['a-specialist'] : [];
      const specialists = { designer: list, frontend: list, backend: list, reviewer: list };
      w.update({ ...w.office, specialists }, false);
      const from = w.frames;
      while (w.frames < from + 3) await new Promise(requestAnimationFrame);
      const { THREE, scene, groundY } = w;
      scene.updateMatrixWorld(true);
      const small = scene.children.filter((o) => String(o.userData.agentId).endsWith('-apprentice'));
      const ray = new THREE.Raycaster();
      const mine = (o) => {
        for (let q = o; q; q = q.parent) if (q.userData.agentId || !q.visible) return true;
        return !o.isMesh || o.material.transparent;
      };
      return small.map((o) => {
        const { x, z } = o.position;
        let blocked = 0;
        for (let i = 0; i < 9; i++) {
          const r = i ? 0.25 : 0;
          const a = (i / 8) * Math.PI * 2;
          const px = x + Math.cos(a) * r;
          const pz = z + Math.sin(a) * r;
          ray.set(new THREE.Vector3(px, 2.1, pz), new THREE.Vector3(0, -1, 0));
          ray.far = 2.5;
          const hit = ray.intersectObjects(scene.children, true).find((h) => !mine(h.object));
          if (hit && hit.point.y - groundY(px, pz) > 0.08) blocked++;
        }
        return { id: o.userData.agentId, visible: o.visible, blocked };
      });
    }, working);
  for (const [working, want] of [
    [false, false],
    [true, true],
    [false, false],
    [true, true],
  ]) {
    const rows = await show(working);
    if (rows.length !== 4 || rows.some((r) => r.visible !== want || r.blocked)) {
      failed++;
      console.log('FAILED, a specialist working:', working, JSON.stringify(rows));
    }
  }
  await page.evaluate(() => {
    const w = window.__world;
    for (const [id, spot] of Object.entries(w.places.work)) w.place(id, spot);
  });
  for (const [room, night] of [
    ['studio', 0],
    ['workshop', 0],
    ['library', 0],
    ['overview', 0],
    ['overview', 0.5],
    ['overview', 1],
    ['workshop', 1],
  ]) {
    await page.evaluate(
      ([r, n]) => {
        window.__world.flyToRoom(r);
        window.__world.setNight(n);
      },
      [room, night],
    );
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `${out}/${room}-${night}.png` });
  }
  console.log(failed ? `${failed} failed` : 'the apprentices show, stand clear and go: ok');
} finally {
  await browser.close();
}
process.exit(failed ? 1 : 0);
