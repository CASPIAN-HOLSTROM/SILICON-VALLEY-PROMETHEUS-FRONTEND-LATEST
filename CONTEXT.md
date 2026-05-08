# PROMETHEUS Domain Language

This document defines the core concepts of the Prometheus platform. Use these terms consistently in code, tests, and documentation.

## Core Concepts

### Project
The root container for a user's work. A **Project** has a lifecycle: `draft` -> `processing` -> `ready`. It links a **Source Asset** to a **Cinematic Style**.

### Source Asset
The raw material for a project (usually a video link or file).

### Cinematic Style
A set of aesthetic and motion rules (typography, pacing, color, animation plans) applied to a project to transform it into a premium artifact.

### Pipeline (Job)
The background process that transforms a **Source Asset** into **Cinematic Artifacts**.
- **Pipeline Step**: A discrete phase of the process (e.g., `video-analysis`, `scene-detection`).
- **Processing Job**: The stateful execution of the pipeline for a specific project.

### Cinematic Artifacts
The outputs of the **Pipeline**:
- **Transcript**: Segmented text with timing and speaker identification.
- **Scenes**: Detected visual boundaries.
- **Highlights**: Key moments (e.g., Hook, Proof, CTA).
- **B-Roll Suggestions**: AI-driven queries for supporting footage.
- **Animation Plan**: The deterministic mapping of motion rules to the transcript.

### Chamber
A high-level UI container that houses a specific domain focal point (e.g., the Editor Chamber, the Library Chamber).

### Seam
A location where behavior can be altered (e.g., swapping a Mock Pipeline for a Production API).

## Technical Glossary (Architecture)

- **Module**: Anything with an interface and implementation.
- **Interface**: Everything a caller must know to use a module.
- **Implementation**: The code inside a module.
- **Depth**: High leverage per unit of interface.
- **Locality**: Concentration of change and verification.
- **Adapter**: A concrete satisfying thing at a seam.
- **Leverage**: Capability gained from depth.
