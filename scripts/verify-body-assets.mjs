import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const atlasRoot = resolve(here, "../public/anatomy/anatria3d/male");
const manifest = JSON.parse(readFileSync(resolve(atlasRoot, "manifest.json"), "utf8"));

const assets = [
  { file: "skeletal_male.glb", bytes: 2_823_900, blob: "97085e2979cfe6fabc8d0b864d7e94b05f314e60", nodes: 335 },
  { file: "respiratory_male.glb", bytes: 585_232, blob: "ad5205652b415af92bd05b805781039d82dceebc", nodes: 35 },
  { file: "endocrine_male.glb", bytes: 39_824, blob: "7c45c35e90ac49f2224725f186bbb57616a46fd5", nodes: 6 },
  { file: "renal_male.glb", bytes: 59_040, blob: "6cfb98a5caae58094b7010159a74b1b3fefbbded", nodes: 8 }
];

assert.equal(manifest.gender_model, "male");
assert.equal(manifest.license, "CC-BY-SA-4.0");

for (const asset of assets) {
  const assetPath = resolve(atlasRoot, asset.file);
  const bytes = readFileSync(assetPath);
  const size = statSync(assetPath).size;
  assert.equal(size, asset.bytes, `Unexpected size for ${asset.file}: ${size}`);
  assert.equal(bytes.toString("ascii", 0, 4), "glTF", `${asset.file}: GLB magic header is missing`);
  assert.equal(bytes.readUInt32LE(4), 2, `${asset.file}: expected glTF 2.0`);
  assert.equal(bytes.readUInt32LE(8), bytes.length, `${asset.file}: declared length does not match`);

  const gitBlobSha = createHash("sha1")
    .update(`blob ${bytes.length}\0`)
    .update(bytes)
    .digest("hex");
  assert.equal(gitBlobSha, asset.blob, `${asset.file}: differs from pinned upstream blob`);

  const jsonLength = bytes.readUInt32LE(12);
  assert.equal(bytes.readUInt32LE(16), 0x4e4f534a, `${asset.file}: first chunk must be JSON`);
  const gltf = JSON.parse(bytes.toString("utf8", 20, 20 + jsonLength).trim());
  assert.equal(gltf.asset?.version, "2.0", `${asset.file}: asset metadata must identify glTF 2.0`);
  assert.ok(gltf.extensionsUsed?.includes("KHR_draco_mesh_compression"), `${asset.file}: expected Draco compression`);
  assert.equal(gltf.nodes?.length, asset.nodes, `${asset.file}: unexpected node count`);

  const expectedNodes = manifest.organs
    .filter(item => item.mesh_file === asset.file)
    .map(item => item.node);
  const actualNames = (gltf.nodes ?? []).map(node => node.name);
  const actualNodes = new Set(actualNames);
  assert.ok(expectedNodes.length > 0, `${asset.file}: no manifest structures reference this mesh`);
  assert.equal(new Set(expectedNodes).size, expectedNodes.length, `${asset.file}: duplicate manifest node names`);
  for (const node of expectedNodes) {
    assert.ok(actualNodes.has(node), `${asset.file}: manifest node is missing from GLB: ${node}`);
  }
  assert.equal(actualNodes.size, actualNames.length, `${asset.file}: duplicate GLB node names`);
  console.log(`Verified ${asset.file}: ${size.toLocaleString("en-US")} bytes, ${expectedNodes.length} manifest-linked structures, ${actualNodes.size} GLB nodes.`);
}

const notice = readFileSync(resolve(atlasRoot, "NOTICE"), "utf8");
const license = readFileSync(resolve(atlasRoot, "LICENSE"), "utf8");
assert.ok(notice.includes("THE MALE ATLAS — CC BY-SA 4.0"), "Male attribution notice is missing");
assert.ok(license.includes("Creative Commons Attribution-ShareAlike 4.0 International"), "Male CC BY-SA 4.0 licence text is missing");
console.log("Verified male atlas attribution and CC BY-SA 4.0 licence notices.");
