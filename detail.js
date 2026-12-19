// Extra detail for the original systems: finer shapes for existing structures (REBUILD)
// and new tappable structures with their own cards (INFO3 + extra).
import * as THREE from "three";
import { rnd, clamp01, lerp, gridMesh, ellipsoidSurface, ellipsoidVolume, tube, beads, crv, line, tree, merge, both, tint, surfaceNet } from "./tissue.js";
import { spineZ, VERT_Y, ribPath } from "./systems2.js";

const V3 = THREE.Vector3, TAU = Math.PI * 2;
const card = (name, latin, group, color, func, blood, clin, pearl, lesion) => ({ name, latin, group, color, func, blood, clin, pearl, lesion });
const pipe = (pts, r0, r1 = r0, n = 300) => tube(n, crv(pts), (t) => lerp(r0, r1, t));
const ball = (c, r, n = 260) => ellipsoidVolume(n, c, Array.isArray(r) ? r : [r, r, r]);
// Muscle belly along a path: slim at the tendons, full in the middle (peak shifts with k)
const belly = (pts, r, { min = 0.006, k = 1, n = 420 } = {}) => tube(n, crv(pts), (t) => min + r * Math.sin(Math.PI * t ** k) ** 0.85);
// Long bone: slim shaft, flared ends
const shaft = (pts, mid, end, n = 420) => tube(n, crv(pts), (t) => mid + (end - mid) * Math.abs(2 * t - 1) ** 5);
const FINGER = (f) => [[0.472, -0.19, 0.016 + f * 0.0215], [0.46, -0.272 - 0.012 * [0, 1, 1.4, 0.8][f] + (f === 0 ? 0.014 : 0), 0.02 + f * 0.0215]];

/* ================================================================
   New structures: study cards
   ================================================================ */

export const GROUPS3 = { brain: { cover: "COVERINGS, VESSELS & NERVES" } };

