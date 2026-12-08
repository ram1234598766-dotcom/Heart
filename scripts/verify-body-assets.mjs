import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const assetPath = resolve(here, "../public/anatomy/anatria3d/male/skeletal_male.glb");
const manifestPath = resolve(here, "../public/anatomy/anatria3d/male/manifest.json");
const noticePath = resolve(here, "../public/anatomy/anatria3d/male/NOTICE");
const licensePath = resolve(here, "../public/anatomy/anatria3d/male/LICENSE");

const bytes = readFileSync(assetPath);
const size = statSync(assetPath).size;
assert.equal(size, 2_823_900, `Unexpected skeletal GLB size: ${size}`);
assert.equal(bytes.toString("ascii", 0, 4), "glTF", "GLB magic header is missing");
assert.equal(bytes.readUInt32LE(4), 2, "Expected glTF 2.0");
assert.equal(bytes.readUInt32LE(8), bytes.length, "GLB declared length does not match the file");

const gitBlobSha = createHash("sha1")
  .update(`blob ${bytes.length}\0`)
  .update(bytes)
  .digest("hex");
assert.equal(gitBlobSha, "97085e2979cfe6fabc8d0b864d7e94b05f314e60", "Vendored GLB differs from the pinned upstream blob");

const jsonLength = bytes.readUInt32LE(12);
assert.equal(bytes.readUInt32LE(16), 0x4e4f534a, "First GLB chunk must be JSON");
const gltf = JSON.parse(bytes.toString("utf8", 20, 20 + jsonLength).trim());
assert.equal(gltf.asset?.version, "2.0", "GLB asset metadata must identify glTF 2.0");
assert.ok(gltf.extensionsUsed?.includes("KHR_draco_mesh_compression"), "Expected Draco-compressed geometry");

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
assert.equal(manifest.gender_model, "male");
assert.equal(manifest.license, "CC-BY-SA-4.0");
const expected = manifest.organs.filter(item => item.mesh_file === "skeletal_male.glb");
const expectedNames = expected.map(item => item.node);
const actualNames = (gltf.nodes ?? []).map(node => node.name);
assert.equal(expected.length, 335, "Expected 335 skeletal manifest structures");
assert.equal(gltf.nodes?.length, 335, "Expected 335 skeletal GLB nodes");
assert.equal(gltf.meshes?.length, 335, "Expected one mesh per skeletal structure");
assert.equal(new Set(expectedNames).size, expectedNames.length, "Manifest node names must be unique");
assert.equal(new Set(actualNames).size, actualNames.length, "GLB node names must be unique");
assert.deepEqual([...actualNames].sort(), [...expectedNames].sort(), "GLB node names must match the skeletal manifest exactly");

const notice = readFileSync(noticePath, "utf8");
const license = readFileSync(licensePath, "utf8");
assert.ok(notice.includes("THE MALE ATLAS — CC BY-SA 4.0"), "Male attribution notice is missing");
assert.ok(license.includes("Creative Commons Attribution-ShareAlike 4.0 International"), "Male CC BY-SA 4.0 licence text is missing");

console.log(`Verified male skeletal asset: ${size.toLocaleString("en-US")} bytes, ${actualNames.length} nodes, exact manifest match, pinned Git blob ${gitBlobSha}, Draco compression, CC BY-SA 4.0.`);
