# Living Anatomy 🧠🫀🫁🫘

An interactive 3D anatomy study aid for medical students, covering 10 body systems and about 160 structures, with a lesion simulator. It runs in the browser, with nothing to install.

**▶ Open it: https://shirazdasilva6-ui.github.io/plot3d-anatomy/**

Every organ is a solid, lit 3D surface with natural tissue colours. You can spin it, cut it open, x-ray it and tap any part to read about it. Each part's card has four sections:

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
| 🦴 **Muscles & bones** | 23: 14 major muscles (origin, insertion, action, nerve) and 9 bone groups | 🔬 **Sarcomere** (6 parts): ⚡ contract, with Ca²⁺ release, sliding filaments and a twitch-force graph |
| 🍽 **Digestive** | 10: oesophagus, stomach, duodenum, pancreas, liver, gallbladder, spleen, small & large intestine, appendix | 🍽 **Follow a meal** with a pH-along-the-gut graph |
| 👁 **Eye** | 11: cornea, sclera, iris, lens, ciliary body, choroid, retina, macula/fovea, optic disc & nerve, vitreous, extraocular muscles | 💡 **Focus light** onto the fovea, with a cone-sensitivity graph |
| 👂 **Ear** | 9: auricle, canal, eardrum, ossicles, Eustachian tube, cochlea, semicircular canals, vestibule, CN VIII | 🔊 **Play a sound** to the cochlea, with its pitch map |
| 🧪 **Endocrine** | 7: hypothalamus–pituitary, thyroid, parathyroids, thymus, adrenals, pancreatic islets, gonads | ⏱ **HPA axis** with the 24-hour cortisol rhythm |
| 🧬 **Reproductive** | 10: uterus, uterine tubes, ovaries, cervix & vagina, testes, epididymis, vas deferens, seminal vesicles, prostate, urethra & penis | 📅 **Menstrual cycle** with the LH surge |

## 🚫 Lesion simulator

Open any structure and press **"switch it off — what happens?"**. The part turns dark and dusky, and a panel lists the theoretical consequences of losing it. You can switch off several parts at once, across systems.

For key structures, the animations and graphs change too:

- **Neuron:** switch off the hillock, the nodes or the myelin, and the action potential never starts, or blocks partway along the axon.
- **Heart:** switch off the SA node and the P waves disappear. The AV node gives complete heart block. The His–Purkinje system gives a wide QRS.
- **Lungs:** a paralysed diaphragm shrinks the breath.
- **Nephron:** switch off the thick ascending limb and you get isosmotic urine, like a loop diuretic. The collecting duct gives dilute urine, like nephrogenic diabetes insipidus.
- **Other systems:** the eye blurs, the ear goes deaf, the sarcomere won't contract, the meal stops and the hormone curves go flat.

## Study tools

- **Tap or click** any structure to fly to it and open its card.
- **opacity slider**: fade the outer layer (cortex, heart walls, lung tissue) to see inside.
- **cut-away**: slice the model to see medial and internal structures.
- **🏷 labels**: name everything in 3D.
- **🎨 colour key**: swap natural tissue colours for study colours, so neighbouring structures stand out.
- **🎯 quiz me**: one structure glows; pick its name from four options and keep score.
- **Orientation**: each model sits on a grid labelled anterior, posterior, left and right, using the patient's left and right.

Link straight to a system with a URL hash, for example `#heart`, `#lungs`, `#kidney`, `#neuron` or `#nephron`.

## Run it locally

It's a small static site (`index.html` and `tissue.js`). three.js loads from a CDN, so you need an internet connection. Serve the folder with any static server, then open the address it prints:

```bash
npx serve .
```

## ⚠️ Disclaimer

This is a **learning aid**, not a reference. The models are **stylised and not to anatomical scale**, and the notes are simplified summaries of standard teaching. Always check against your textbooks, lecturers and current guidelines. Nothing here is medical advice or meant for clinical decisions.

## Contributing

Found an error or want to add a system (liver, GI tract, eye…)? Issues and pull requests are welcome, especially corrections to the clinical notes.

## Credits

Built with [three.js](https://threejs.org/) (MIT). Released under the [MIT License](LICENSE).