export const INFO3 = {
  /* Brain */
  falx: card("Dura: falx & tentorium", "Falx cerebri · Tentorium cerebelli", "cover", "#b0bec5",
    ["Falx: stiff dural fold between the two hemispheres", "Tentorium: roof over the cerebellum, with a notch for the midbrain"],
    "Middle meningeal artery (main dural supply).",
    ["Subfalcine herniation can trap the anterior cerebral artery", "Uncal herniation through the tentorial notch: blown pupil (CN III), then opposite-side weakness"],
    "Extradural = lens-shaped, arterial (middle meningeal). Subdural = crescent, bridging veins.",
    "The hemispheres would lose their partitions and shift more with sudden movement."),
  dsinus: card("Dural venous sinuses", "Sinus durae matris", "cover", "#5c9dff",
    ["Carry venous blood from the brain to the internal jugular veins", "Superior sagittal → confluence → transverse → sigmoid"],
    "Drains the cerebral veins and reabsorbs CSF through the arachnoid granulations.",
    ["Venous sinus thrombosis: headache, seizures, papilloedema; risk in pregnancy or on the pill", "Cavernous sinus thrombosis can follow infection of the face"],
    "The cavernous sinus holds CN III, IV, V1, V2, VI and the internal carotid.",
    "Venous blood and CSF back up → raised intracranial pressure and venous infarcts."),
  willis: card("Circle of Willis", "Circulus arteriosus cerebri", "cover", "#ff5252",
    ["Ring that joins the carotid and vertebrobasilar systems", "ACA: medial surface (leg) · MCA: lateral surface (face, arm, speech) · PCA: occipital lobe"],
    "Two internal carotids and the basilar artery.",
    ["Berry aneurysm, most often anterior communicating: rupture → thunderclap headache (subarachnoid haemorrhage)", "Posterior communicating aneurysm → painful CN III palsy with a dilated pupil"],
    "Time is brain: thrombolysis for ischaemic stroke is usually given within 4.5 hours.",
    "Without its backup links, a blocked carotid or basilar artery is much more likely to cause a stroke."),
  fornix: card("Fornix & mammillary bodies", "Fornix · Corpora mamillaria", "deep", "#b388ff",
    ["Main output tract of the hippocampus, arching to the mammillary bodies", "Part of the Papez circuit for memory"],
    "Anterior communicating and posterior cerebral branches.",
    ["Wernicke–Korsakoff: thiamine lack damages the mammillary bodies → confusion, eye signs, ataxia, then confabulation", "Give thiamine BEFORE glucose in malnourished or alcohol-dependent patients"],
    "Papez: hippocampus → fornix → mammillary body → anterior thalamus → cingulate → back.",
    "New memories can't be laid down (anterograde amnesia)."),
  cranialn: card("Cranial nerves III–XII", "Nn. craniales", "cover", "#ffee58",
    ["III, IV from the midbrain · V–VIII from the pons and its lower border · IX–XII from the medulla", "IV is the only one to leave from the BACK of the brainstem"],
    "Small branches of the basilar, vertebral and internal carotid arteries.",
    ["VI palsy: can be a false localising sign of raised intracranial pressure", "VII: forehead spared = central (UMN) lesion; whole half-face = Bell's palsy (LMN)"],
    "Sensory, motor or both: 'Some Say Marry Money But My Brother Says Big Brains Matter More'.",
    "Depends on the nerve: double vision, facial numbness or droop, deafness, trouble swallowing or a deviated tongue."),

  /* Heart */
  papillary: card("Papillary muscles & chordae", "Mm. papillares · Chordae tendineae", "chambers", "#ff8a80",
    ["Contract just before the ventricle does, holding the AV valve leaflets shut", "Anchor the mitral and tricuspid leaflets like parachute strings"],
    "Posteromedial: usually the PDA alone. Anterolateral: LAD and circumflex.",
    ["Rupture 2–7 days after an inferior MI → sudden severe mitral regurgitation and pulmonary oedema"],
    "The posteromedial muscle ruptures more often, because it has a single blood supply.",
    "The leaflets flip back into the atrium → acute regurgitation and flash pulmonary oedema."),
  moderator: card("Moderator band", "Trabecula septomarginalis", "chambers", "#ffab91",
    ["Muscle bridge from the septum to the anterior papillary muscle of the right ventricle", "Carries part of the right bundle branch"],
    "Septal branch of the LAD.",
    ["Landmark for identifying the right ventricle on echocardiography"],
    "It lets the anterior papillary muscle contract early, before the ventricle's free wall.",
    "Right ventricular activation is delayed, much like right bundle branch block."),
  cveins: card("Coronary sinus & cardiac veins", "Sinus coronarius", "coronary", "#5c7cfa",
    ["Great cardiac vein (beside the LAD) and middle cardiac vein (beside the PDA) drain to the coronary sinus", "The sinus empties into the right atrium"],
    "Drains most of the heart muscle.",
    ["Cardiac resynchronisation: the left ventricular pacing lead goes through the coronary sinus", "Dilated in right heart strain or a persistent left SVC"],
    "The heart extracts ~70–80% of the oxygen it gets, so coronary sinus blood is among the darkest in the body.",
    "Back-pressure and swelling of the heart muscle, partly relieved by small veins draining straight into the chambers."),

  /* Lungs */
  larynx: card("Larynx & epiglottis", "Larynx", "airway", "#ffe0b2",
    ["Thyroid and cricoid cartilages guard the airway; the vocal cords make sound", "The epiglottis folds over the inlet during swallowing"],
    "Superior and inferior laryngeal arteries.",
    ["Emergency front-of-neck airway goes through the cricothyroid membrane", "Epiglottitis: drooling, stridor, tripod position; don't examine the throat, secure the airway"],
    "The cricoid is the only complete ring of cartilage in the airway.",
    "Voice is lost and food or fluid enters the airway (aspiration); swelling can close it completely."),
  alveoli: card("Alveolar sacs", "Sacculi alveolares", "airway", "#ff8a80",
    ["~300–500 million sacs, with ~70 m² for gas exchange", "Type I cells: thin, for diffusion · Type II cells: make surfactant and repair the lining"],
    "Pulmonary capillaries wrap each alveolus; the barrier is ~0.5 µm thick.",
    ["Neonatal respiratory distress: too little surfactant before ~35 weeks", "Emphysema: walls destroyed → large floppy spaces and air trapping", "Pneumonia fills them with exudate"],
    "Surfactant lowers surface tension, so small alveoli don't collapse into big ones (law of Laplace).",
    "No gas exchange → severe hypoxaemia that barely improves with extra oxygen (shunt), as in ARDS."),
  hilarn: card("Hilar & tracheobronchial lymph nodes", "Nodi lymphoidei bronchopulmonales", "vessels", "#aed581",
    ["Filter lymph from the lungs; often black with carbon in city dwellers and smokers"],
    "Bronchial arteries.",
    ["Bilateral hilar enlargement in a young adult: think sarcoidosis", "One-sided: lung cancer, TB or lymphoma"],
    "Sarcoidosis: bilateral hilar nodes + erythema nodosum + raised ACE and calcium.",
    "Lymph backs up → thickened septa (Kerley B lines) and effusion."),

  /* Kidney & nephron */
  rcolumns: card("Renal columns", "Columnae renales (Bertin)", "outer", "#d9826f",
    ["Cortex that dips between the pyramids", "Carry the interlobar arteries and veins"],
    "Interlobar arteries.",
    ["A large column can look like a mass on ultrasound (pseudotumour)"],
    "Renal artery order: segmental → interlobar → arcuate → interlobular → afferent arteriole.",
    "Loss of cortical nephrons in that lobe → a wedge-shaped scar."),
  podocytes: card("Podocytes", "Podocyti", "", "#b39ddb",
    ["Wrap the glomerular capillaries with interlocking foot processes", "Nephrin bridges the slits between them: the last barrier to protein"],
    "—",
    ["Minimal change disease: foot processes flatten → nephrotic syndrome in children; responds to steroids", "Focal segmental glomerulosclerosis: podocyte loss and scarring"],
    "Filtration barrier: fenestrated endothelium, basement membrane (negatively charged), podocyte slits.",
    "Albumin pours into the urine → nephrotic syndrome: oedema, low albumin, high lipids."),
  maculad: card("Macula densa", "Macula densa", "", "#ffd54f",
    ["Packed cells where the thick limb touches its own glomerulus", "Sense NaCl: high → constrict the afferent arteriole; low → release renin"],
    "—",
    ["SGLT2 inhibitors deliver more NaCl here → lower intraglomerular pressure, protecting the kidney"],
    "Tubuloglomerular feedback keeps GFR steady when blood pressure varies.",
    "GFR swings with blood pressure, and renin release loses one of its triggers."),

  /* Bones and joints */
  mandible: card("Mandible", "Mandibula", "axial", "#f1e6cf",
    ["The only freely movable bone of the skull", "Hinges and slides at the temporomandibular joint"],
    "Inferior alveolar artery (maxillary).",
    ["Often fractures in TWO places, because it acts as a ring", "Inferior alveolar nerve block numbs the lower teeth and lip"],
    "Mandibular nerve (V3) is the motor nerve of chewing.",
    "Can't chew or speak clearly; a broken jaw can let the tongue block the airway."),
  teeth: card("Teeth", "Dentes", "axial", "#ffffff",
    ["32 permanent teeth: 2 incisors, 1 canine, 2 premolars, 3 molars per quadrant", "Enamel is the hardest tissue in the body and can't regrow"],
    "Superior and inferior alveolar arteries.",
    ["Dental infection can spread to the floor of the mouth (Ludwig angina)", "Poor dentition is a source of infective endocarditis"],
    "Upper teeth: V2. Lower teeth: V3.",
    "Chewing fails and nutrition suffers."),
  discs: card("Intervertebral discs", "Disci intervertebrales", "axial", "#9fd8d0",
    ["Tough ring (annulus fibrosus) around a gel core (nucleus pulposus)", "Shock absorbers: about a quarter of the spine's length"],
    "Largely avascular in adults: fed by diffusion from the end plates.",
    ["Herniation is usually posterolateral, at L4–L5 or L5–S1", "Red flags: saddle numbness, retention, bilateral leg signs → cauda equina"],
    "L4–L5 disc usually hits the L5 root; L5–S1 hits S1 (the root that is passing, not leaving).",
    "Bone grinds on bone, and roots get pinched → back pain and sciatica."),
  sternum: card("Sternum", "Sternum", "axial", "#f0e4ca",
    ["Manubrium, body and xiphoid process", "The second rib joins at the sternal angle (T4–T5)"],
    "Internal thoracic artery.",
    ["Site for chest compressions (lower half)", "Fracture suggests a heavy impact: check for cardiac contusion"],
    "Sternal angle = second rib, aortic arch start and end, and the tracheal bifurcation.",
    "The rib cage loses its front anchor → flail, ineffective breathing."),
  costal: card("Costal cartilages", "Cartilagines costales", "axial", "#a9d5e5",
    ["Hyaline cartilage joining ribs to sternum; gives the chest wall its spring", "Ribs 1–7 true, 8–10 false, 11–12 floating"],
    "Internal thoracic and intercostal arteries.",
    ["Costochondritis: chest pain reproduced by pressing, but exclude cardiac causes first"],
    "Calcifies with age, so older chests are stiffer.",
    "The chest can't spring back → stiff, shallow breathing."),
  hand: card("Carpals, metacarpals & phalanges", "Ossa manus", "append", "#efe6d0",
    ["27 bones: 8 carpals, 5 metacarpals, 14 phalanges", "The thumb's saddle joint allows opposition"],
    "Radial and ulnar arteries through the palmar and dorsal arches.",
    ["Scaphoid fracture: snuffbox tenderness, risk of avascular necrosis; X-ray may be normal at first", "Boxer's fracture: neck of the 5th metacarpal"],
    "Carpals: 'So Long To Pinky, Here Comes The Thumb' (Scaphoid, Lunate, Triquetrum, Pisiform, Hamate, Capitate, Trapezoid, Trapezium).",
    "Grip and fine movement are lost."),
  patella: card("Patella", "Patella", "append", "#f3e8d2",
    ["Largest sesamoid bone, inside the quadriceps tendon", "Increases the leverage of knee extension"],
    "Genicular arteries.",
    ["Dislocates laterally, typically in teenagers", "Transverse fracture: can't straight-leg raise"],
    "Housemaid's knee = prepatellar bursitis.",
    "Knee extension becomes much weaker."),
  foot: card("Tarsals, metatarsals & phalanges", "Ossa pedis", "append", "#efe6d0",
    ["26 bones: 7 tarsals, 5 metatarsals, 14 phalanges", "Arches act as springs for walking"],
    "Dorsalis pedis and posterior tibial branches.",
    ["Ottawa rules decide who needs an X-ray", "Calcaneus fracture after a fall from height: check the spine too", "Charcot foot in diabetic neuropathy"],
    "The talus has no muscle attachments and a fragile blood supply → avascular necrosis.",
    "Weight can't be borne; the arches collapse."),

  /* Muscles */
  masseter: card("Masseter", "M. masseter", "mneck", "#ef5350",
    ["Origin: zygomatic arch · Insertion: angle and ramus of the mandible", "Action: closes the jaw · Nerve: V3"],
    "Masseteric artery (maxillary).",
    ["Trismus (lockjaw): tetanus or a dental or peritonsillar abscess", "Masseter spasm can herald malignant hyperthermia"],
    "The parotid duct crosses it, then pierces buccinator.",
    "Weak bite; the jaw deviates TOWARD the weak side on opening (pterygoid weakness in V3 lesions)."),
  temporalis: card("Temporalis", "M. temporalis", "mneck", "#e57373",
    ["Origin: temporal fossa · Insertion: coronoid process", "Action: closes and retracts the jaw · Nerve: V3"],
    "Deep temporal arteries.",
    ["Giant cell arteritis: temporal headache, jaw claudication, scalp tenderness → steroids at once to save sight"],
    "Clench your teeth and feel it bulge at the temple.",
    "Weak bite and a hollow temple."),
  serratus: card("Serratus anterior", "M. serratus anterior", "mtrunk", "#ff8a65",
    ["Origin: ribs 1–8 · Insertion: medial border of the scapula", "Action: protracts and upwardly rotates the scapula (raising the arm above 90°)", "Nerve: long thoracic nerve (C5–C7)"],
    "Lateral thoracic and thoracodorsal arteries.",
    ["Winged scapula after axillary node surgery or a chest drain"],
    "'C5, 6, 7 raise your arms to heaven.'",
    "The scapula wings out and the arm can't be raised above the head."),
  erector: card("Erector spinae", "M. erector spinae", "mtrunk", "#d84315",
    ["Iliocostalis, longissimus, spinalis (lateral → medial)", "Action: extends the spine and keeps you upright · Nerve: dorsal rami"],
    "Segmental intercostal and lumbar arteries.",
    ["Muscle strain: the commonest cause of simple low back pain", "Erector spinae plane block for rib fracture pain"],
    "'I Like Spine': Iliocostalis, Longissimus, Spinalis.",
    "The trunk flops forward; standing upright becomes exhausting."),
  brachialis: card("Brachialis", "M. brachialis", "mupper", "#ff7043",
    ["Origin: distal anterior humerus · Insertion: ulnar tuberosity", "Action: the main elbow flexor in every forearm position", "Nerve: musculocutaneous (small part radial)"],
    "Brachial artery.",
    ["Myositis ossificans after elbow trauma"],
    "The 'workhorse' of elbow flexion; biceps adds supination.",
    "Elbow flexion is clearly weaker."),
  brachiorad: card("Brachioradialis", "M. brachioradialis", "mupper", "#ff9e80",
    ["Origin: lateral supracondylar ridge · Insertion: radial styloid", "Action: flexes the elbow in mid-pronation ('beer-drinker's muscle')", "Nerve: radial (C5–C6)"],
    "Radial recurrent artery.",
    ["Its reflex tests C5–C6"],
    "A flexor supplied by the extensor nerve.",
    "Slightly weaker elbow flexion with the thumb up."),
  fflex: card("Forearm flexors", "Mm. flexores antebrachii", "mupper", "#f06292",
    ["Common origin: medial epicondyle", "Action: flex wrist and fingers; pronate", "Nerve: median, except FCU and the medial half of FDP (ulnar)"],
    "Ulnar and anterior interosseous arteries.",
    ["Golfer's elbow: medial epicondylitis", "Compartment syndrome: pain on passive finger extension"],
    "FDS flexes the PIP joint; FDP flexes the DIP joint.",
    "Weak grip."),
  fext: card("Forearm extensors", "Mm. extensores antebrachii", "mupper", "#ba68c8",
    ["Common origin: lateral epicondyle", "Action: extend wrist and fingers; supinate", "Nerve: radial and posterior interosseous"],
    "Posterior interosseous and radial arteries.",
    ["Tennis elbow: lateral epicondylitis", "De Quervain tenosynovitis: Finkelstein test"],
    "Snuffbox borders: EPL, and APL with EPB; the scaphoid is the floor.",
    "Wrist drop, and grip weakens too because the wrist can't be held back."),
  glutmed: card("Gluteus medius & minimus", "M. gluteus medius", "mlower", "#ffa726",
    ["Origin: outer ilium · Insertion: greater trochanter", "Action: abduct the hip; hold the pelvis level when you stand on one leg", "Nerve: superior gluteal (L4–S1)"],
    "Superior gluteal artery.",
    ["Trendelenburg sign: the pelvis drops on the OPPOSITE side to the weak muscle"],
    "Sound side sags.",
    "A waddling (Trendelenburg) gait."),
  adductors: card("Hip adductors & gracilis", "Mm. adductores", "mlower", "#ab47bc",
    ["Origin: pubis and ischium · Insertion: linea aspera, adductor tubercle", "Action: adduct the thigh · Nerve: obturator (L2–L4)"],
    "Obturator and profunda femoris arteries.",
    ["Groin strain in footballers"],
    "The hamstring part of adductor magnus is supplied by the sciatic (tibial) nerve.",
    "The leg swings outward when walking."),
  sartorius: card("Sartorius", "M. sartorius", "mlower", "#ec407a",
    ["Longest muscle in the body: ASIS to the medial tibia (pes anserinus)", "Action: flexes, abducts and laterally rotates the hip; flexes the knee", "Nerve: femoral"],
    "Femoral artery.",
    ["ASIS avulsion in young sprinters", "Pes anserine bursitis: pain below the inner knee"],
    "Pes anserinus = 'Say Grace before Tea': Sartorius, Gracilis, semiTendinosus.",
    "Crossing the legs like a tailor gets harder."),
  soleus: card("Soleus", "M. soleus", "mlower", "#8e24aa",
    ["Origin: soleal line, fibula · Insertion: calcaneus through the Achilles tendon", "Action: plantarflexes; steadies you while standing", "Nerve: tibial (S1–S2)"],
    "Posterior tibial and fibular arteries.",
    ["Its venous sinuses are a common starting place for DVT"],
    "The 'peripheral heart': it pumps venous blood upward.",
    "Standing balance suffers and leg veins pool."),
  tendons: card("Major tendons & ligaments", "Tendines et ligamenta", "mlower", "#eceff1",
    ["Achilles, quadriceps and patellar tendons, iliotibial band, inguinal ligament, biceps tendon", "Collagen bundles that pass muscle force to bone"],
    "Poor supply, so they heal slowly.",
    ["Achilles rupture: sudden 'kick' feeling, positive Simmonds (Thompson) test; risk with fluoroquinolones", "Patellar tendon reflex tests L3–L4; Achilles reflex tests S1"],
    "Tendon joins muscle to bone; ligament joins bone to bone.",
    "The muscle pulls on nothing: the joint can't move even though the nerve works."),

  /* Digestive */
  tongue: card("Tongue", "Lingua", "upper", "#f48fb1",
    ["Moves food, shapes speech, tastes", "Motor: CN XII (all but palatoglossus, CN X)"],
    "Lingual artery (external carotid).",
    ["CN XII lesion: the tongue deviates TOWARD the weak side", "Smooth red tongue: iron, B12 or folate deficiency"],
    "Taste: front ⅔ CN VII, back ⅓ CN IX. Touch: front ⅔ V3, back ⅓ CN IX.",
    "Speech is slurred, and swallowing and taste suffer."),
  salivary: card("Salivary glands", "Gll. salivariae", "acc", "#ffcc80",
    ["Parotid (serous), submandibular (mixed), sublingual (mostly mucous)", "Saliva: amylase, bicarbonate, IgA; 0.5–1.5 L a day"],
    "External carotid branches (facial, lingual, superficial temporal).",
    ["Stones: most often submandibular, with pain at mealtimes", "Parotid tumours: mostly benign; facial weakness suggests cancer", "Sjögren: dry eyes and mouth"],
    "The facial nerve runs THROUGH the parotid but doesn't supply it (CN IX does).",
    "Dry mouth, tooth decay and difficulty swallowing dry food."),
  bileducts: card("Bile & pancreatic ducts", "Ductus choledochus · Ductus pancreaticus", "acc", "#9ccc65",
    ["Hepatic ducts + cystic duct → common bile duct → ampulla of Vater", "Sphincter of Oddi relaxes with CCK"],
    "Cystic and gastroduodenal arteries.",
    ["Common bile duct stone: obstructive jaundice, pale stools, dark urine", "Ascending cholangitis: Charcot triad of fever, jaundice, RUQ pain", "Painless jaundice + palpable gallbladder: pancreatic head cancer (Courvoisier)"],
    "Calot's triangle: cystic duct, common hepatic duct, liver edge (contains the cystic artery).",
    "Bile can't reach the gut → jaundice, itching, and poor absorption of fat and vitamins A, D, E, K."),
  analc: card("Anal canal & sphincters", "Canalis analis", "lower", "#ce93d8",
    ["Internal sphincter: smooth, involuntary · External: skeletal, voluntary (pudendal, S2–S4)", "The dentate line divides gut-type from skin-type lining"],
    "Superior rectal artery above the dentate line; inferior rectal below it.",
    ["Internal haemorrhoids: painless bleeding. External: painful", "Anal fissure: severe pain on passing stool, usually posterior midline"],
    "Above the dentate line: visceral nerves, portal drainage. Below: somatic nerves, systemic drainage.",
    "Faecal incontinence."),

  /* Eye and ear */
  retvess: card("Central retinal artery & vein", "A. et v. centralis retinae", "inner", "#ff5252",
    ["Supply the inner retina; the outer retina is fed by the choroid", "Four main arcades curve around the fovea, leaving it free of vessels"],
    "Ophthalmic artery (from the internal carotid).",
    ["Artery occlusion: sudden painless loss, pale retina, cherry-red spot", "Vein occlusion: 'blood and thunder' haemorrhages", "Diabetic retinopathy: microaneurysms, then new vessels"],
    "The only place where you can look straight at blood vessels: use the ophthalmoscope.",
    "Sudden, painless, near-total loss of vision in that eye."),
  schlemm: card("Trabecular meshwork & Schlemm's canal", "Sinus venosus sclerae", "optics", "#4dd0e1",
    ["Drains aqueous humour from the anterior chamber angle", "Normal eye pressure: 10–21 mmHg"],
    "Drains to the episcleral veins.",
    ["Open-angle glaucoma: slow, painless loss of side vision, cupped disc", "Acute angle closure: painful red eye, mid-dilated pupil, haloes → emergency"],
    "Never dilate an eye with a suspected narrow angle.",
    "Pressure climbs → optic nerve damage (glaucoma)."),
  lacrimal: card("Lacrimal gland & drainage", "Apparatus lacrimalis", "muscles", "#80deea",
    ["Gland (upper outer orbit) makes tears; they drain through the puncta, sac and duct to the nose", "Parasympathetic: CN VII"],
    "Lacrimal artery (ophthalmic).",
    ["Blocked duct: sticky watering eye in babies, usually clears by 1 year", "Dry eye in Sjögren syndrome"],
    "The nasolacrimal duct opens into the INFERIOR meatus: that's why your nose runs when you cry.",
    "A dry, gritty eye at risk of corneal ulcers."),
  corti: card("Organ of Corti", "Organum spirale", "inner", "#f06292",
    ["Hair cells on the basilar membrane turn vibration into nerve signals", "Inner hair cells hear; outer hair cells amplify"],
    "Labyrinthine artery (usually from AICA): an end artery.",
    ["Noise and gentamicin kill outer hair cells first", "Presbycusis starts with high tones"],
    "Base = high pitch; apex = low pitch. Hair cells don't regrow in humans.",
    "Permanent sensorineural deafness."),
  memuscles: card("Tensor tympani & stapedius", "M. tensor tympani · M. stapedius", "middle", "#ef5350",
    ["Stiffen the ossicle chain to damp loud sounds (acoustic reflex)", "Tensor tympani: V3 · Stapedius: CN VII"],
    "Middle meningeal and stylomastoid branches.",
    ["Hyperacusis in Bell's palsy, because stapedius is paralysed"],
    "Stapedius is the smallest skeletal muscle in the body.",
    "Everyday sounds feel uncomfortably loud."),
  facialn: card("Facial nerve in the temporal bone", "N. facialis (CN VII)", "nerve", "#ffee58",
    ["Enters with CN VIII, bends at the geniculate ganglion, passes the middle ear, leaves at the stylomastoid foramen", "Motor to the face, taste to the front ⅔ of the tongue (chorda tympani)"],
    "Stylomastoid and labyrinthine arteries.",
    ["Bell's palsy: whole half of the face including the forehead → early steroids and eye protection", "Ramsay Hunt: facial palsy + ear vesicles (VZV)"],
    "Branches: 'To Zanzibar By Motor Car' (Temporal, Zygomatic, Buccal, Mandibular, Cervical).",
    "That half of the face droops, the eye won't close and taste is lost at the front of the tongue."),

  /* Endocrine and reproductive */
  pineal2: card("Pineal gland (melatonin)", "Glandula pinealis", "central", "#b39ddb",
    ["Releases melatonin in darkness, driven by the suprachiasmatic nucleus", "Sets sleep timing"],
    "Posterior choroidal arteries.",
    ["Pineal tumour: can't look up (Parinaud syndrome) and hydrocephalus"],
    "Often calcified in adults: a midline landmark on CT.",
    "Sleep timing drifts."),
  kidneyendo: card("Kidneys as endocrine organs", "Ren", "abdo", "#ff8a80",
    ["Renin: starts the angiotensin–aldosterone system", "Erythropoietin: red cell production · Activate vitamin D (1α-hydroxylase)"],
    "Renal arteries.",
    ["Chronic kidney disease: anaemia, low calcium, secondary hyperparathyroidism", "Renal cell carcinoma can make extra EPO → polycythaemia"],
    "ACE inhibitors and ARBs act on this axis.",
    "Anaemia, bone disease (no active vitamin D) and loss of blood-pressure control."),
  endometrium: card("Endometrium", "Endometrium", "female", "#ff5c8a",
    ["Functional layer is shed each month; the basal layer rebuilds it", "Oestrogen grows it; progesterone makes it secretory"],
    "Spiral arteries (from the uterine artery).",
    ["Postmenopausal bleeding = endometrial cancer until proven otherwise", "Endometriosis: the same tissue outside the uterus → cyclical pain, subfertility"],
    "Unopposed oestrogen (obesity, PCOS) raises the risk of endometrial cancer.",
    "No periods and no implantation (as in Asherman syndrome)."),
  fimbriae: card("Fimbriae", "Fimbriae tubae uterinae", "female", "#ffab91",
    ["Finger-like folds that sweep the egg into the uterine tube", "Cilia beat toward the uterus"],
    "Uterine and ovarian arteries.",
    ["Pelvic inflammatory disease scars them → infertility, ectopic pregnancy", "Many high-grade serous 'ovarian' cancers start here"],
    "Ectopic pregnancy is commonest in the ampulla.",
    "The egg isn't picked up → infertility on that side."),
  ofollicles: card("Ovarian follicles & corpus luteum", "Folliculi ovarici", "female", "#fff176",
    ["Follicle: granulosa cells make oestrogen, theca cells make androgens", "After ovulation it becomes the corpus luteum, which makes progesterone"],
    "Ovarian artery (from the aorta).",
    ["PCOS: irregular cycles, high androgens, polycystic ovaries", "Ovarian torsion: sudden pain and vomiting → urgent surgery"],
    "Two cells, two hormones: LH → theca; FSH → granulosa.",
    "No ovulation: oestrogen and progesterone fall, as at menopause."),
  pampin: card("Spermatic cord & pampiniform plexus", "Plexus pampiniformis", "male", "#5c9dff",
    ["Vein network that cools arterial blood on its way to the testis (~2–4 °C below body temperature)", "The cord also holds the vas, testicular artery, nerves and cremaster"],
    "Drains to the testicular vein: right → IVC, left → left renal vein.",
    ["Varicocele: 'bag of worms', usually left; a common treatable factor in male infertility", "New right-sided varicocele: image the abdomen"],
    "Cremasteric reflex (L1–L2) is lost in testicular torsion.",
    "The testis overheats and sperm production falls."),
};

