# plot3d(anatomy) 🧠🫀🫁🫘

An interactive 3D anatomy study aid for medical students. It's a single web page, with nothing to install.

**▶ Open it: https://shirazdasilva6-ui.github.io/plot3d-anatomy/**

Every organ is drawn as a glowing point-cloud "graph". You can spin it, cut it open, x-ray it and tap any part to read about it. Each part's card has four sections:

- **Function**
- **Blood supply**
- **Clinical correlation**
- **Exam pearl** (a mnemonic or high-yield fact)

## Body systems

| System | Structures | Micro view / animation |
| --- | --- | --- |
| 🧠 **Brain** | 28: lobes, motor & sensory strips, Broca & Wernicke, basal ganglia, limbic structures, thalamus, hypothalamus, pituitary, ventricles, brainstem, cerebellum, spinal cord | 🔬 **Neuron**: dendrites to synapse, with an animated **action potential** and a live membrane-potential graph |
| 🫀 **Heart** | 19: chambers, septum, pericardium, all four valves, great vessels, coronary arteries, SA node, AV node, His–Purkinje system | ▶ **Heartbeat & ECG**: follow one beat through the conduction system while lead II draws P–QRS–T |
| 🫁 **Lungs** | 10: trachea, bronchial tree, all five lobes, pleura, diaphragm, pulmonary arteries & veins | 🌬 **Breathe**: one quiet breath with a lung-volume trace |
| 🫘 **Kidney** | 8: capsule, cortex, medullary pyramids, calyces & pelvis, ureter, renal artery & vein, adrenal gland | 🔬 **Nephron** (10 parts): 💧 follow the filtrate with a live tubular-fluid osmolality graph |

## Study tools

- **Tap or click** any structure to fly to it and open its card.
- **x-ray**: fade the outer layer (cortex, heart walls, lung tissue) to see inside.
- **cut-away**: slice the model to see medial and internal structures.
- **🏷 labels**: name everything in 3D.
- **🎯 quiz me**: one structure glows; pick its name from four options and keep score.
- **Orientation**: each model sits on a grid labelled anterior, posterior, left and right, using the patient's left and right.

Link straight to a system with a URL hash, for example `#heart`, `#lungs`, `#kidney`, `#neuron` or `#nephron`.

## Run it locally

It's one HTML file. three.js loads from a CDN, so you need an internet connection. Serve the folder with any static server, then open the address it prints:

```bash
npx serve .
```

## ⚠️ Disclaimer

This is a **learning aid**, not a reference. The models are **stylised and not to anatomical scale**, and the notes are simplified summaries of standard teaching. Always check against your textbooks, lecturers and current guidelines. Nothing here is medical advice or meant for clinical decisions.

## Contributing

Found an error or want to add a system (liver, GI tract, eye…)? Issues and pull requests are welcome, especially corrections to the clinical notes.

## Credits

Built with [three.js](https://threejs.org/) (MIT). Released under the [MIT License](LICENSE).
