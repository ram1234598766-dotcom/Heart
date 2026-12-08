# Cardio Atlas — Interactive Heart Explorer

A small, single-page educational anatomy experience featuring a procedural 3D heart model.

## Explore

- Four chambers: right atrium, right ventricle, left atrium and left ventricle.
- Four valves, with leaflet, papillary-muscle and chordae-tendineae details.
- Great vessels: aorta, pulmonary trunk and branches, venae cavae and pulmonary veins.
- Anterior coronary artery and cardiac-vein pathways.
- A simplified SA-node → AV-node → His–Purkinje conduction pathway.
- Animated six-stage blood-flow circuit, tracked model labels, selectable anatomy cards, and a cutaway view.

## Performance approach

- One static HTML page; no framework, build step, model download, database or user account.
- Three.js is dynamically imported from jsDelivr when the page starts.
- Procedural geometry avoids large GLB/texture assets.
- No environment maps or real-time shadows; device-pixel ratio is capped.
- Eco mode lowers render resolution and frame cadence for low-power devices.
- The rendering loop pauses when the tab is hidden, and reduced-motion preferences are respected.
- A lightweight SVG illustration remains as a fallback if WebGL or the CDN is unavailable.

## Run locally

Open `index.html` through a local static web server (for example, `python -m http.server`) and visit the local address in a WebGL-capable browser. Internet access is required to load Three.js from the CDN.

## Educational sources

The model is a simplified learning illustration and is not intended for diagnosis or treatment. Content was checked against:

- [Cleveland Clinic — Heart chambers](https://my.clevelandclinic.org/health/body/23074-heart-chambers)
- [Cleveland Clinic — Heart anatomy](https://my.clevelandclinic.org/health/body/21704-heart)
- [Cleveland Clinic — Great vessels](https://my.clevelandclinic.org/health/diseases/17057-your-heart--blood-vessels)
- [NHLBI — How blood flows through the heart](https://www.nhlbi.nih.gov/health/heart/blood-flow)
- [SEER — Structure of the heart](https://training.seer.cancer.gov/anatomy/cardiovascular/heart/structure.html)

## Repository

Source: https://github.com/ram1234598766-dotcom/Heart