export const REAL3 = {
  falx: "#dfe3e2", dsinus: "#4a66b0", willis: "#cf3a32", fornix: "#eadfd0", cranialn: "#f2d67c", papillary: "#a63a32", moderator: "#b3473c", cveins: "#4a5f9f",
  larynx: "#dfe0d2", alveoli: "#eaa59c", hilarn: "#5b5a52", rcolumns: "#b55c4c", podocytes: "#b9a2d6", maculad: "#e6c15a",
  discs: "#b9d3cf", costal: "#cfe0e2", teeth: "#fbf8ee", mandible: "#eee4cf", sternum: "#eee4cf", hand: "#eee4cf", patella: "#eee4cf", foot: "#eee4cf", tendons: "#ece6da",
  tongue: "#c9686a", salivary: "#e0b184", bileducts: "#6f9a45", analc: "#b9656a", schlemm: "#6fa9b8", lacrimal: "#e0a89a", corti: "#c95a78", memuscles: "#a33a33", facialn: "#f2d67c",
  pineal2: "#c98d7c", kidneyendo: "#a04a3c", endometrium: "#b8343c", fimbriae: "#d9817c", ofollicles: "#f0d27a", pampin: "#4a66b0",
};
export const BONE3 = ["mandible", "teeth", "discs", "sternum", "costal", "hand", "patella", "foot"];
export const MUSCLE3 = "masseter temporalis serratus erector brachialis brachiorad fflex fext glutmed adductors sartorius soleus".split(" ");
export const CLEAR3 = { falx: 0.55, uterus: 0.5 };

/* ================================================================
   Finer shapes for structures that already exist
   ================================================================ */

// Skull: blended bone volumes with the eye sockets, nose and temporal fossae carved out
function skull() {
  const add = [], cut = [];
  const E = (c, r, k = 0.02) => (x, y, z) => { const l = Math.hypot((x - c[0]) / r[0], (y - c[1]) / r[1], (z - c[2]) / r[2]); return [(l - 1) * Math.min(...r) * (l > 1 ? 1.1 : 1), k]; };
  const K = (a, b, ra, rb = ra, k = 0.012) => { const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = e[0] ** 2 + e[1] ** 2 + e[2] ** 2; return (x, y, z) => { const t = clamp01(((x - a[0]) * e[0] + (y - a[1]) * e[1] + (z - a[2]) * e[2]) / L); return [Math.hypot(x - a[0] - e[0] * t, y - a[1] - e[1] * t, z - a[2] - e[2] * t) - lerp(ra, rb, t), k]; }; };
  add.push(E([0, 1.35, -0.025], [0.116, 0.126, 0.155]), E([0, 1.34, 0.055], [0.09, 0.075, 0.088], 0.03), E([0, 1.235, -0.03], [0.072, 0.045, 0.085], 0.03), E([0, 1.255, 0.06], [0.062, 0.05, 0.055], 0.02));
  add.push(K([0.01, 1.3, 0.143], [0.07, 1.306, 0.104], 0.0105, 0.0095), K([0.076, 1.302, 0.096], [0.082, 1.25, 0.08], 0.0088, 0.0098), K([0.02, 1.243, 0.126], [0.066, 1.24, 0.1], 0.0105, 0.0125), K([0.066, 1.24, 0.1], [0.09, 1.243, 0.068], 0.0135, 0.0095));
  add.push(K([0.014, 1.3, 0.135], [0.018, 1.238, 0.132], 0.0075, 0.009), K([0.002, 1.296, 0.146], [0.002, 1.262, 0.162], 0.0075, 0.0062, 0.008), E([0, 1.2, 0.082], [0.04, 0.034, 0.052], 0.016), E([0, 1.176, 0.088], [0.045, 0.015, 0.05], 0.01));
  add.push(K([0.09, 1.243, 0.068], [0.113, 1.242, 0.032], 0.0078, 0.0058, 0.008), K([0.113, 1.242, 0.032], [0.106, 1.246, -0.016], 0.0058, 0.0075, 0.008), K([0.094, 1.25, -0.036], [0.088, 1.192, -0.024], 0.0185, 0.0095), K([0.034, 1.21, 0.02], [0.034, 1.175, 0.018], 0.0075, 0.005));
  const orbit = E([0.043, 1.271, 0.13], [0.0265, 0.0225, 0.05]), nose = E([0.0055, 1.222, 0.142], [0.0115, 0.021, 0.032]), noseTop = E([0, 1.245, 0.148], [0.0065, 0.014, 0.016]);
  cut.push([orbit, 0.006], [nose, 0.004], [noseTop, 0.005], [E([0.118, 1.275, 0.06], [0.026, 0.036, 0.036]), 0.02], [E([0.112, 1.232, -0.006], [0.014, 0.008, 0.008]), 0.004]);
  const field = (x, y, z) => {
    let d = 9;
    for (const f of add) { const [e, k] = f(x, y, z), q = Math.max(k - Math.abs(d - e), 0) / k; d = Math.min(d, e) - q * q * k * 0.25; }
    for (const [f, k] of cut) { const e = -f(x, y, z)[0], q = Math.max(k - Math.abs(d - e), 0) / k; d = Math.max(d, e) + q * q * k * 0.25; }
    return d;
  };
  const shade = (x, y, z) => {
    const deep = Math.min(orbit(x, y, z)[0], nose(x, y, z)[0]), front = deep < 0.0025 ? clamp01((0.137 - z) / 0.035) : 0, w = 0.003 * Math.sin(x * 340) + 0.002 * Math.sin(y * 430);
    let s = 1 - 0.72 * front;
    if (y > 1.33) { const q = Math.min(Math.abs(z - 0.045 - w), z < 0.045 && z > -0.12 ? Math.abs(x - 0.0015 - 0.0015 * Math.sin(z * 400)) : 9, Math.abs(z + 0.12 + w + x * 0.35)); if (q < 0.0028) s *= 0.6; } // coronal, sagittal, lambdoid sutures
    return s;
  };
  const h = 0.0045;
  return surfaceNet(field, h, [-2 * h, 1.155, -0.2], [Math.ceil(0.135 / h) + 2, Math.ceil(0.34 / h), Math.ceil(0.385 / h)], shade);
}

