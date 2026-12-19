# Living Anatomy 🧠🫀🫁🫘

An interactive 3D anatomy study aid for medical students, covering 14 body systems and about 280 structures, with a lesion simulator. It runs in the browser, with nothing to install.

**▶ Open it: https://shirazdasilva6-ui.github.io/plot3d-anatomy/**

Every organ is a solid, lit 3D surface with natural tissue colours. You can spin it, cut it open, x-ray it and tap any part to read about it. Each part's card has four sections:

- **Function**
- **Blood supply**
- **Clinical correlation**
- **Exam pearl** (a mnemonic or high-yield fact)

## Body systems

| System | Structures | Micro view / animation |
| --- | --- | --- |
| 🧠 **Brain** | 33: lobes, motor & sensory strips, Broca & Wernicke, basal ganglia, limbic structures, thalamus, hypothalamus, pituitary, ventricles, brainstem, cerebellum, spinal cord, dural folds and sinuses, circle of Willis, cranial nerves, fornix | 🔬 **Neuron**: dendrites to synapse, with an animated **action potential** and a live membrane-potential graph |
| 🫀 **Heart** | 22: chambers, septum, pericardium, all four valves, great vessels, coronary arteries, SA node, AV node, His–Purkinje system, papillary muscles & chordae, moderator band, cardiac veins | ▶ **Heartbeat & ECG**: follow one beat through the conduction system while lead II draws P–QRS–T |
| 🫁 **Lungs** | 13: larynx, trachea, bronchial tree, all five lobes, pleura, diaphragm, pulmonary arteries & veins, alveolar sacs, hilar lymph nodes | 🌬 **Breathe**: one quiet breath with a lung-volume trace |
| 🫘 **Kidney** | 9: capsule, cortex, renal columns, medullary pyramids, calyces & pelvis, ureter, renal artery & vein, adrenal gland | 🔬 **Nephron** (12 parts): 💧 follow the filtrate with a live tubular-fluid osmolality graph |
| 🦴 **Muscles & bones** | 44: 26 muscles (origin, insertion, action, nerve), tendons, and the skeleton down to each vertebra, disc, tooth, and hand and foot bone | 🔬 **Sarcomere** (6 parts): ⚡ contract, with Ca²⁺ release, sliding filaments and a twitch-force graph |
| ⚡ **Nerves** | 20: brain & cord, cauda equina, phrenic, vagus, sympathetic chain, intercostals, brachial plexus and its branches, lumbosacral plexus, femoral, obturator, sciatic, tibial, fibular, sural, pudendal | 🔨 **Knee jerk**: the reflex arc to L3–L4 and back, with a quadriceps EMG |
| 🩸 **Vessels** | 23: heart, aorta, pulmonary arteries, carotids, arm, abdominal and leg arteries, jugulars, venae cavae, portal vein, deep and superficial veins, thoracic duct & nodes | 🩸 **Follow the blood** from heart to foot and back, with pressure along the circulation |
| 🖐 **Skin** | 15: epidermal layers & melanocytes, dermis, fat, hair follicles, sebaceous & sweat glands, arrector pili, Meissner & Pacinian corpuscles, free nerve endings, dermal vessels | 🌡 **Heat, then cold**: vasodilation, sweating and goosebumps with a skin blood-flow graph |
| 💧 **Bladder** | 15: detrusor, urothelium, trigone, ureteric openings, both sphincters, urethra, prostate, pelvic floor, vessels & nerves | 💧 **Fill & empty** with a bladder-pressure graph |
| 🍽 **Digestive** | 14: tongue, salivary glands, oesophagus, stomach, duodenum, pancreas, liver, gallbladder, spleen, small & large intestine, appendix, bile ducts, anal canal | 🍽 **Follow a meal** with a pH-along-the-gut graph |
| 👁 **Eye** | 14: cornea, sclera, iris, lens, ciliary body, choroid, retina, macula/fovea, optic disc & nerve, vitreous, extraocular muscles, retinal vessels, Schlemm's canal, lacrimal apparatus | 💡 **Focus light** onto the fovea, with a cone-sensitivity graph |
| 👂 **Ear** | 12: auricle, canal, eardrum, ossicles, Eustachian tube, cochlea, semicircular canals, vestibule, CN VIII, organ of Corti, middle-ear muscles, facial nerve | 🔊 **Play a sound** to the cochlea, with its pitch map |
| 🧪 **Endocrine** | 9: hypothalamus–pituitary, thyroid, parathyroids, thymus, adrenals, pancreatic islets, gonads, pineal gland, kidneys (renin, EPO, vitamin D) | ⏱ **HPA axis** with the 24-hour cortisol rhythm |
| 🧬 **Reproductive** | 14: uterus, endometrium, fimbriae, ovarian follicles, uterine tubes, ovaries, cervix & vagina, testes, epididymis, vas deferens, seminal vesicles, prostate, urethra & penis, spermatic cord | 📅 **Menstrual cycle** with the LH surge |

