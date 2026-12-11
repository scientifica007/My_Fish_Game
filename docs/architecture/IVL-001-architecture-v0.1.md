# IVL-001 — Interactive Visual Laboratory
Architecture v0.1 | 2026-12-11 | DESIGN_DOCUMENTED / IMPLEMENTATION_NOT_STARTED

## 1. Purpose and boundaries
Investigate visual excellence, organic swimming, 2D control in 3D presentation, and achievable performance. Not a game release. No coins, health, missions, growth, save system, combat, music or network service in this experiment. Visual approval and final engine selection remain open. Lab may be discarded without changing the approved game concept.

## 2. Technical decisions (experimental)
TypeScript + Three.js WebGL 2 renderer + Vite static build; GLB asset format with Blender as candidate authoring tool. Pin versions and lockfile on implementation. Local bundled assets and dependencies; no runtime CDN, telemetry, server API or required internet. Serve built bundle via local HTTP; no file:// guarantee. GitHub Pages possible later but no deployment authorization implied.

## 3. Architecture
Pure simulation core -> immutable frame snapshot -> renderer adapter -> presentation.
Input, simulation, render, assets, instrumentation, UI are separate modules. No Three.js types in simulation. One frame loop, one selected renderer at a time. Application lifecycle: boot, capability check, loading, ready, running, paused, failed, disposed. WebGL context loss pauses simulation and shows recovery/reload message; never silently claim success.

Proposed structure (not created yet):
    lab/ivl-001/
      src/core/{clock,input,random,math}
      src/sim/{fish,current,school,world}
      src/render/{adapter,hybrid,full3d,camera,lighting,water}
      src/art/{fishRig,vegetation,particles,assetLoader}
      src/diagnostics/{metrics,benchmark,export}
      src/ui/
      public/assets/
      tests/{unit,browser}
      package.json
      vite.config.ts
    docs/experiments/IVL-001/

## 4. Model and invariants
Simulation XY plane, world units abstract meters; +X right, +Y up, Z=0 player position. Camera looks from +Z; background z<0, foreground z>0. Art rotation may involve all axes; never alters functional XY position. Initial test bounds x=[-30,30], y=[-12,12]; boundary clamp applies after integration with outward velocity removed. Camera orthographic first; perspective optional paired comparison only with documented framing changes. No camera roll.

State: position, velocity, facing angle, swim intensity, time, current, seeded environmental state. Input arrows/WASD; normalized diagonal; Shift fast swim; Esc pause; R reset; H toggle diagnostics; F optional fullscreen. Clear keys on blur; prevent default scrolling only when play area focused; pause on hidden tab. No required sound.

Simulation fixed timestep 1/60 s, render via requestAnimationFrame, interpolate previous/current position. Cap catch-up at 5 steps/frame, clamp elapsed at 100 ms; log discarded simulation time. Pause/resume resets accumulator. Record seed, timestep, input script and config for reproducibility. Deterministic inputs use ticks, not wall-clock events.

Velocity target v_target = vmax*normalized(input); acceleration toward target bounded by amax. Integrate current separately: ground velocity = swim velocity + U(p,t), with capped current amplitude. Neutral input damps swim velocity; drift possible under current. Testable initial parameters: vmax=4 units/s, fast=7, acceleration=14 units/s², deceleration=18 units/s², |U|<=1.4 units/s. Not final physics. Current sampled in simulation and renderer using same definition/time, not two unrelated animations.

## 5. Visual systems
Fish: single original rig with rest-pose-preserving deformation. Start with 6–10 axial joints and independent fins; phase-continuous wave s,t with increasing tail amplitude, swim-relative speed drives frequency, yaw reversal smoothly over target ~250 ms while movement responds immediately. Preserve mesh normals and bounds; do not apply duplicate skeletal and shader deformation. Movement heading and visual turn are separate; inspect side/front/turn. Procedural temporary mesh labeled PLACEHOLDER, never accepted as final hero art.