function spine() {
  const G = [];
  VERT_Y.forEach((y, k) => {
    const cerv = k < 7, lum = k > 18, f = k / 23, z = spineZ(y), w = lerp(0.0165, 0.032, f), h = cerv ? 0.0095 : lum ? 0.0195 : 0.0175;
    G.push(tube(420, line([0, y - h, z], [0, y + h, z]), (t) => w * (0.88 + 0.12 * Math.abs(2 * t - 1) ** 2)));
    const len = cerv ? (k === 6 ? 0.055 : 0.036) : lum ? 0.056 : 0.052, drop = cerv ? 0.008 : lum ? 0.006 : 0.036;
    G.push(tube(220, crv([[0, y, z - w - 0.014], [0, y - drop * 0.5, z - w - len * 0.6], [0, y - drop, z - w - len]]), (t) => (lum ? 0.0085 : 0.0055) * (1 - 0.35 * t)));
    for (const s of [1, -1]) {
      G.push(tube(130, crv([[s * w * 0.7, y + 0.002, z - w * 0.6], [s * 0.013, y, z - w - 0.016], [0, y - 0.003, z - w - 0.022]]), () => 0.0055)); // pedicle and lamina
      G.push(tube(130, crv([[s * w * 0.8, y, z - w * 0.8], [s * (w + 0.016), y + 0.003, z - w - 0.004], [s * (w + (cerv ? 0.016 : 0.03)), y + 0.004, z - w - (lum ? 0.006 : 0.018)]]), (t) => 0.006 - 0.0015 * t));
      G.push(ball([s * w * 0.75, y + h, z - w - 0.004], [0.006, 0.0075, 0.005], 90), ball([s * w * 0.75, y - h, z - w - 0.004], [0.006, 0.0075, 0.005], 90));
    }
  });
  for (let k = 0; k < 5; k++) { const y = 0.037 - k * 0.03, z = spineZ(y) - 0.004, w = 0.056 - k * 0.0085; G.push(ellipsoidVolume(500, [0, y, z], [w, 0.0195, 0.02 - k * 0.002])); G.push(ball([0, y - 0.002, z - 0.02], [0.006, 0.011, 0.01], 90)); }
  for (let k = 0; k < 4; k++) G.push(ball([0, -0.117 - k * 0.013, spineZ(-0.117 - k * 0.013) + 0.004 * k], [0.013 - k * 0.0025, 0.0078, 0.009 - k * 0.0015], 120));
  return merge(...G);
}

const strips = (n, from, mid, to, r, opt) => Array.from({ length: n }, (_, i) => { const k = n > 1 ? i / (n - 1) : 0.5; return belly([from(k), mid(k), to(k)], r, opt); });

function scapula() {
  const A = [0.118, 0.885, -0.128], B = [0.15, 0.61, -0.165], C = [0.288, 0.865, -0.04];
  const plate = (o) => gridMesh(26, 26, (u, v) => { // triangle hugging the ribs
    const w = u * (1 - v), q = u * v, p = [0, 1, 2].map((k) => A[k] * (1 - u) + B[k] * w + C[k] * q), b = 0.028 * Math.sin(Math.PI * u) * Math.sin(Math.PI * v);
    return [[p[0] + b * 0.4, p[1], p[2] - b + o], 1];
  }, { wrap: false });
  return merge({ G: [plate(0.003), plate(-0.003)] }, pipe([A, [0.128, 0.75, -0.16], B], 0.006, 0.008, 260), pipe([B, [0.23, 0.73, -0.12], C], 0.009, 0.011, 260), pipe([[0.125, 0.825, -0.152], [0.2, 0.865, -0.15], [0.28, 0.915, -0.1], [0.335, 0.945, -0.045], [0.342, 0.94, -0.005]], 0.007, 0.0125, 360),
    pipe([[0.27, 0.885, -0.035], [0.268, 0.915, 0.01], [0.292, 0.895, 0.045]], 0.01, 0.0075, 220), ellipsoidVolume(260, [0.292, 0.87, -0.028], [0.012, 0.028, 0.019]));
}

function hipBone() {
  const crest = crv([[0.162, 0.018, 0.078], [0.182, 0.068, 0.035], [0.172, 0.085, -0.03], [0.12, 0.078, -0.09], [0.058, 0.045, -0.12]]);
  const base = crv([[0.14, -0.07, 0.05], [0.14, -0.085, 0.02], [0.125, -0.08, -0.01], [0.09, -0.06, -0.06], [0.055, -0.03, -0.095]]);
  const wing = (o) => gridMesh(26, 50, (u, v) => { const a = crest(v), b = base(v), s = Math.sin(Math.PI * u) * 0.016; return [[lerp(a[0], b[0], u) - s + o, lerp(a[1], b[1], u), lerp(a[2], b[2], u) + s * 0.3], 1]; }, { wrap: false });
  const ringC = [0.128, -0.12, 0.008];
  return merge({ G: [wing(0.0045), wing(-0.0045)] }, tube(700, crest, () => 0.0085), pipe([[0.162, 0.018, 0.078], [0.152, -0.03, 0.07], [0.14, -0.08, 0.05]], 0.0085, 0.013, 260), pipe([[0.055, 0.03, -0.11], [0.08, -0.045, -0.085], [0.105, -0.1, -0.035]], 0.012, 0.016, 300),
    tube(700, (t) => [ringC[0] + 0.012, ringC[1] + 0.037 * Math.cos(t * TAU), ringC[2] + 0.037 * Math.sin(t * TAU)], () => 0.009), ellipsoidVolume(400, [0.118, -0.12, 0.008], [0.014, 0.036, 0.036]),
    pipe([[0.118, -0.14, -0.025], [0.104, -0.18, -0.045], [0.092, -0.21, -0.045]], 0.017, 0.02, 300), ball([0.09, -0.213, -0.042], [0.021, 0.02, 0.024]), pipe([[0.09, -0.213, -0.035], [0.055, -0.21, 0.015], [0.02, -0.175, 0.055]], 0.012, 0.009, 300), pipe([[0.12, -0.1, 0.04], [0.07, -0.112, 0.072], [0.016, -0.14, 0.072]], 0.0125, 0.0105, 300), ellipsoidVolume(260, [0.014, -0.15, 0.067], [0.011, 0.026, 0.013]));
}