## 🚫 Lesion simulator

Open any structure and press **"switch it off — what happens?"**. The part turns dark and dusky, and a panel lists the theoretical consequences of losing it. You can switch off several parts at once, across systems.

For key structures, the animations and graphs change too:

- **Neuron:** switch off the hillock, the nodes or the myelin, and the action potential never starts, or blocks partway along the axon.
- **Heart:** switch off the SA node and the P waves disappear. The AV node gives complete heart block. The His–Purkinje system gives a wide QRS.
- **Lungs:** a paralysed diaphragm shrinks the breath.
- **Nephron:** switch off the thick ascending limb and you get isosmotic urine, like a loop diuretic. The collecting duct gives dilute urine, like nephrogenic diabetes insipidus.
- **Bladder, nerves, vessels, skin:** no voiding without the detrusor or pelvic nerves, no knee jerk without the femoral nerve, no flow without the heart, no sweating without the glands.
- **Other systems:** the eye blurs, the ear goes deaf, the sarcomere won't contract, the meal stops and the hormone curves go flat.

## 🩺 Treat Shiraz: patient cases
A second page, `patient.html`, puts a 3D patient on a hospital bed with a live monitor. Students examine, test, diagnose and treat, and the organs, skin, breathing, pulse and ECG respond.

- **Nine emergencies:** heart attack, acute liver failure, bleeding ulcer, stroke, sepsis, severe asthma, diabetic ketoacidosis, anaphylaxis, and kidney injury with high potassium.
- **An illustration after every step** shows what it found or changed inside the body, including choices that don't help or make things worse.
- **The clock moves only when you act.** Delays, wrong treatments and steps taken in the wrong order have consequences.
- **At the end:** a score, the key lessons, and the whole case as one picture to save.

The cases and their rules are plain data in `cases.js`. The response model is simplified for teaching.

## Study tools

- **Tap or click** any structure to fly to it and open its card.
- **opacity slider**: fade the outer layer (cortex, heart walls, lung tissue) to see inside.
- **cut-away**: slice the model to see medial and internal structures.
- **🏷 labels**: name everything in 3D.
- **🎨 colour key**: swap natural tissue colours for study colours, so neighbouring structures stand out.
- **🎯 quiz me**: one structure glows; pick its name from four options and keep score.
- **Orientation**: each model is labelled anterior, posterior, left and right, using the patient's left and right.

Link straight to a system with a URL hash, for example `#heart`, `#lungs`, `#kidney`, `#nerves`, `#vessels`, `#skin`, `#bladder`, `#neuron` or `#nephron`.

## Run it locally

It's a small static site (`index.html`, `tissue.js`, `systems2.js` and `detail.js`, plus `patient.html`, `cases.js` and `art.js` for the patient cases). three.js loads from a CDN, so you need an internet connection. Serve the folder with any static server, then open the address it prints:

```bash
npx serve .
```

## ⚠️ Disclaimer

This is a **learning aid**, not a reference. The models are **stylised and not to anatomical scale**, and the notes are simplified summaries of standard teaching. Always check against your textbooks, lecturers and current guidelines. Nothing here is medical advice or meant for clinical decisions.

## Contributing

Found an error or want to add a system (liver, GI tract, eye…)? Issues and pull requests are welcome, especially corrections to the clinical notes.

## Credits

Built with [three.js](https://threejs.org/) (MIT). Released under the [MIT License](LICENSE).
