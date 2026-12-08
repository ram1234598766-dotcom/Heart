import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const dracoPath = resolve(here, "../dist/draco");
const decoderJs = readFileSync(resolve(dracoPath, "draco_decoder.js"), "utf8");
const wrapperJs = readFileSync(resolve(dracoPath, "draco_wasm_wrapper.js"), "utf8");
const wasmPath = resolve(dracoPath, "draco_decoder.wasm");
const wasm = readFileSync(wasmPath);
const dracoLicense = readFileSync(resolve(dracoPath, "LICENSE-APACHE-2.0.txt"), "utf8");
const threeLicense = readFileSync(resolve(dracoPath, "LICENSE-THREE-MIT.txt"), "utf8");

assert.ok(decoderJs.includes("DracoDecoderModule"), "Draco JS decoder is missing or invalid");
assert.ok(wrapperJs.length > 10_000, "Draco WASM wrapper is unexpectedly small");
assert.equal(wasm.toString("hex", 0, 4), "0061736d", "Draco decoder does not have a WebAssembly header");
assert.ok(wasm.length > 100_000, "Draco WASM decoder is unexpectedly small");
assert.ok(dracoLicense.includes("Apache License"), "Google Draco Apache licence notice is missing");
assert.ok(threeLicense.includes("The MIT License"), "Three.js MIT licence notice is missing");

const modelPath = resolve(here, "../dist/models/heart-detailed.glb");
const size = statSync(modelPath).size;
const bytes = readFileSync(modelPath);

assert.ok(size > 100_000 && size < 1_000_000, `Unexpected heart model size: ${size}`);
assert.equal(bytes.toString("ascii", 0, 4), "glTF", "GLB magic header is missing");
assert.equal(bytes.readUInt32LE(4), 2, "Expected glTF 2.0");
assert.equal(bytes.readUInt32LE(8), bytes.length, "GLB declared length does not match the file");

const jsonLength = bytes.readUInt32LE(12);
const jsonType = bytes.readUInt32LE(16);
assert.equal(jsonType, 0x4e4f534a, "First GLB chunk must be JSON");
const gltf = JSON.parse(bytes.toString("utf8", 20, 20 + jsonLength).trim());

const binHeaderOffset = 20 + jsonLength;
assert.equal(bytes.toString("ascii", binHeaderOffset + 4, binHeaderOffset + 8), "BIN\0", "Binary GLB chunk is missing");
const binLength = bytes.readUInt32LE(binHeaderOffset);
const declaredBufferLength = gltf.buffers?.[0]?.byteLength;
assert.ok(Number.isInteger(declaredBufferLength), "GLB buffer length is missing");
assert.ok(declaredBufferLength <= binLength && binLength - declaredBufferLength <= 3, "Binary chunk and buffer byteLength disagree");

assert.ok(gltf.extensionsRequired?.includes("KHR_draco_mesh_compression"), "Expected Draco-compressed geometry");
assert.equal(gltf.nodes?.length, 39, "Expected exactly 39 selectable anatomy nodes");
assert.equal(gltf.meshes?.length, 39, "Expected one mesh for every selected node");
assert.equal(gltf.extras?.selectedStructures, 39, "Subset metadata must declare 39 structures");
assert.equal(gltf.extras?.license, "CC-BY-SA-4.0", "Model licence metadata is missing");

const structureIds = gltf.nodes.map(node => node.extras?.structureId);
assert.equal(new Set(structureIds).size, 39, "Structure IDs must be unique");
assert.ok(structureIds.every((id, index) => typeof id === "string" && id === gltf.nodes[index].name), "Every node must expose its stable structure ID");
for (const node of gltf.nodes) assert.ok(Number.isInteger(node.mesh) && node.mesh >= 0 && node.mesh < gltf.meshes.length, "Node references an invalid mesh");
for (const mesh of gltf.meshes) {
  assert.ok(mesh.primitives?.length, "A selected mesh has no primitives");
  for (const primitive of mesh.primitives) {
    const view = primitive.extensions?.KHR_draco_mesh_compression?.bufferView;
    assert.ok(Number.isInteger(view) && view >= 0 && view < gltf.bufferViews.length, "A mesh is missing its Draco buffer view");
  }
}
for (const view of gltf.bufferViews) {
  const start = view.byteOffset ?? 0;
  assert.ok(start >= 0 && start + view.byteLength <= declaredBufferLength, "A buffer view extends past the binary data");
}

console.log(`Verified heart model: ${size.toLocaleString("en-US")} bytes, 39 meshes, ${gltf.accessors.length} accessors, Draco compression, CC BY-SA 4.0.`);