// Each takes the current part and returns a finer one
export const REBUILD = {
  skull: () => skull(), spine: () => spine(),
  ribcage: () => both(merge(...Array.from({ length: 12 }, (_, i) => { const p = ribPath(i), e = i < 10 ? 0.8 : 1; return merge(tube(700, (t) => p(t * e), (t) => 0.0072 + 0.0018 * Math.sin(t * 3) - (i > 9 ? 0.004 * t * t : 0)), ball(p(0.02), 0.0105, 90)); }))),
  girdle: () => both(merge(scapula(), shaft([[0.028, 0.85, 0.14], [0.11, 0.888, 0.128], [0.21, 0.91, 0.055], [0.325, 0.945, 0.005]], 0.0095, 0.0145, 700))),
  humerus: () => both(merge(ball([0.322, 0.888, -0.01], [0.031, 0.032, 0.032], 900), ball([0.352, 0.893, 0.003], [0.017, 0.026, 0.02]), shaft([[0.344, 0.885, -0.005], [0.356, 0.72, 0.002], [0.375, 0.55, -0.004], [0.394, 0.412, -0.01]], 0.0165, 0.023, 1000), ellipsoidVolume(600, [0.393, 0.398, -0.008], [0.037, 0.014, 0.0155]), ball([0.358, 0.41, -0.014], [0.011, 0.013, 0.01]), ball([0.426, 0.413, -0.008], [0.009, 0.013, 0.01]))),
  forearm: () => both(merge(ball([0.419, 0.373, 0.0], [0.0155, 0.0085, 0.0155]), shaft([[0.419, 0.366, 0.0], [0.438, 0.24, 0.018], [0.456, 0.08, 0.05], [0.464, -0.058, 0.061]], 0.0098, 0.0165, 800), ball([0.391, 0.388, -0.032], [0.014, 0.024, 0.012]), shaft([[0.391, 0.375, -0.026], [0.408, 0.2, -0.016], [0.428, 0.05, 0.002], [0.447, -0.055, 0.016]], 0.0092, 0.0125, 800), ball([0.448, -0.062, 0.01], 0.006, 90))),
  pelvis: () => merge(both(hipBone()), ellipsoidVolume(200, [0, -0.15, 0.07], [0.005, 0.022, 0.01])),
  femur: () => both(merge(ball([0.119, -0.118, 0.01], 0.0275, 900), pipe([[0.125, -0.122, 0.009], [0.148, -0.14, 0.003], [0.167, -0.165, 0.0]], 0.0155, 0.0195, 260), ball([0.178, -0.142, -0.006], [0.016, 0.028, 0.02]), ball([0.15, -0.2, -0.014], 0.0115), shaft([[0.168, -0.16, 0.0], [0.168, -0.4, 0.022], [0.148, -0.65, 0.02], [0.132, -0.835, 0.0]], 0.0175, 0.031, 1200), ellipsoidVolume(500, [0.11, -0.868, -0.007], [0.021, 0.025, 0.031]), ellipsoidVolume(500, [0.153, -0.866, -0.007], [0.021, 0.024, 0.031]))),
  leg: () => both(merge(ellipsoidVolume(700, [0.131, -0.908, -0.002], [0.044, 0.013, 0.031]), shaft([[0.127, -0.915, 0.006], [0.124, -1.02, 0.014], [0.12, -1.25, 0.006], [0.12, -1.415, 0.0]], 0.0165, 0.0285, 1100), ball([0.124, -0.955, 0.031], [0.011, 0.014, 0.008]), ball([0.1, -1.43, 0.002], [0.0085, 0.017, 0.012]), shaft([[0.17, -0.935, -0.016], [0.168, -1.15, -0.016], [0.157, -1.425, -0.012]], 0.0072, 0.0125, 800), ball([0.158, -1.437, -0.012], [0.009, 0.019, 0.011]))),

  trap: () => both(merge(...strips(13, (k) => [0.004, lerp(1.12, 0.42, k), spineZ(lerp(1.12, 0.42, k)) - lerp(0.055, 0.085, Math.min(1, k * 2))], (k) => [lerp(0.12, 0.1, k), lerp(0.98, 0.64, k), lerp(-0.07, -0.18, Math.min(1, k * 1.6))], (k) => [lerp(0.29, 0.17, k), lerp(0.95, 0.85, k), lerp(-0.0, -0.16, Math.min(1, k * 1.5))], 0.023, { min: 0.008 }))),
  deltoid: () => both(merge(...[[[0.25, 0.925, 0.055], [0.345, 0.88, 0.065]], [[0.3, 0.95, 0.035], [0.38, 0.885, 0.04]], [[0.34, 0.955, 0.0], [0.405, 0.87, 0.0]], [[0.32, 0.945, -0.06], [0.388, 0.865, -0.045]], [[0.25, 0.915, -0.11], [0.345, 0.85, -0.078]]].map(([a, b], i) => belly([a, b, [0.385, 0.67, 0.012 - i * 0.004]], 0.029, { n: 700 })))),
  pec: () => both(merge(...strips(9, (k) => (k < 0.3 ? [lerp(0.17, 0.05, k / 0.3), 0.885 - k * 0.1, lerp(0.115, 0.15, k / 0.3)] : [0.024, lerp(0.86, 0.56, k), 0.162]), (k) => [0.17, lerp(0.86, 0.66, k), lerp(0.125, 0.142, k)], (k) => [0.345, lerp(0.76, 0.82, k), 0.034], 0.025, { n: 560 }))),
  biceps: () => both(merge(belly([[0.335, 0.925, 0.015], [0.357, 0.8, 0.045], [0.372, 0.62, 0.058], [0.41, 0.37, 0.022]], 0.026, { n: 800 }), belly([[0.294, 0.895, 0.042], [0.335, 0.78, 0.052], [0.352, 0.62, 0.056], [0.406, 0.37, 0.02]], 0.025, { n: 800 }))),
  triceps: () => both(merge(belly([[0.292, 0.84, -0.04], [0.33, 0.68, -0.062], [0.392, 0.4, -0.04]], 0.029, { n: 800 }), belly([[0.365, 0.82, -0.03], [0.394, 0.65, -0.04], [0.394, 0.4, -0.04]], 0.026, { n: 800 }), belly([[0.365, 0.66, -0.02], [0.375, 0.54, -0.042], [0.392, 0.4, -0.038]], 0.022, { n: 600 }))),
  lats: () => both(merge(...strips(11, (k) => [lerp(0.02, 0.09, k * k), lerp(0.56, 0.07, k), lerp(-0.155, -0.12, k)], (k) => [lerp(0.16, 0.215, k), lerp(0.6, 0.4, k), lerp(-0.165, -0.095, k)], () => [0.335, 0.79, -0.01], 0.021, { n: 600 }))),
  rectus: () => both(merge(...[[0.475, 0.05], [0.375, 0.046], [0.28, 0.046], [0.1, 0.13]].map(([y, h], i) => ellipsoidVolume(1400, [0.044, y, i === 0 ? 0.137 : i === 3 ? 0.118 : 0.131], [0.04 - (i === 3 ? 0.006 : 0), h, 0.017])))),
  extobl: () => both(merge(...strips(13, (k) => [lerp(0.2, 0.185, k), lerp(0.55, 0.24, k), lerp(0.075, -0.07, k)], (k) => [lerp(0.16, 0.222, k), lerp(0.45, 0.12, k), lerp(0.112, 0.02, k)], (k) => [lerp(0.095, 0.172, k), lerp(0.36, 0.05, k), lerp(0.122, 0.06, k)], 0.02, { min: 0.009 }))),
  glut: () => both(merge(...strips(8, (k) => [lerp(0.085, 0.03, k), lerp(0.05, -0.15, k), lerp(-0.12, -0.11, k)], (k) => [lerp(0.15, 0.1, k), lerp(-0.06, -0.21, k), lerp(-0.135, -0.135, k)], (k) => [lerp(0.2, 0.172, k), lerp(-0.2, -0.3, k), lerp(-0.035, -0.025, k)], 0.031, { n: 600 }))),
  quads: () => both(merge(belly([[0.15, -0.045, 0.062], [0.152, -0.35, 0.092], [0.132, -0.835, 0.046]], 0.031, { n: 1200 }), belly([[0.19, -0.16, 0.012], [0.202, -0.45, 0.045], [0.152, -0.845, 0.036]], 0.037, { n: 1200 }), belly([[0.135, -0.25, 0.03], [0.1, -0.62, 0.052], [0.112, -0.86, 0.034]], 0.034, { n: 1200, k: 1.5 }))),
  hams: () => both(merge(belly([[0.095, -0.212, -0.055], [0.15, -0.52, -0.06], [0.172, -0.93, -0.018]], 0.03, { n: 1200 }), belly([[0.088, -0.212, -0.055], [0.11, -0.5, -0.068], [0.088, -0.94, 0.004]], 0.027, { n: 1200 }), belly([[0.082, -0.21, -0.05], [0.085, -0.58, -0.04], [0.095, -0.92, -0.016]], 0.026, { n: 1200 }))),
  gastroc: () => both(merge(belly([[0.108, -0.85, -0.036], [0.098, -1.02, -0.07], [0.127, -1.25, -0.058]], 0.034, { n: 1000, k: 0.85 }), belly([[0.153, -0.85, -0.036], [0.158, -1.0, -0.07], [0.131, -1.22, -0.058]], 0.031, { n: 1000, k: 0.85 }))),
  tibant: () => both(belly([[0.15, -0.935, 0.018], [0.145, -1.12, 0.032], [0.117, -1.39, 0.026], [0.1, -1.45, 0.055]], 0.0185, { k: 0.7, n: 800, min: 0.004 })),

  // Ventricles gain a ridged inner wall (trabeculae carneae)
  lv: (p) => merge(p, ellipsoidSurface(22000, [0.12, -0.22, -0.04], [0.225, 0.43, 0.225], { taper: 0.45, noise: 0.05 })),
  liver: () => { // one wedge: thick right lobe, thin left lobe, hollowed underside, falciform groove
    const f = ellipsoidSurface(12000, [-0.19, 0.46, 0.02], [0.53, 0.25, 0.27], { warp: (p) => {
      const l = clamp01((p[0] + 0.1) / 0.45), y0 = 0.46 + (p[1] - 0.46) * (1 - 0.55 * l) + 0.03 * l, floor = 0.365 + 0.27 * Math.min(0.05, p[0]) + 0.05 * p[2] + 0.02 * Math.sin(p[0] * 9);
      const g = Math.exp(-(((p[0] + 0.01) / 0.014) ** 2));
      return [p[0], Math.max(y0, floor) - 0.022 * g * (y0 > floor ? 1 : 0), p[2] * (1 - 0.35 * l) - 0.02 * g * Math.sign(p[2])];
    } });
    return merge(f, ellipsoidVolume(500, [-0.07, 0.32, -0.1], [0.07, 0.04, 0.06]), ellipsoidVolume(500, [-0.1, 0.33, 0.1], [0.06, 0.035, 0.07]));
  },
  auricle: () => {
    const C = [0.1, 0.03], outline = (a) => { const up = Math.sin(a), f = Math.cos(a); return [0.26 + (up > 0 ? 0.46 : 0.5) * up, -0.04 + (f > 0 ? 0.2 : 0.29) * f * (up < 0 ? 1 - 0.45 * up * up : 1)]; };
    const face = (o) => gridMesh(40, 120, (u, v) => {
      const a = v * TAU, [oy, oz] = outline(a), y = lerp(C[0], oy, u), z = lerp(C[1], oz, u), lob = clamp01(-Math.sin(a) * 1.6 - 0.75), ant = clamp01(Math.cos(a) * 1.6 - 0.5), k = (1 - lob) * (1 - 0.7 * ant);
      const ridge = Math.exp(-(((u - 0.62) / 0.09) ** 2)) * 0.07 * k, rim = Math.exp(-(((u - 0.97) / 0.06) ** 2)) * 0.075 * k, bowl = 0.13 * clamp01(u / 0.5) ** 1.5;
      return [[-1.56 - bowl - ridge - rim + o, y, z], 0.72 + 0.28 * clamp01(u * 1.6 + ridge * 5)];
    });
    return merge({ G: [face(0), face(0.045)] }, ellipsoidVolume(500, [-1.68, 0.1, 0.17], [0.045, 0.06, 0.035]), tube(1600, (t) => { const a = lerp(-0.7, 3.9, t), [y, z] = outline(a); return [-1.735, y - 0.012 * Math.sin(a), z - 0.012 * Math.cos(a)]; }, (t) => 0.032 * Math.min(1, Math.sin(Math.PI * t) * 3 + 0.3)), ellipsoidVolume(500, [-1.68, -0.2, 0.0], [0.04, 0.075, 0.075]));
  },
  rartery: (p) => { // interlobular arteries fan out from the arcuates into the cortex
    const G = [];
    for (let k = 0; k < 34; k++) for (const z of [-0.13, 0, 0.13]) { const th = (-126 + (252 * k) / 33 + z * 20) * (Math.PI / 180), q = 1 - (z / 0.3) ** 2 * 0.6; G.push(tube(64, line([Math.cos(th) * 0.45 * 0.79 * q, Math.sin(th) * 0.78 * 0.79 * q, z * 0.85], [Math.cos(th) * 0.45 * 0.97 * q, Math.sin(th) * 0.78 * 0.97 * q, z * 1.05]), (t) => 0.0055 * (1 - 0.6 * t))); }
    return merge(p, ...G);
  },
  ra: () => merge(ellipsoidSurface(4000, [-0.38, 0.26, 0.02], [0.22, 0.22, 0.22], { noise: 0.012 }), ellipsoidSurface(9000, [-0.25, 0.33, 0.17], [0.17, 0.1, 0.13], { noise: 0.05, warp: (p) => [p[0], p[1] - 0.5 * Math.max(0, p[0] + 0.22), p[2]] })),
  la: () => merge(ellipsoidSurface(4000, [0.1, 0.32, -0.26], [0.27, 0.17, 0.19], { noise: 0.012 }), ellipsoidSurface(9000, [0.27, 0.32, -0.04], [0.11, 0.075, 0.19], { noise: 0.05, warp: (p) => [p[0] - 0.5 * Math.max(0, p[2]), p[1] - 0.35 * Math.max(0, p[2]), p[2]] })),
  adrenal: () => ellipsoidSurface(9000, [-0.08, 0.84, 0.02], [0.27, 0.085, 0.062], { noise: 0.012, warp: (p) => { const q = (p[0] + 0.08) / 0.27; return [p[0], p[1] + 0.075 - 0.2 * q * q + (p[1] > 0.84 ? 0.05 * (1 - Math.abs(q)) : 0), p[2]]; } }),
  ossicles: () => merge( // malleus, incus, stapes
    tube(400, crv([[-0.55, 0.05, 0], [-0.53, 0.16, 0.005], [-0.505, 0.27, 0]]), (t) => 0.011 + 0.011 * t), ellipsoidVolume(700, [-0.5, 0.325, 0], [0.036, 0.047, 0.036]), pipe([[-0.515, 0.23, 0], [-0.5, 0.21, 0.05]], 0.009, 0.003, 120),
    ellipsoidVolume(700, [-0.435, 0.315, -0.008], [0.042, 0.04, 0.03]), pipe([[-0.425, 0.315, -0.01], [-0.39, 0.32, -0.07]], 0.02, 0.006, 240), pipe([[-0.425, 0.3, -0.01], [-0.4, 0.2, -0.004], [-0.385, 0.125, 0], [-0.36, 0.112, 0]], 0.02, 0.0095, 400), ball([-0.352, 0.11, 0], 0.0135),
    ball([-0.332, 0.108, 0], [0.014, 0.015, 0.015]), pipe([[-0.325, 0.108, 0.008], [-0.265, 0.107, 0.05], [-0.2, 0.1, 0.04]], 0.0075, 0.0075, 300), pipe([[-0.325, 0.108, -0.008], [-0.265, 0.107, -0.05], [-0.2, 0.1, -0.04]], 0.0075, 0.0075, 300), ellipsoidVolume(400, [-0.19, 0.1, 0], [0.009, 0.033, 0.056])),
  tubes: (p) => p, thyroid: (p) => merge(p, ellipsoidVolume(200, [0.008, 0.945, 0.1], [0.008, 0.03, 0.007])),
};

/* ================================================================
   New structures in the existing scenes
   ================================================================ */

