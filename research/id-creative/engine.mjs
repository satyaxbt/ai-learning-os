import fs from "node:fs";
import { build } from "esbuild";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
const local = fileURLToPath(new URL("./", import.meta.url));
const base = "https://cdn.jsdelivr.net/npm/three@0.188.0/";
const get = async (n) => {
  let r = await fetch(base + n);
  if (!r.ok) throw Error(String(r.status));
  return r.text();
};
const [license, moduleText, core] = await Promise.all(
  ["LICENSE", "build/three.module.js", "build/three.core.js"].map(get),
);
if (!license.includes("MIT License")) throw Error("Periksa lisensi");
let r = await build({
  stdin: {
    contents:
      'export {Scene,Group,ExtrudeGeometry,Shape,BoxGeometry,Mesh,MeshStandardMaterial,WebGLRenderer,Vector2,Vector3,Color,Raycaster,DirectionalLight,HemisphereLight,Bone,OrthographicCamera,CylinderGeometry,SphereGeometry,Box3} from "three.module.js"',
  },
  format: "iife",
  globalName: "THREE",
  target: "es2020",
  write: false,
  minify: true,
  bundle: true,
  plugins: [
    {
      name: "sumber",
      setup(b) {
        b.onResolve({ filter: /three\.(module|core)\.js$/ }, (a) => ({
          path: a.path,
          namespace: "three",
        }));
        b.onLoad({ filter: /.*/, namespace: "three" }, (a) => ({
          contents: a.path.includes(".core.") ? core : moduleText,
        }));
      },
    },
  ],
});
const code = "/*! " + license + " */\n" + r.outputFiles[0].text;
if (/<\/script/i.test(code)) throw Error("Unexpected script tag");
for (let id of [11, 16, 17, 18]) {
  const dir = resolve(
    local,
    "../../content/indonesia/creative/" + id + "/files",
  );
  if (!fs.existsSync(dir + "/index.html")) continue;
  const s = fs.readFileSync(dir + "/index.html", "utf8");
  if (!s.includes("/*THREE_LIB*/")) continue;
  fs.writeFileSync(
    dir + "/index.html",
    s.replace("/*THREE_LIB*/", () => code),
  );
  fs.writeFileSync(dir + "/THREE-LICENSE.txt", license);
}
console.log("Three bundle", code.length);
