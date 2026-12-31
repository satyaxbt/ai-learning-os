import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import { fileURLToPath } from "node:url";
const base = fileURLToPath(
  new URL("../../content/indonesia/creative/63/files", import.meta.url),
);
const folder = path.join(base, "pulau");
fs.mkdirSync(folder, { recursive: true });
const target = path.join(folder, "three.min.js");
if (!fs.existsSync(target)) {
  const grab = async (f) => {
    const r = await fetch("https://cdn.jsdelivr.net/npm/three@0.188.0/" + f);
    if (!r.ok) throw Error("Three.js " + r.status);
    return r.text();
  };
  const [license, module, core] = await Promise.all(
    ["LICENSE", "build/three.module.js", "build/three.core.js"].map(grab),
  );
  const res = await build({
    stdin: {
      contents:
        'export {Scene,Group,Mesh,MeshStandardMaterial,MeshBasicMaterial,BoxGeometry,CylinderGeometry,SphereGeometry,IcosahedronGeometry,ConeGeometry,PlaneGeometry,TorusGeometry,Color,DirectionalLight,HemisphereLight,PerspectiveCamera,WebGLRenderer,Fog,InstancedMesh,Object3D,Vector3,Vector2,PCFShadowMap,DoubleSide,MathUtils} from "three.module.js"',
    },
    format: "iife",
    globalName: "THREE",
    target: "es2020",
    write: false,
    minify: true,
    bundle: true,
    plugins: [
      {
        name: "lokal",
        setup(b) {
          b.onResolve({ filter: /three\.(module|core)\.js$/ }, (a) => ({
            path: a.path,
            namespace: "three",
          }));
          b.onLoad({ filter: /.*/, namespace: "three" }, (a) => ({
            contents: a.path.includes(".core.") ? core : module,
          }));
        },
      },
    ],
  });
  const code = "/*! " + license + " */\n" + res.outputFiles[0].text;
  if (!license.includes("MIT License") || /<\/script/i.test(code))
    throw Error("Periksa lisensi atau isi pustaka");
  fs.writeFileSync(target, code);
  fs.writeFileSync(path.join(folder, "THREE-LICENSE.txt"), license);
}
const baca = (f) => fs.readFileSync(path.join(folder, f), "utf8").trim();
if (fs.existsSync(path.join(folder, "dunia.js"))) {
  let page = baca("index.html").replace(
    /<link rel="stylesheet" href="gaya.css"\s*\/?>/,
    () => "<style>" + baca("gaya.css") + "</style>",
  );
  for (const f of ["three.min.js", "kendali.js", "dunia.js"])
    page = page.replace(
      '<script src="' + f + '"></script>',
      () => "<script>" + baca(f) + "</script>",
    );
  if (page.includes('src="')) throw Error("Skrip luar masih dipakai");
  fs.writeFileSync(path.join(base, "index.html"), page);
  console.log("ukuran", page.length);
}