export function extra({ addStructure, decor, HEART, EAR, NEPH, GUT }) {
  const add = (scene, id, part, opt) => addStructure(scene, id, part, opt);

  /* Brain */
  {
    const outer = (a) => [0, 0.3 + 0.595 * Math.sin(a), 1.06 * Math.cos(a)], inner = (a) => [0, 0.36 + 0.24 * Math.sin(a), 0.72 * Math.cos(a) - 0.06];
    const sickle = gridMesh(14, 90, (u, v) => { const a = lerp(0.12, Math.PI + 0.1, v), w = u * lerp(0.35, 1, v); const A = outer(a), B = inner(a); return [[0, lerp(A[1], B[1], w), lerp(A[2], B[2], w)], 1]; }, { wrap: false });
    const tent = gridMesh(20, 60, (u, v) => { const a = lerp(-0.2, Math.PI + 0.2, v), R = [0.74 * Math.cos(a), -0.2, -0.36 - 0.72 * Math.sin(a)], I = [0.2 * Math.cos(a), -0.05, -0.28 - 0.2 * Math.sin(a)]; return [[lerp(I[0], R[0], u), lerp(I[1], R[1], u) + 0.02 * Math.sin(u * 3), lerp(I[2], R[2], u)], 1]; }, { wrap: false });
    add("brain", "falx", { G: [sickle, tent] }, { labelAt: [0, 0.7, 0.6], relief: 0.1 });
    add("brain", "dsinus", merge(tube(1800, (t) => outer(lerp(0.15, Math.PI + 0.33, t)), (t) => 0.014 + 0.022 * t), pipe([[0, 0.1, -0.34], [0, -0.02, -0.75], [0, -0.04, -1.05]], 0.016, 0.022, 400),
      both(pipe([[0, 0.1, -1.06], [0.35, -0.13, -1.04], [0.68, -0.2, -0.66], [0.66, -0.34, -0.42], [0.44, -0.6, -0.3], [0.4, -0.8, -0.2]], 0.032, 0.027, 1100))), { labelAt: [0, 0.98, -0.2] });
    const ant = [0, -0.16, 0.36];
    add("brain", "willis", merge(both(merge(pipe([[0.16, -0.75, 0.28], [0.17, -0.45, 0.26], [0.13, -0.28, 0.2], [0.13, -0.18, 0.24]], 0.032, 0.026, 600), pipe([[0.13, -0.18, 0.24], [0.24, -0.15, 0.24], [0.36, -0.05, 0.2], [0.41, 0.08, 0.1], [0.52, 0.16, -0.02]], 0.022, 0.011, 500), pipe([[0.13, -0.18, 0.24], [0.06, -0.16, 0.34], [0.022, -0.1, 0.44], [0.018, 0.2, 0.62], [0.018, 0.5, 0.42], [0.018, 0.55, 0.0]], 0.018, 0.008, 800),
      pipe([[0.12, -0.19, 0.2], [0.09, -0.19, 0.08], [0.07, -0.19, 0.0]], 0.01, 0.01, 260), pipe([[0, -0.2, 0.06], [0.1, -0.18, -0.02], [0.2, -0.12, -0.2], [0.2, -0.06, -0.5], [0.12, 0.02, -0.85]], 0.018, 0.009, 700), pipe([[0, -0.25, 0.08], [0.12, -0.24, 0.0], [0.24, -0.22, -0.3]], 0.011, 0.006, 300), pipe([[0, -0.46, 0.06], [0.16, -0.48, -0.02], [0.3, -0.6, -0.4]], 0.011, 0.006, 300), pipe([[0, -0.52, 0.04], [0.09, -0.68, -0.02], [0.12, -0.9, -0.08]], 0.016, 0.018, 400))),
      pipe([[0, -0.52, 0.04], [0, -0.35, 0.095], [0, -0.2, 0.06]], 0.024, 0.021, 400), tube(120, line([-0.05, ant[1], ant[2]], [0.05, ant[1], ant[2]]), () => 0.01)), { labelAt: [0.16, -0.3, 0.28], relief: 0.06 });
    add("brain", "fornix", merge(both(pipe([[0.22, -0.02, -0.32], [0.16, 0.14, -0.42], [0.05, 0.28, -0.3], [0.025, 0.3, -0.08], [0.025, 0.2, 0.1], [0.028, 0.02, 0.1], [0.03, -0.08, 0.04]], 0.018, 0.013, 900)), both(ball([0.03, -0.1, 0.03], 0.022))), { bilateral: true, labelAt: [0.06, 0.33, -0.2] });
    const N = (a, b, c, r) => pipe([a, b, c], r, r * 0.7, 260);
    add("brain", "cranialn", both(merge(N([0.04, -0.2, -0.06], [0.07, -0.2, 0.12], [0.16, -0.17, 0.42], 0.013), N([0.02, -0.1, -0.31], [0.17, -0.16, -0.15], [0.19, -0.18, 0.4], 0.006), N([0.17, -0.33, -0.03], [0.24, -0.31, 0.1], [0.3, -0.3, 0.22], 0.027), N([0.3, -0.3, 0.22], [0.31, -0.25, 0.34], [0.28, -0.2, 0.5], 0.012), N([0.3, -0.3, 0.22], [0.36, -0.33, 0.33], [0.42, -0.36, 0.45], 0.012), N([0.3, -0.3, 0.22], [0.35, -0.42, 0.24], [0.4, -0.56, 0.26], 0.013),
      N([0.05, -0.5, -0.0], [0.1, -0.42, 0.14], [0.2, -0.22, 0.4], 0.008), N([0.14, -0.48, -0.08], [0.28, -0.47, -0.08], [0.44, -0.46, -0.06], 0.011), N([0.15, -0.49, -0.11], [0.28, -0.49, -0.12], [0.44, -0.49, -0.12], 0.013), N([0.11, -0.56, -0.13], [0.22, -0.6, -0.1], [0.32, -0.72, -0.04], 0.009), N([0.115, -0.61, -0.14], [0.22, -0.66, -0.12], [0.3, -0.82, -0.06], 0.012), N([0.11, -0.7, -0.17], [0.2, -0.72, -0.16], [0.33, -0.85, -0.14], 0.009), N([0.06, -0.66, -0.06], [0.15, -0.72, 0.02], [0.24, -0.8, 0.12], 0.01))), { bilateral: true, labelAt: [0.36, -0.46, 0.05] });
  }

  /* Heart (chamber space is tilted, so these hang off the same core) */
  {
    const P = (base, tip, r) => pipe([base, [lerp(base[0], tip[0], 0.6), lerp(base[1], tip[1], 0.5), lerp(base[2], tip[2], 0.6)], tip], r, r * 0.45, 400), cords = [];
    const heads = [[[0.17, -0.22, 0.04], [0.1, 0.07, -0.1], 0.1], [[0.1, -0.22, -0.15], [0.1, 0.07, -0.1], 0.1], [[-0.2, -0.16, 0.2], [-0.22, 0.07, 0.08], 0.11]];
    for (const [h, v, R] of heads) for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; cords.push(pipe([h, [lerp(h[0], v[0], 0.5) + Math.cos(a) * R * 0.3, lerp(h[1], v[1], 0.5), lerp(h[2], v[2], 0.5) + Math.sin(a) * R * 0.3], [v[0] + Math.cos(a) * R * 0.65, v[1] - 0.02, v[2] + Math.sin(a) * R * 0.65]], 0.0045, 0.0035, 110)); }
    add("heart", "papillary", merge(P([0.27, -0.46, 0.06], heads[0][0], 0.055), P([0.12, -0.5, -0.17], heads[1][0], 0.055), P([-0.26, -0.4, 0.27], heads[2][0], 0.045), ...cords), { parent: HEART.core, labelAt: [0.2, -0.36, 0.05] });
    add("heart", "moderator", pipe([[-0.06, -0.3, 0.17], [-0.15, -0.35, 0.21], [-0.25, -0.38, 0.27]], 0.022, 0.02, 300), { parent: HEART.core });
    add("heart", "cveins", merge(pipe([[0.46, 0.05, -0.1], [0.33, 0.0, -0.34], [0.08, -0.01, -0.43], [-0.15, 0.03, -0.3]], 0.026, 0.04, 800), pipe([[0.12, -0.7, 0.16], [0.12, -0.35, 0.335], [0.1, 0.02, 0.36], [0.26, 0.12, 0.22], [0.44, 0.1, 0.03], [0.46, 0.05, -0.1]], 0.011, 0.024, 900), pipe([[0.1, -0.7, -0.14], [0.06, -0.42, -0.31], [0.02, -0.1, -0.385]], 0.011, 0.02, 500), pipe([[0.4, -0.45, -0.14], [0.36, -0.2, -0.28], [0.25, -0.01, -0.39]], 0.009, 0.015, 360)), { parent: HEART.core, labelAt: [0.1, 0.0, -0.46] });
  }

  /* Lungs */
  {
    const cart = (y0, h, r, gap, peak) => [0, -0.011].map((o) => gridMesh(16, 60, (u, v) => { const a = lerp(gap, TAU - gap, v) - Math.PI / 2, f = Math.max(0, Math.sin(a)), q = r + o + peak * f ** 6 * (0.6 + 0.4 * u); return [[Math.cos(a) * q, y0 + h * u - (f > 0.97 ? 0.035 * ((f - 0.97) / 0.03) * u : 0), Math.sin(a) * q + 0.02], 1]; }, { wrap: false }));
    add("lungs", "larynx", merge({ G: [...cart(1.22, 0.17, 0.093, 1.0, 0.035), ...cart(1.155, 0.05, 0.083, 0.02, 0)] }, { G: [0, 0.01].map((o) => gridMesh(20, 24, (u, v) => { const s = v * 2 - 1, w = 0.062 * Math.sin(Math.PI * Math.min(0.95, 0.14 + u * 0.82)); return [[s * w, 1.33 + u * 0.17, 0.075 - 0.05 * u + o - 0.04 * s * s], 1]; }, { wrap: false })) },
      tube(700, (t) => { const a = lerp(-0.35, Math.PI + 0.35, t); return [Math.cos(a) * 0.105, 1.47, Math.sin(a) * 0.1 + 0.02]; }, () => 0.013), both(merge(pipe([[0.085, 1.37, -0.03], [0.09, 1.43, -0.03]], 0.008, 0.006, 120), ball([0.03, 1.24, -0.04], [0.018, 0.03, 0.016]), pipe([[0.028, 1.265, -0.03], [0.006, 1.27, 0.1]], 0.006, 0.005, 120)))), { labelAt: [0.14, 1.32, 0.1], relief: 0.12 });
    const sacs = [];
    for (let k = 0; k < 64; k++) {
      const s = k % 2 ? 1 : -1, a = rnd() * TAU, u = rnd() * 2 - 1, q = Math.sqrt(1 - u * u) * 0.72;
      const c = [s * 0.5 + q * Math.cos(a) * 0.36 + (s > 0 ? 0.06 : 0), u * 0.6 - 0.05, q * Math.sin(a) * 0.4];
      if (s > 0 && c[0] < 0.36 && c[2] > 0) continue;
      const P = []; for (let i = 0; i < 26; i++) { const y = 1 - (i + 0.5) / 13, r = Math.sqrt(1 - y * y), f = i * 2.39996; P.push(c[0] + 0.03 * r * Math.cos(f), c[1] + 0.03 * y, c[2] + 0.03 * r * Math.sin(f)); }
      sacs.push(beads(P, 0.0135, 6), tube(50, line(c, [c[0] - s * 0.05, c[1] + 0.05, c[2]]), () => 0.006));
    }
    add("lungs", "alveoli", merge(...sacs), { labelAt: [0.75, -0.2, 0.15], wet: 0.9 });
    add("lungs", "hilarn", merge(...[[0, 0.33, 0.04], [0.07, 0.36, 0.06], [-0.08, 0.36, 0.06], [-0.2, 0.2, 0.06], [-0.26, 0.14, -0.03], [-0.19, 0.36, -0.03], [0.24, 0.14, 0.06], [0.29, 0.09, -0.03], [0.2, 0.31, -0.03], [0.1, 0.52, 0.03], [-0.1, 0.55, 0.03], [-0.11, 0.7, 0.02]].map((c) => ellipsoidVolume(160, c, [0.026 + rnd() * 0.012, 0.034, 0.024]))), { labelAt: [-0.12, 0.58, 0.1] });
  }

  /* Kidney and nephron */
  {
    const col = [];
    for (let k = 0; k < 8; k++) { const th = (-112 + (224 * k) / 7) * (Math.PI / 180), a = [Math.cos(th) * 0.36, Math.sin(th) * 0.62, 0], b = [Math.cos(th) * 0.19 - 0.04, Math.sin(th) * 0.36, 0]; for (const z of [-0.07, 0.07]) col.push(tube(420, line([a[0], a[1], z], [b[0], b[1], z * 0.7]), (t) => 0.036 * (1 - 0.55 * t))); }
    add("kidney", "rcolumns", merge(...col), { labelAt: [0.3, 0.12, 0.12] });
    const pod = [], G = [0, 0.5, 0];
    for (let k = 0; k < 22; k++) {
      const y = 1 - (k + 0.5) / 11, r = Math.sqrt(1 - y * y), f = k * 2.39996, d = new V3(r * Math.cos(f), y, r * Math.sin(f)), c = d.clone().multiplyScalar(0.305).add(new V3(...G));
      const t1 = new V3().crossVectors(d, Math.abs(d.y) > 0.9 ? new V3(1, 0, 0) : new V3(0, 1, 0)).normalize(), t2 = new V3().crossVectors(d, t1);
      pod.push(ball(c.toArray(), 0.03, 160));
      for (let j = 0; j < 6; j++) { const a = (j / 6) * TAU, m = c.clone().addScaledVector(t1, Math.cos(a) * 0.05).addScaledVector(t2, Math.sin(a) * 0.05).addScaledVector(d, -0.004), e = c.clone().addScaledVector(t1, Math.cos(a + 0.25) * 0.09).addScaledVector(t2, Math.sin(a + 0.25) * 0.09).addScaledVector(d, -0.022); pod.push(pipe([c.toArray(), m.toArray(), e.toArray()], 0.0095, 0.004, 70)); }
    }
    add("nephron", "podocytes", merge(...pod), { labelAt: [0.1, 0.22, 0.3] });
    const mac = [];
    for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU, p = NEPH.paths.tal(1); for (const x of [-0.03, 0.01, 0.05]) mac.push(p[0] + x, p[1] + Math.cos(a) * 0.066, p[2] + Math.sin(a) * 0.066); }
    add("nephron", "maculad", beads(mac, 0.016, 6), { labelAt: [0.32, 1.16, 0.08] });
  }

  /* Skeleton */
  {
    const arch = (a, y, r = 1) => [0.043 * r * Math.sin(a), y, 0.082 + 0.055 * r * Math.cos(a)];
    add("body", "mandible", merge(both(merge(tube(900, crv([[0, 1.126, 0.137], [0.028, 1.126, 0.128], [0.052, 1.132, 0.09], [0.074, 1.143, 0.035], [0.082, 1.156, 0.008]]), (t) => 0.0135 + 0.001 * Math.sin(t * 3)), pipe([[0.082, 1.156, 0.008], [0.088, 1.19, 0.0], [0.096, 1.232, -0.006]], 0.0135, 0.0075, 320), pipe([[0.084, 1.175, 0.014], [0.087, 1.205, 0.026], [0.09, 1.23, 0.034]], 0.011, 0.005, 220), ball([0.097, 1.236, -0.006], [0.011, 0.008, 0.008], 160))), ellipsoidVolume(220, [0, 1.12, 0.143], [0.018, 0.012, 0.009])), { labelAt: [0.07, 1.12, 0.1] });
    const teeth = [];
    for (const [y, r, dy] of [[1.158, 1.0, -1], [1.146, 0.96, 1]]) for (let k = 0; k < 16; k++) { const a = -1.95 + (3.9 * k) / 15, p = arch(a, y, r), m = Math.abs(k - 7.5) > 4 ? 1.35 : 1; teeth.push(ellipsoidVolume(120, [p[0], y - dy * 0.0, p[2]], [0.0042 * m, 0.0078, 0.0042 * m])); }
    add("body", "teeth", merge(...teeth), { labelAt: [0, 1.152, 0.15], relief: 0.05, wet: 0.9 });
    const dsc = [];
    for (let k = 1; k < 24; k++) { if (k === 0) continue; const y = (VERT_Y[k] + VERT_Y[k - 1]) / 2, gap = (VERT_Y[k - 1] - VERT_Y[k]) / 2, w = lerp(0.0165, 0.032, k / 23); dsc.push(ellipsoidVolume(260, [0, y, spineZ(y)], [w * 1.02, Math.max(0.004, gap - (k < 7 ? 0.0085 : k > 18 ? 0.018 : 0.016)), w])); }
    dsc.push(ellipsoidVolume(260, [0, 0.065, spineZ(0.065)], [0.033, 0.008, 0.031]));
    add("body", "discs", merge(...dsc), { labelAt: [0.05, 0.28, -0.02] });
    add("body", "sternum", merge(ellipsoidVolume(700, [0, 0.822, 0.152], [0.036, 0.034, 0.011]), ellipsoidVolume(1200, [0, 0.688, 0.158], [0.0235, 0.108, 0.0105]), ellipsoidVolume(260, [0, 0.563, 0.153], [0.0085, 0.026, 0.005])), { labelAt: [0, 0.72, 0.18] });
    add("body", "costal", both(merge(...Array.from({ length: 10 }, (_, i) => { const p = ribPath(i); return tube(300, (t) => { const q = p(lerp(0.8, 0.965, t)); return i > 6 ? [q[0], q[1] + (i - 6) * 0.03 * t, q[2]] : q; }, () => 0.0078); }))), { bilateral: true, labelAt: [0.1, 0.62, 0.15] });

    const bones = [];
    for (const [x, y, z, r] of [[0.463, -0.079, 0.061, 0.0105], [0.457, -0.08, 0.043, 0.01], [0.453, -0.081, 0.026, 0.0095], [0.445, -0.083, 0.019, 0.0065], [0.459, -0.101, 0.028, 0.0105], [0.462, -0.101, 0.046, 0.0112], [0.465, -0.1, 0.061, 0.0082], [0.463, -0.098, 0.074, 0.0098]]) bones.push(ball([x, y, z], [r, r * 0.95, r * 0.9], 160));
    const seg = (a, b, r) => shaft([a, [(a[0] + b[0]) / 2 + 0.001, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], b], r * 0.65, r, 160);
    const phal = (a, b, n, r) => { for (let i = 0; i < n; i++) { const f0 = i === 0 ? 0 : n === 3 ? [0, 0.45, 0.76][i] : 0.55, f1 = n === 3 ? [0.43, 0.74, 1][i] : [0.53, 1][i]; bones.push(seg(a.map((v, k) => lerp(v, b[k], f0)), a.map((v, k) => lerp(v, b[k], f1)), r * (1 - 0.14 * i))); } };
    for (let f = 0; f < 4; f++) { const [a, b] = FINGER(f); bones.push(seg([0.463, -0.112, 0.026 + f * 0.0125], [a[0], a[1] + 0.006, a[2]], 0.0065)); phal([a[0], a[1] - 0.004, a[2]], b, 3, 0.0058); }
    bones.push(seg([0.461, -0.108, 0.079], [0.45, -0.155, 0.094], 0.0075)); phal([0.449, -0.16, 0.0955], [0.438, -0.205, 0.108], 2, 0.0068);
    add("body", "hand", both(merge(...bones)), { bilateral: true, labelAt: [0.5, -0.17, 0.06] });
    add("body", "patella", both(ellipsoidVolume(600, [0.132, -0.862, 0.043], [0.021, 0.0245, 0.0095])), { bilateral: true, labelAt: [0.132, -0.862, 0.07] });
    bones.length = 0;
    for (const [c, r] of [[[0.133, -1.468, -0.045], [0.019, 0.021, 0.038]], [[0.129, -1.441, 0.002], [0.02, 0.0135, 0.026]], [[0.113, -1.45, 0.036], [0.014, 0.0125, 0.0105]], [[0.155, -1.463, 0.03], [0.0125, 0.0115, 0.0185]], [[0.104, -1.457, 0.057], [0.0095, 0.0115, 0.011]], [[0.12, -1.454, 0.057], [0.0075, 0.0105, 0.0095]], [[0.135, -1.456, 0.055], [0.0075, 0.0105, 0.01]]]) bones.push(ellipsoidVolume(320, c, r));
    for (let k = 0; k < 5; k++) { const a = [0.104 + k * 0.0155, -1.459 - k * 0.0015, 0.069 - k * 0.0035], b = [0.101 + k * 0.0205, -1.478, 0.128 - k * 0.006], e = [0.104 + k * 0.0215, -1.481, 0.178 - k * 0.0095]; bones.push(seg(a, b, k ? 0.0062 : 0.009)); phal([b[0], b[1], b[2] + 0.004], e, k ? 3 : 2, k ? 0.005 : 0.0078); }
    add("body", "foot", both(merge(...bones)), { bilateral: true, labelAt: [0.16, -1.47, 0.12] });
  }

  /* Muscles and tendons */
  {
    const m = (id, parts, labelAt, opt = {}) => add("body", id, both(merge(...parts)), { bilateral: true, labelAt, ...opt });
    m("masseter", [belly([[0.107, 1.232, 0.042], [0.098, 1.19, 0.03], [0.086, 1.146, 0.014]], 0.0125, { min: 0.008 }), belly([[0.112, 1.234, 0.02], [0.102, 1.19, 0.014], [0.087, 1.148, 0.004]], 0.012, { min: 0.008 })], [0.12, 1.19, 0.04]);
    m("temporalis", strips(8, (k) => [0.108, lerp(1.37, 1.35, k) + 0.025 * Math.sin(k * 3.1), lerp(0.055, -0.085, k)], (k) => [0.12, 1.31, lerp(0.05, -0.035, k)], () => [0.094, 1.228, 0.034], 0.0105, { min: 0.0045, n: 260 }), [0.14, 1.34, 0]);
    m("serratus", strips(8, (k) => [lerp(0.2, 0.215, Math.sin(k * 3.1)), lerp(0.78, 0.49, k), lerp(0.075, 0.07, k)], (k) => [lerp(0.225, 0.262, Math.sin(k * 3.1)), lerp(0.78, 0.53, k), -0.01], (k) => [0.15, lerp(0.84, 0.62, k), lerp(-0.12, -0.15, k)], 0.0145, { min: 0.006, n: 360 }), [0.27, 0.62, 0.02], { fibre: "x" });
    m("erector", [0.028, 0.058].map((x, i) => tube(1600, (t) => { const y = lerp(-0.06, 1.06 - i * 0.2, t); return [x * (1 - 0.35 * t), y, spineZ(y) - 0.062]; }, (t) => 0.007 + 0.017 * Math.sin(Math.PI * Math.min(1, t * 0.8 + 0.12)) ** 1.2)), [0.06, 0.25, -0.12]);
    m("brachialis", [belly([[0.366, 0.67, 0.02], [0.386, 0.52, 0.03], [0.4, 0.35, -0.005]], 0.021)], [0.42, 0.5, 0.04]);
    m("brachiorad", [belly([[0.395, 0.5, 0.005], [0.435, 0.34, 0.034], [0.462, 0.12, 0.066], [0.468, -0.05, 0.068]], 0.0175, { min: 0.0035, k: 0.75, n: 700 })], [0.47, 0.3, 0.06]);
    const fan = (o, mid, ends, r) => ends.map((e, i) => belly([o, mid[i], [lerp(mid[i][0], e[0], 0.6), lerp(mid[i][1], e[1], 0.6), lerp(mid[i][2], e[2], 0.6)], e], r, { min: 0.003, k: 0.62, n: 560 }));
    m("fflex", fan([0.36, 0.408, -0.012], [[0.4, 0.27, 0.04], [0.393, 0.27, 0.022], [0.388, 0.27, 0.002], [0.39, 0.27, -0.022]], [[0.453, -0.07, 0.066], [0.442, -0.07, 0.05], [0.437, -0.07, 0.034], [0.437, -0.07, 0.014]], 0.0175), [0.37, 0.26, 0.03]);
    m("fext", fan([0.428, 0.415, -0.008], [[0.45, 0.28, 0.025], [0.455, 0.27, 0.005], [0.448, 0.27, -0.016], [0.43, 0.27, -0.032]], [[0.479, -0.07, 0.062], [0.477, -0.07, 0.048], [0.471, -0.07, 0.032], [0.46, -0.07, 0.012]], 0.0165), [0.49, 0.22, 0]);
    m("glutmed", strips(8, (k) => { const p = [[0.168, 0.03, 0.07], [0.185, 0.08, 0.0], [0.14, 0.085, -0.08]], a = k * 2, i = Math.min(1, Math.floor(a)); return [0, 1, 2].map((q) => lerp(p[i][q], p[i + 1][q], a - i)); }, (k) => [lerp(0.198, 0.185, k), -0.02, lerp(0.045, -0.055, k)], () => [0.19, -0.135, -0.006], 0.019, { min: 0.007 }), [0.22, 0.0, 0.03]);
    m("adductors", [belly([[0.022, -0.145, 0.066], [0.07, -0.23, 0.05], [0.145, -0.34, 0.012]], 0.021), belly([[0.02, -0.165, 0.058], [0.075, -0.34, 0.035], [0.148, -0.55, 0.012]], 0.027, { n: 600 }), belly([[0.05, -0.205, 0.0], [0.085, -0.42, 0.0], [0.11, -0.845, -0.002]], 0.032, { n: 800, k: 0.8 }), belly([[0.016, -0.18, 0.05], [0.058, -0.5, 0.01], [0.085, -0.88, -0.012], [0.108, -0.955, 0.018]], 0.0155, { n: 900, min: 0.005 })], [0.05, -0.4, 0.06]);
    m("sartorius", [belly([[0.165, 0.015, 0.08], [0.152, -0.2, 0.112], [0.1, -0.45, 0.092], [0.068, -0.7, 0.03], [0.075, -0.88, -0.004], [0.108, -0.955, 0.026]], 0.0125, { min: 0.0055, n: 1400 })], [0.1, -0.5, 0.11]);
    m("soleus", [belly([[0.15, -0.955, -0.03], [0.15, -1.12, -0.045], [0.133, -1.34, -0.054]], 0.034, { n: 900 }), belly([[0.118, -0.98, -0.025], [0.112, -1.14, -0.042], [0.13, -1.34, -0.054]], 0.031, { n: 900 })], [0.18, -1.2, -0.06]);
    m("tendons", [pipe([[0.129, -1.2, -0.064], [0.13, -1.35, -0.06], [0.132, -1.455, -0.078]], 0.013, 0.0095, 700), pipe([[0.132, -0.8, 0.052], [0.132, -0.838, 0.05]], 0.016, 0.014, 200), pipe([[0.132, -0.885, 0.045], [0.127, -0.95, 0.036]], 0.0115, 0.01, 260), pipe([[0.162, 0.018, 0.08], [0.095, -0.06, 0.086], [0.018, -0.13, 0.08]], 0.0048, 0.0048, 400), pipe([[0.195, -0.02, 0.03], [0.21, -0.35, 0.01], [0.19, -0.7, 0.012], [0.163, -0.915, 0.016]], 0.0075, 0.006, 1100), pipe([[0.408, 0.415, 0.032], [0.412, 0.35, 0.012]], 0.0055, 0.0045, 160)], [0.15, -1.36, -0.08], { fibre: 1, relief: 0.2, scale: 60 });
  }

  /* Digestive */
  {
    add("gut", "tongue", ellipsoidSurface(2600, [0, 1.36, 0.1], [0.068, 0.045, 0.13], { noise: 0.012, warp: (p) => [p[0], p[1] - 0.25 * Math.max(0, 0.07 - p[2]) - 0.012 * Math.exp(-((p[0] / 0.012) ** 2)), p[2]] }), { labelAt: [0, 1.43, 0.15], scale: 70 });
    const lob = (c, R, n, r) => { const g = []; for (let i = 0; i < n; i++) g.push(ellipsoidVolume(120, [c[0] + (rnd() - 0.5) * R[0], c[1] + (rnd() - 0.5) * R[1], c[2] + (rnd() - 0.5) * R[2]], [r, r * 1.1, r])); return merge(...g); };
    add("gut", "salivary", both(merge(lob([0.17, 1.39, 0.0], [0.05, 0.15, 0.08], 34, 0.021), pipe([[0.175, 1.41, 0.04], [0.16, 1.41, 0.13], [0.1, 1.4, 0.17]], 0.007, 0.005, 260), lob([0.105, 1.28, 0.07], [0.05, 0.05, 0.08], 22, 0.018), lob([0.05, 1.305, 0.14], [0.03, 0.022, 0.08], 14, 0.012))), { bilateral: true, labelAt: [0.22, 1.4, 0.02] });
    add("gut", "bileducts", merge(pipe([[-0.36, 0.36, 0.02], [-0.25, 0.32, 0.02], [-0.16, 0.27, 0.02]], 0.011, 0.015, 300), pipe([[0.05, 0.42, 0.04], [-0.06, 0.33, 0.03], [-0.16, 0.27, 0.02]], 0.01, 0.014, 300), pipe([[-0.16, 0.27, 0.02], [-0.15, 0.14, 0.0], [-0.12, -0.02, -0.06], [-0.15, -0.15, -0.03]], 0.018, 0.014, 600), pipe([[-0.245, 0.31, 0.17], [-0.2, 0.27, 0.1], [-0.155, 0.2, 0.01]], 0.015, 0.011, 400), pipe([[0.48, 0.115, -0.06], [0.2, -0.04, -0.035], [-0.02, -0.13, 0.04], [-0.15, -0.16, -0.02]], 0.006, 0.0095, 700)), { labelAt: [-0.1, 0.16, 0.06] });
    const rg = (y, R, r) => tube(600, (t) => [Math.cos(t * TAU) * R, y, -0.07 + (y + 1.06) * -0.1 + Math.sin(t * TAU) * R], () => r);
    add("gut", "analc", merge(pipe([[0, -1.04, -0.08], [0, -1.12, -0.065], [0, -1.22, -0.05]], 0.044, 0.034, 500), rg(-1.11, 0.047, 0.013), rg(-1.135, 0.047, 0.014), rg(-1.165, 0.058, 0.02), rg(-1.195, 0.056, 0.02)), { labelAt: [0.12, -1.16, -0.03] });
  }

  /* Eye and ear */
  {
    const R = 0.925, S = (x, y, r = R) => [x, y, -Math.sqrt(Math.max(0.02, r * r - x * x - y * y))], D = [0.27, 0.05];
    const red = [], blue = [];
    const arcs = [[[0.2, 0.28], [-0.1, 0.42], [-0.42, 0.38], [-0.68, 0.22]], [[0.2, -0.2], [-0.1, -0.36], [-0.42, -0.32], [-0.68, -0.14]], [[0.4, 0.3], [0.58, 0.48], [0.68, 0.56]], [[0.42, -0.2], [0.6, -0.38], [0.7, -0.5]]];
    for (const [list, dx, r] of [[red, 0, 0.0125], [blue, 0.045, 0.017]]) for (const a of arcs) {
      const pts = [D, ...a].map(([x, y], i) => S(x + (i ? dx : dx * 0.3), y + (i ? dx * Math.sign(y) : 0)));
      const c = crv(pts), on = (p, k = R) => { const l = Math.hypot(...p); return p.map((v) => (v / l) * k); };
      list.push(tube(600, (t) => on(c(t)), (t) => r * (1 - 0.6 * t)));
      for (let k = 1; k < 7; k++) { const t = 0.15 + k * 0.12, s = on(c(t)), n = on(c(Math.min(1, t + 0.03))), g = [n[0] - s[0], n[1] - s[1]], l = Math.hypot(...g) || 1, sd = k % 2 ? 1 : -1, q = 0.17 + 0.05 * (k % 3), e = [s[0] + ((-g[1] * sd + g[0] * 0.8) / l) * q, s[1] + ((g[0] * sd + g[1] * 0.8) / l) * q]; if (Math.hypot(e[0] + 0.2, e[1]) < 0.13 || Math.hypot(...e) > 0.8) continue; const b = crv([s, on([lerp(s[0], e[0], 0.5) + 0.02, lerp(s[1], e[1], 0.5), s[2]]), S(...e)]); list.push(tube(130, (u) => on(b(u)), (u) => r * 0.5 * (1 - 0.65 * u))); }
    }
    add("eye", "retvess", merge(tint(merge(...red), "#cf3a32"), tint(merge(...blue), "#5a3f86")), { labelAt: [-0.1, 0.45, -0.8], relief: 0.05 });
    add("eye", "schlemm", tube(1600, (t) => [0.6 * Math.cos(t * TAU), 0.6 * Math.sin(t * TAU), 0.775], (t) => 0.017 + 0.003 * Math.sin(t * 300)), { labelAt: [-0.5, -0.36, 0.82] });
    const lg = [];
    for (let i = 0; i < 34; i++) lg.push(ellipsoidVolume(160, [-0.72 + (rnd() - 0.5) * 0.36, 1.02 + (rnd() - 0.5) * 0.12, 0.42 + (rnd() - 0.5) * 0.26], [0.06, 0.055, 0.06]));
    for (let i = 0; i < 5; i++) lg.push(pipe([[-0.85 + i * 0.08, 0.98, 0.5], [-0.8 + i * 0.09, 0.85, 0.72]], 0.01, 0.007, 100));
    lg.push(pipe([[0.72, 0.09, 1.0], [0.88, 0.13, 0.95], [1.02, 0.04, 0.86]], 0.014, 0.016, 260), pipe([[0.72, -0.09, 1.0], [0.88, -0.11, 0.95], [1.02, 0.0, 0.86]], 0.014, 0.016, 260), pipe([[1.02, 0.14, 0.84], [1.04, -0.05, 0.84], [1.02, -0.35, 0.8], [0.98, -0.85, 0.72]], 0.055, 0.034, 700));
    add("eye", "lacrimal", merge(...lg), { labelAt: [-0.85, 1.2, 0.45] });

    const hc = [];
    for (let k = 0; k < 150; k++) { const t = k / 149, p = EAR.coc(t), a = t * 2.75 * TAU, w = 0.05 * (1 - 0.5 * t); for (const o of [-0.45, 0.05, 0.3, 0.55]) hc.push(p[0] + Math.cos(a) * w * o, p[1] + Math.sin(a) * w * o, p[2] + w * 0.98 * Math.sqrt(1 - o * o)); }
    add("ear", "corti", beads(hc, 0.0058, 5), { labelAt: [0.2, 0.12, 0.42] });
    add("ear", "memuscles", merge(belly([[0.12, -0.12, 0.5], [-0.14, 0.0, 0.3], [-0.36, 0.14, 0.13], [-0.52, 0.17, 0.01]], 0.03, { min: 0.008, n: 600, k: 0.8 }), belly([[-0.34, -0.04, -0.28], [-0.28, 0.04, -0.14], [-0.215, 0.1, -0.02]], 0.024, { min: 0.006, n: 400 })), { labelAt: [-0.15, -0.05, 0.36], fibre: 1 });
    add("ear", "facialn", merge(pipe([[1.0, 0.27, 0.02], [0.4, 0.26, 0.03], [0.06, 0.24, 0.08], [-0.02, 0.23, 0.13], [-0.1, 0.23, 0.02], [-0.25, 0.22, -0.12], [-0.36, 0.1, -0.2], [-0.38, -0.3, -0.2], [-0.42, -0.75, -0.12]], 0.03, 0.026, 1800), ball([-0.02, 0.23, 0.13], 0.045), pipe([[-0.38, -0.2, -0.2], [-0.5, 0.0, -0.12], [-0.5, 0.2, 0.02], [-0.4, 0.05, 0.22], [-0.3, -0.25, 0.4]], 0.008, 0.006, 600)), { labelAt: [-0.48, -0.55, -0.15] });
  }

  /* Endocrine and reproductive */
  {
    add("endo", "pineal2", ellipsoidVolume(260, [0, 1.285, -0.045], [0.011, 0.01, 0.015]), { labelAt: [0.03, 1.31, -0.06] });
    add("endo", "kidneyendo", both(ellipsoidSurface(2600, [0.12, 0.2, -0.07], [0.042, 0.078, 0.034], { warp: (p) => [p[0] + (p[0] < 0.11 ? 0.016 * Math.exp(-(((p[1] - 0.2) / 0.026) ** 2)) : 0), p[1], p[2]] })), { bilateral: true, labelAt: [0.17, 0.18, -0.05] });
    const xf = -0.65, xm = 0.75;
    add("repro", "endometrium", ellipsoidSurface(6000, [xf, 0.14, 0], [0.085, 0.15, 0.032], { noise: 0.035, warp: (p) => [xf + (p[0] - xf) * (0.25 + 0.9 * clamp01((p[1] + 0.02) / 0.28)), p[1], p[2]] }), { labelAt: [xf, 0.16, 0.06] });
    const fim = [], fol = [];
    for (const s of [1, -1]) {
      for (let k = 0; k < 11; k++) { const a = (k / 11) * TAU, b = [xf + s * 0.45, 0.085, 0.04]; fim.push(pipe([b, [b[0] + Math.cos(a) * 0.035, 0.055, b[2] + Math.sin(a) * 0.035], [b[0] + Math.cos(a) * 0.05 - s * 0.02, 0.015 + 0.02 * Math.sin(k * 3), b[2] + Math.sin(a) * 0.05 - 0.015]], 0.0105, 0.004, 130)); }
      const c = [xf + s * 0.38, 0.06, -0.03];
      for (let k = 0; k < 13; k++) { const a = k * 2.4, y = 1 - (k + 0.5) / 6.5, q = Math.sqrt(1 - y * y), r = [0.008, 0.011, 0.015, 0.02][k % 4]; fol.push(ball([c[0] + 0.052 * q * Math.cos(a), c[1] + 0.03 * y, c[2] + 0.03 * q * Math.sin(a)], r, 160)); }
    }
    add("repro", "fimbriae", merge(...fim), { labelAt: [xf + 0.54, 0.06, 0.08] });
    add("repro", "ofollicles", merge(...fol), { labelAt: [xf - 0.38, -0.02, 0.03], wet: 0.9 });
    const pam = [];
    for (const s of [1, -1]) {
      const c = crv([[xm + s * 0.07, -0.5, 0.07], [xm + s * 0.1, -0.38, 0.07], [xm + s * 0.15, -0.15, 0.07], [xm + s * 0.17, 0.05, 0.02]]);
      for (let k = 0; k < 6; k++) pam.push(tube(700, (t) => { const p = c(t), R = 0.026 * (1 - 0.65 * t), a = k * 1.05 + t * (k % 2 ? 11 : -9); return [p[0] + Math.cos(a) * R, p[1], p[2] + Math.sin(a) * R]; }, (t) => 0.0065 - 0.002 * t));
    }
    add("repro", "pampin", merge(...pam), { labelAt: [xm + 0.2, -0.3, 0.1] });
  }
}