Current field: bounded deterministic sum of local flow regions and smooth oscillations. Plants bend down-current with lag; particles advect, bubbles have additional upward velocity, schools blend alignment/cohesion/separation and current. Seeded reset.
Environment: sunlight above, depth attenuation, caustics on sand/rocks, distant reef silhouettes, coral, sea grass, neutral fish school, one optional large ray/whale. Background reduced contrast, foreground fades near fish. No visual obstruction of player.
Hybrid B: shared 3D fish/interactive objects; layered authored backdrop planes and foreground assets, common lighting intent.
Full 3D C: same fish and simulation, all major backdrop geometry volumetric. Keep matched framing/route; log unavoidable aesthetic differences. Do not run both renderers simultaneously during benchmark.
Quality profiles Low/Medium/High/Ultra/Cinematic: explicit pixel ratio cap, asset LOD, vegetation/school/particle count, shadow map size, optional postprocessing. High benchmark fixed; no adaptive quality while measuring. Initial High guardrails: DPR <=1 at 1920x1080 drawing buffer; ~150 draw calls and ~300k triangles as diagnostic targets, not acceptance guarantees. Measure actual draw counts, overdraw and shader costs. Instances, pooling, frustum culling, LOD and disposal; no per-frame asset allocation.

## 6. Asset contract
GLB + source .blend when available; named nodes, documented axes, units, bounding box, rig joints and clips, origin/pivot, texture sizes, materials. Use manifest: asset_id, source, author, license, provenance, sha256, version, status (PLACEHOLDER / CANDIDATE / APPROVED), restrictions. Separate sources from optimized runtime assets. Do not commit unknown-license assets or reference game art. Original procedurally produced geometry can test movement but cannot pass final visual approval without owner review.

## 7. Inspection modes
Free Swim; Character Inspection (close-up, orbit restricted to inspection only); Cinematic View (hide HUD); Motion Inspection (slow/normal/fast/reversal); Lighting Inspection; Current Inspection (optional arrows only in debug); Performance View; Comparison Mode (B/C with deterministic reset, matched camera). Display selected mode and renderer. Minimal HUD, mute default/no audio in lab, reduce-motion options disable unnecessary flashes/shake/distortion.

## 8. Evidence
Record JSON with schema_version, run_id, build commit, renderer, seed, quality, viewport/drawing buffer, devicePixelRatio, browser/OS/GPU as available, timestamps, warmup/sample duration, raw frame intervals or associated CSV, percentile method, draw calls/triangles, context loss/errors, dropped simulation time, result status. User-controlled local export only. Unknown GPU info labeled UNKNOWN; no fingerprinting or transmission.

## 9. Incremental implementation plan
IVL-001A — boot, WebGL capability, fixed-step simulation, normalized input, basic test scene, diagnostics. Exit: functional tests pass; placeholder quality explicitly not accepted.
IVL-001B — original fish asset/rig, skin/material, tail/fins/turn, inspection. Exit: motion evidence and owner review; if art rejected, redesign before expanding.
IVL-001C — cinematic environment, shared field, water/light, reef/plants/school. Exit: integrated scene reviewed against art direction.
IVL-001D — second renderer and controlled comparison. Exit: paired data, identical route/asset/seed, documented differences.
IVL-001E — real-device tests, PDCA improvement, owner review, architecture recommendation. No final engine claim before results.
Every increment: commit, version, reproducible run instructions, test results, known limitations. No game mechanics expansion until the lab decision.

## 10. Risks
Art bottleneck, inconsistent lighting, transparent overdraw, shader incompatibility, context loss, large assets, unstable turns, simulation/render coupling, noncomparable variants, memory leaks. Mitigate via staged review, matched test fixtures, profiling, asset manifest, explicit fallback, versioned config and measured acceptance. No performance claim or generated concept approval yet.
