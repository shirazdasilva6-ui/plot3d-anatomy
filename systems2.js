// Bladder, skin, nerves and vessels: study cards, scenes, geometry and animations.
import * as THREE from "three";
import { rnd, clamp01, lerp, gridMesh, ellipsoidSurface, ellipsoidVolume, tube, beads, crv, line, merge, both, tint, humanBody } from "./tissue.js";

const V3 = THREE.Vector3;
const card = (name, latin, group, color, func, blood, clin, pearl, lesion) => ({ name, latin, group, color, func, blood, clin, pearl, lesion });

/* ================================================================
   Study cards
   ================================================================ */

export const INFO2 = {
  /* ---------------- Bladder ---------------- */
  bperit: card("Peritoneum over the dome", "Peritoneum", "wall", "#b0bec5",
    ["Covers only the superior surface of the bladder", "Reflects to the rectum (rectovesical pouch) or the uterus (vesicouterine pouch)"],
    "Superior vesical arteries.",
    ["Rupture of a full bladder at the dome → INTRAperitoneal urine → needs surgical repair", "Pelvic fracture tears the front or base → EXTRAperitoneal leak → usually catheter drainage"],
    "A full bladder lifts the peritoneum off the abdominal wall, so a suprapubic catheter can go in without entering the peritoneal cavity.",
    "Urine leaks into the peritoneal cavity → peritonitis, with raised urea and creatinine because the urine is reabsorbed."),
  detrusor: card("Detrusor muscle", "Musculus detrusor vesicae", "wall", "#e57373",
    ["Three interlacing layers of smooth muscle", "Relaxes to store (β3, sympathetic); contracts to empty (M3, parasympathetic)"],
    "Superior and inferior vesical arteries (vaginal artery in females), from the internal iliac.",
    ["Overactive bladder: urgency ± urge incontinence → antimuscarinics or mirabegron (β3 agonist)", "Chronic outflow obstruction (BPH) → hypertrophy, trabeculation and diverticula"],
    "Parasympathetic = Pee; Sympathetic = Store.",
    "Detrusor can't contract → painless retention with overflow incontinence (as in diabetic neuropathy or cauda equina syndrome)."),
  urothelium: card("Urothelium & rugae", "Epithelium transitionale", "wall", "#f8bbd0",
    ["Transitional epithelium with umbrella cells: stretches and stays watertight", "Folds (rugae) flatten as the bladder fills"],
    "Submucosal plexus from the vesical arteries.",
    ["Urothelial (transitional cell) carcinoma: PAINLESS haematuria in an older smoker", "Squamous cell carcinoma: linked to Schistosoma haematobium and chronic irritation"],
    "Painless visible haematuria is bladder cancer until proven otherwise → cystoscopy.",
    "The barrier fails → urine irritates the wall: pain, frequency and haematuria, as in haemorrhagic cystitis after cyclophosphamide."),
  trigone: card("Trigone", "Trigonum vesicae", "inside", "#ff8a65",
    ["Smooth triangle between the two ureteric openings and the internal urethral opening", "Stretch here strongly signals the need to void"],
    "Inferior vesical arteries.",
    ["Common site for bladder tumours and infection (trigonitis)", "Landmark for finding the ureteric openings at cystoscopy"],
    "Traditionally taught as mesodermal (mesonephric ducts), while the rest of the bladder comes from the endodermal urogenital sinus.",
    "Loss of the normal angle of the ureters → urine refluxes toward the kidneys."),
  uorif: card("Ureteric openings", "Ostia ureterum", "inside", "#ffd54f",
    ["The ureters enter obliquely through the wall, making a flap valve", "Bladder filling squeezes the tunnel shut, preventing reflux"],
    "Inferior vesical arteries.",
    ["Vesicoureteric reflux: short tunnel in children → repeated pyelonephritis and renal scarring", "Vesicoureteric junction: the narrowest point, where stones stick"],
    "Stones lodge at three sites: pelviureteric junction, pelvic brim, vesicoureteric junction.",
    "The valve fails → reflux with every void, ascending infection and scarred kidneys."),
  bureters: card("Distal ureters", "Ureteres (pars pelvica)", "inside", "#ffe082",
    ["Peristalsis pushes urine down in spurts, 1–5 times a minute", "Cross the common or external iliac vessels at the pelvic brim"],
    "Vesical and internal iliac branches (distal); renal and gonadal arteries higher up.",
    ["Can be injured at hysterectomy, where the uterine artery crosses over it", "Colicky loin-to-groin pain with a stone"],
    "'Water under the bridge': the ureter passes under the uterine artery (or vas deferens).",
    "Blocked ureter → hydronephrosis; if both (or a single kidney) are blocked → post-renal acute kidney injury."),
  intsph: card("Internal urethral sphincter", "M. sphincter urethrae internus", "outlet", "#ba68c8",
    ["Smooth muscle at the bladder neck: involuntary", "Closed by sympathetic α1 tone (L1–L2); well developed in males, preventing retrograde ejaculation"],
    "Inferior vesical artery.",
    ["α1 blockers (tamsulosin) relax it to help voiding in BPH", "Prostate surgery can weaken it → retrograde ejaculation"],
    "Internal = Involuntary.",
    "The bladder neck stays open → retrograde ejaculation and reliance on the external sphincter."),
  extsph: card("External urethral sphincter", "M. sphincter urethrae externus", "outlet", "#9575cd",
    ["Skeletal muscle under VOLUNTARY control", "Pudendal nerve (S2–S4), from Onuf's nucleus"],
    "Internal pudendal artery.",
    ["Stress incontinence: weak sphincter or pelvic floor after childbirth → leaks on coughing", "Detrusor–sphincter dyssynergia after suprasacral spinal cord injury"],
    "'S2, 3, 4 keeps the pee off the floor.'",
    "No voluntary hold → leakage whenever the detrusor contracts or abdominal pressure rises."),
  burethra: card("Urethra (prostatic & membranous)", "Urethra masculina", "outlet", "#fff176",
    ["Male urethra: prostatic, membranous, then spongy part (~20 cm in total)", "Female urethra: only ~4 cm, so infections climb more easily"],
    "Inferior vesical, middle rectal and internal pudendal branches.",
    ["Blood at the meatus after pelvic trauma → do NOT catheterise; get a retrograde urethrogram first", "Posterior urethral valves: the commonest cause of bladder outflow obstruction in newborn boys"],
    "The membranous part is the least distensible, and pelvic fractures tend to injure the urethra here.",
    "Blocked outlet → acute painful retention, then back-pressure on both kidneys."),
  bprostate: card("Prostate", "Prostata", "around", "#a1887f",
    ["Surrounds the first part of the male urethra just below the bladder", "The transition zone enlarges with age (BPH); the peripheral zone is where most cancers start"],
    "Inferior vesical artery.",
    ["BPH: hesitancy, weak stream, nocturia, retention", "Cancer: often silent; spreads to the lumbar spine through the vertebral venous plexus"],
    "Transition zone = trouble peeing; peripheral zone = palpable cancer.",
    "Its secretions are lost → lower semen volume; surgical removal risks incontinence and erectile dysfunction."),
  levator: card("Pelvic floor (levator ani)", "M. levator ani", "around", "#8d3b34",
    ["Sling of skeletal muscle that holds up the bladder, uterus and rectum", "Puborectalis keeps the anorectal angle"],
    "Inferior gluteal, inferior vesical and internal pudendal arteries.",
    ["Childbirth injury → prolapse (cystocele, rectocele) and stress incontinence", "Pelvic floor exercises are first-line for stress incontinence"],
    "Nerve supply: direct S3–S4 branches and the pudendal nerve.",
    "Support is lost → pelvic organ prolapse with urinary and faecal leakage."),
  urachus: card("Median umbilical ligament (urachus)", "Lig. umbilicale medianum", "around", "#d7ccc8",
    ["Fibrous remnant of the fetal allantois, running from the bladder apex to the umbilicus"],
    "Small branches of the superior vesical arteries.",
    ["Patent urachus: urine leaks from the umbilicus of a newborn", "Urachal cyst; adenocarcinoma at the bladder dome"],
    "MeDIAN = urachus; meDIAL = obliterated umbilical arteries; lateral = inferior epigastric vessels.",
    "Nothing happens in an adult: it is only a remnant."),
  vesicala: card("Vesical arteries", "Aa. vesicales", "supply", "#ff5a6e",
    ["Superior vesical arteries supply the dome", "Inferior vesical (male) or vaginal (female) arteries supply the base and neck"],
    "Anterior division of the internal iliac artery.",
    ["Embolised for uncontrollable bladder bleeding", "Venous drainage links to the vertebral plexus → a route for bony metastases"],
    "The superior vesical artery comes off the still-open part of the fetal umbilical artery.",
    "Good collaterals protect the bladder; if all fail, the wall becomes ischaemic."),
  pelvicn: card("Pelvic, hypogastric & pudendal nerves", "Plexus hypogastricus inferior", "supply", "#ffee58",
    ["Pelvic splanchnics S2–S4: parasympathetic → contract the detrusor", "Hypogastric nerves T11–L2: sympathetic → store · Pudendal S2–S4: somatic → external sphincter"],
    "Internal iliac branches.",
    ["Cauda equina syndrome: retention, saddle anaesthesia → emergency MRI and decompression", "Injury above the sacral cord → spastic, overactive bladder"],
    "The pontine micturition centre coordinates voiding; the frontal lobe decides whether it's socially acceptable.",
    "Flaccid, insensate bladder: it overfills, then dribbles (overflow incontinence)."),
  urine: card("Urine", "Urina", "inside", "#ffeb3b",
    ["First urge at ~150–200 mL; comfortable capacity ~400–500 mL", "Normal output is about 0.5–1 mL/kg/h or more"],
    "Filtered from plasma by the kidneys.",
    ["Oliguria: < 400–500 mL/day in adults", "A post-void residual above ~100–200 mL suggests poor emptying"],
    "Nitrites and leucocyte esterase on a dipstick point toward a bacterial UTI.",
    "No urine reaching the bladder = anuria: think bilateral obstruction, shock or kidney failure."),

  /* ---------------- Skin ---------------- */
  corneum: card("Stratum corneum", "Stratum corneum", "epi", "#ffe0b2",
    ["Dead, flattened, keratin-filled cells in a lipid 'brick and mortar' wall", "The main barrier against water loss and microbes; thickest on palms and soles"],
    "None: the epidermis is avascular and feeds by diffusion from the dermis.",
    ["Psoriasis: thick scale with retained nuclei (parakeratosis)", "Large burns destroy it → huge fluid loss, hypothermia and infection"],
    "Layers deep → superficial: Basale, Spinosum, Granulosum, Lucidum, Corneum ('British and Spanish Grannies Love Cornflakes').",
    "The barrier is gone → rapid water loss, infection and heat loss, as in extensive burns."),
  granspin: card("Stratum granulosum & spinosum", "Stratum granulosum et spinosum", "epi", "#ffb38a",
    ["Spinosum: keratinocytes joined by desmosomes; home of Langerhans (antigen-presenting) cells", "Granulosum: keratohyalin granules and lamellar bodies that waterproof the skin"],
    "Diffusion from the dermal papillae.",
    ["Pemphigus vulgaris: antibodies to desmoglein → flaccid blisters, Nikolsky positive", "Eczema: spongiosis (fluid between the keratinocytes)"],
    "VulgariS = Superficial, flaccid and Severe; pemphigoiD = Deep, tense blisters.",
    "Cells fall apart → flaccid blisters and raw erosions."),
  basale: card("Stratum basale & melanocytes", "Stratum basale", "epi", "#b5651d",
    ["Stem cells that renew the epidermis about every 4 weeks", "Melanocytes pass melanin to keratinocytes; Merkel cells sense light touch"],
    "Diffusion from the capillary loops just beneath.",
    ["Basal cell carcinoma: pearly, rolled edge, telangiectasia; rarely metastasises", "Melanoma: ABCDE rule; Breslow DEPTH is the key prognostic factor"],
    "Skin colour depends on melanin type and melanosome handling, not on how many melanocytes there are.",
    "No renewal → the epidermis sloughs; loss of melanocytes alone gives white patches (vitiligo)."),
  papderm: card("Papillary dermis", "Stratum papillare", "derm", "#f3a7a0",
    ["Loose connective tissue whose papillae interlock with the epidermis (rete ridges)", "Carries capillary loops and Meissner corpuscles"],
    "Subpapillary (superficial) plexus.",
    ["Bullous pemphigoid: antibodies to hemidesmosomes → tense subepidermal blisters", "Lichen planus: purple, polygonal, pruritic papules at the dermo-epidermal junction"],
    "Auspitz sign in psoriasis: scraping the scale exposes capillaries in tall dermal papillae → pinpoint bleeding.",
    "The epidermis loses its anchor and its food supply → it blisters off."),
  retderm: card("Reticular dermis", "Stratum reticulare", "derm", "#e08a80",
    ["Dense irregular collagen (mainly type I) and elastin: strength and recoil", "Holds the follicles, glands and nerves"],
    "Deep dermal plexus at the junction with the subcutis.",
    ["Ehlers–Danlos: faulty collagen → stretchy skin, hypermobile joints", "Keloid: excess collagen growing beyond the wound edge"],
    "Incisions along Langer's lines heal with finer scars.",
    "Skin loses its strength: it tears easily, and deep burns here heal only from the edges or by grafting."),
  hypoderm: card("Hypodermis (subcutaneous fat)", "Tela subcutanea", "derm", "#ffe27a",
    ["Fat lobules and septa: insulation, padding and energy store", "Adipocytes also release leptin and oestrogen"],
    "Perforating arteries from deeper muscles.",
    ["Subcutaneous injections (insulin, heparin) go here", "Cellulitis involves the deep dermis and this layer; erythema nodosum is a septal panniculitis"],
    "Necrotising fasciitis: pain out of proportion to the skin findings → emergency debridement.",
    "Poor insulation and padding → cold intolerance and pressure sores."),
  hairshaft: card("Hair shaft", "Scapus pili", "append", "#5d4037",
    ["Dead keratin: cuticle, cortex and medulla", "Traps warm air and acts as a touch lever"],
    "None (dead tissue).",
    ["Alopecia areata: patchy loss with 'exclamation mark' hairs", "Lanugo in severe anorexia nervosa"],
    "Growth cycle: Anagen (grows), Catagen (stops), Telogen (rests, then falls).",
    "Less insulation, sun protection and touch warning."),
  follicle: card("Hair follicle & bulb", "Folliculus pili", "append", "#c08457",
    ["The matrix of the bulb divides rapidly to make hair; the dermal papilla feeds it", "The bulge holds stem cells that also repair the epidermis"],
    "Capillaries of the dermal papilla.",
    ["Chemotherapy hits the dividing matrix → anagen effluvium", "Folliculitis and boils: usually Staphylococcus aureus"],
    "Superficial burns regrow skin from surviving follicles.",
    "No new hair, and slower healing because stem cells are lost."),
  sebaceous: card("Sebaceous gland", "Glandula sebacea", "append", "#ffd166",
    ["Holocrine: whole cells burst to release sebum into the follicle", "Driven by androgens"],
    "Dermal plexus.",
    ["Acne vulgaris: blocked follicle + sebum + Cutibacterium acnes + inflammation", "Isotretinoin shrinks the glands; strictly avoid in pregnancy (teratogenic)"],
    "Sebaceous = holocrine; eccrine sweat = merocrine.",
    "Dry, cracked skin and hair."),
  arrector: card("Arrector pili", "M. arrector pili", "append", "#c62828",
    ["Smooth muscle that stands the hair up ('goosebumps')", "Sympathetic, noradrenaline on α1 receptors"],
    "Dermal plexus.",
    ["Piloerection is a classic sign of opioid withdrawal ('cold turkey')"],
    "Sympathetic to hair = noradrenaline; sympathetic to sweat glands = ACETYLCHOLINE.",
    "No goosebumps. Little effect on a human."),
  sweat: card("Eccrine sweat gland", "Glandula sudorifera merocrina", "append", "#4fc3f7",
    ["Coiled gland with a duct opening at a pore; cools by evaporation", "Sympathetic but CHOLINERGIC (M3)"],
    "Rich capillary net around the coil.",
    ["Cystic fibrosis: the duct can't reabsorb Cl⁻ → salty sweat (chloride ≥ 60 mmol/L)", "Heat stroke: core temperature > 40 °C with confusion"],
    "Anticholinergic overdose: 'dry as a bone', because sweating stops.",
    "No sweating (anhidrosis) → dangerous overheating in the heat."),
  meissner: card("Meissner corpuscle", "Corpusculum tactus", "sense", "#69f0ae",
    ["Light touch and flutter; rapidly adapting", "Sits in dermal papillae, densest in fingertips and lips"],
    "Papillary capillaries.",
    ["Two-point discrimination tests the dense innervation of the fingertips", "Lost early in some neuropathies"],
    "Meissner = near the surface; Pacinian = deep.",
    "Fingertips lose light touch and grip control."),
  pacinian: card("Pacinian corpuscle", "Corpusculum lamellosum", "sense", "#40c4ff",
    ["Deep pressure and vibration (best at ~250 Hz); very rapidly adapting", "Onion-like layers filter out steady pressure"],
    "Deep dermal and subcutaneous vessels.",
    ["Vibration sense is an early loss in diabetic neuropathy", "Tested with a 128 Hz tuning fork"],
    "Travels in the dorsal columns with proprioception.",
    "Vibration sense is lost."),
  freeend: card("Free nerve endings", "Terminationes nervosae liberae", "sense", "#ffee58",
    ["Pain, temperature and itch", "Aδ fibres: fast, sharp pain · C fibres: slow, burning pain"],
    "Dermal plexus.",
    ["Capsaicin cream depletes substance P through TRPV1 receptors", "Full-thickness burns are often painless at the centre, because the endings are destroyed"],
    "Signals cross the cord early and rise in the spinothalamic tract.",
    "Painless injuries and ulcers, as in leprosy or a diabetic foot."),
  dermvess: card("Dermal arterioles, capillaries & veins", "Plexus cutaneus", "supply", "#ff5a6e",
    ["Two plexuses (deep and subpapillary), with capillary loops in the papillae", "Arteriovenous anastomoses open in heat and close in cold"],
    "Perforating branches of regional arteries.",
    ["Purpura doesn't blanch: in an unwell child think meningococcal sepsis", "Urticaria: histamine leaks plasma into the dermis"],
    "Skin blood flow can go from almost 0 to ~6–8 L/min in extreme heat.",
    "Skin turns pale, then black: necrosis, as in pressure ulcers and severe frostbite."),

  /* ---------------- Nerves ---------------- */
  ncns: card("Brain & spinal cord", "Systema nervosum centrale", "cns", "#ffccbc",
    ["The central nervous system: everything else here is peripheral", "The adult cord ends at about L1–L2 (conus medullaris)"],
    "31 pairs of spinal nerves: 8 C, 12 T, 5 L, 5 S, 1 Co.",
    ["Upper motor neuron signs: spasticity, brisk reflexes, upgoing plantar", "Lumbar puncture goes in at L3–L4 or L4–L5, below the cord"],
    "To keep the cord alive, keep the needle between L3 and L5.",
    "Cord cut: paralysis and numbness below the level; above C3–C5, breathing stops too."),
  caudaeq: card("Cauda equina", "Cauda equina", "cns", "#ffab91",
    ["Bundle of lumbar and sacral roots hanging below the conus", "Lower motor neurons to the legs, bladder and bowel"],
    "L2–S5 and the coccygeal roots.",
    ["Cauda equina syndrome: bilateral sciatica, saddle numbness, urinary retention", "Emergency MRI and decompression"],
    "Cauda equina = LMN signs, often asymmetrical; conus lesions are sudden and symmetrical.",
    "Flaccid leg weakness, saddle anaesthesia, retention and loss of anal tone."),
  phrenicn: card("Phrenic nerve", "N. phrenicus", "trunk", "#80d8ff",
    ["Only motor supply to the diaphragm", "Sensation from the central diaphragm, pericardium and mediastinal pleura"],
    "C3, C4, C5.",
    ["Palsy: raised hemidiaphragm on chest X-ray", "Diaphragm irritation is felt at the shoulder tip (C4)"],
    "'C3, 4, 5 keeps the diaphragm alive.'",
    "That half of the diaphragm is paralysed and moves up on inspiration; both sides → ventilatory failure."),
  vagusn: card("Vagus & recurrent laryngeal nerves", "N. vagus (CN X)", "trunk", "#b2ff59",
    ["Parasympathetic to the heart, lungs and gut as far as the splenic flexure", "Recurrent laryngeal: all intrinsic laryngeal muscles except cricothyroid"],
    "Medulla: nucleus ambiguus, dorsal motor nucleus, solitary nucleus.",
    ["Hoarse voice after thyroid surgery or with a left hilar lung cancer", "Vagal manoeuvres slow a supraventricular tachycardia"],
    "The LEFT recurrent nerve loops under the aortic arch; the right under the subclavian artery.",
    "One side: hoarseness and weak cough, uvula deviates AWAY. Both sides: airway obstruction."),
  sympch: card("Sympathetic chain", "Truncus sympathicus", "trunk", "#ff80ab",
    ["'Fight or flight': faster heart, dilated pupils, sweating, vasoconstriction", "Paired ganglia beside the spine from neck to coccyx"],
    "T1–L2 (thoracolumbar outflow).",
    ["Horner syndrome: ptosis, miosis, anhidrosis (e.g. Pancoast tumour)", "Neurogenic shock: low BP WITH a slow pulse and warm skin"],
    "Preganglionic fibres release acetylcholine, and so do the postganglionic fibres to sweat glands.",
    "Vessels dilate and the heart can't speed up → postural hypotension or neurogenic shock."),
  intercostaln: card("Intercostal nerves", "Nn. intercostales", "trunk", "#ffd740",
    ["Motor to the intercostal and abdominal wall muscles; sensation in strips (dermatomes)"],
    "Ventral rami of T1–T11 (T12 is subcostal).",
    ["Shingles: painful blisters in one dermatome", "Chest drains go just ABOVE a rib, to miss the bundle"],
    "From above down in the costal groove: Vein, Artery, Nerve (VAN). T4 = nipple, T10 = umbilicus.",
    "A numb strip of skin and a weak segment of chest or abdominal wall."),
  brachialp: card("Brachial plexus", "Plexus brachialis", "upper", "#ffab40",
    ["Roots → trunks → divisions → cords → branches", "Supplies the whole upper limb"],
    "C5, C6, C7, C8, T1.",
    ["Erb palsy (C5–C6): 'waiter's tip' arm after shoulder dystocia", "Klumpke palsy (C8–T1): claw hand ± Horner syndrome"],
    "'Really Tired? Drink Coffee Black' = Roots, Trunks, Divisions, Cords, Branches.",
    "A flail, numb arm."),
  axillaryn: card("Axillary nerve", "N. axillaris", "upper", "#ff7043",
    ["Motor: deltoid and teres minor", "Sensation: 'regimental badge' patch over the lateral shoulder"],
    "C5–C6 (posterior cord).",
    ["Injured by anterior shoulder dislocation and surgical neck fractures of the humerus"],
    "Test the badge patch BEFORE and after reducing a shoulder.",
    "Can't abduct the arm past ~15°; the deltoid wastes and the badge patch is numb."),
  musculocut: card("Musculocutaneous nerve", "N. musculocutaneus", "upper", "#ffca28",
    ["Motor: biceps, brachialis, coracobrachialis", "Sensation: lateral forearm"],
    "C5–C7 (lateral cord).",
    ["Rarely injured on its own; can be hurt in axillary wounds"],
    "'BBC' nerve: Biceps, Brachialis, Coracobrachialis.",
    "Weak elbow flexion and supination; biceps jerk lost."),
  mediann: card("Median nerve", "N. medianus", "upper", "#00e676",
    ["Motor: most forearm flexors; in the hand, LOAF (lateral 2 lumbricals, Opponens, Abductor and Flexor pollicis brevis)", "Sensation: palmar side of the lateral 3½ digits"],
    "C5–T1 (lateral and medial cords).",
    ["Carpal tunnel syndrome: night-time tingling, thenar wasting, Tinel and Phalen positive", "Supracondylar fracture: can't make an 'OK' sign (anterior interosseous branch)"],
    "The palm is spared in carpal tunnel syndrome: its branch passes above the tunnel.",
    "Weak thumb opposition, 'hand of benediction' when making a fist, and numb lateral fingers."),
  ulnarn: card("Ulnar nerve", "N. ulnaris", "upper", "#18ffff",
    ["Motor: most intrinsic hand muscles, flexor carpi ulnaris, medial half of FDP", "Sensation: medial 1½ digits"],
    "C8–T1 (medial cord).",
    ["Cubital tunnel at the medial epicondyle ('funny bone')", "Froment sign: thumb IP joint flexes when gripping paper"],
    "Ulnar paradox: a lesion at the wrist claws the hand MORE than one at the elbow.",
    "Claw of the ring and little fingers, weak finger spreading and a numb little finger."),
  radialn: card("Radial nerve", "N. radialis", "upper", "#ff5252",
    ["Motor: ALL extensors of the arm and forearm", "Sensation: first dorsal web space"],
    "C5–T1 (posterior cord).",
    ["Mid-shaft humeral fracture (spiral groove) → wrist drop", "'Saturday night palsy': compression in the axilla or arm"],
    "Spiral groove lesions usually spare the triceps, whose branches leave higher up.",
    "Wrist drop and weak grip, with numbness over the first dorsal web space."),
  lumbosacral: card("Lumbosacral plexus", "Plexus lumbosacralis", "lower", "#ce93d8",
    ["Lumbar part inside psoas; sacral part on piriformis", "Supplies the lower limb, pelvis and perineum"],
    "L1–L4 (lumbar) and L4–S4 (sacral).",
    ["Psoas haematoma in anticoagulated patients → femoral palsy", "Fetal head can compress it during labour"],
    "The lumbosacral trunk (L4–L5) joins the two parts.",
    "Weakness and numbness of the whole leg."),
  femoraln: card("Femoral & saphenous nerves", "N. femoralis", "lower", "#69f0ae",
    ["Motor: quadriceps, sartorius, iliacus (hip flexion, knee extension)", "Sensation: anterior thigh; medial leg (saphenous)"],
    "L2–L4.",
    ["Injured by pelvic surgery, psoas bleeding or groin procedures", "Saphenous nerve can be damaged in vein harvesting"],
    "At the groin from lateral to medial: Nerve, Artery, Vein, Empty space, Lymphatics (NAVEL).",
    "The knee buckles, the knee jerk is absent and the front of the thigh is numb."),
  obturatorn: card("Obturator nerve", "N. obturatorius", "lower", "#a5d6a7",
    ["Motor: thigh adductors", "Sensation: small patch on the medial thigh"],
    "L2–L4.",
    ["Injured in pelvic lymph node dissection", "Hip disease may be felt at the knee through it"],
    "Leaves the pelvis through the obturator canal.",
    "Weak thigh adduction; the leg swings outward when walking."),
  sciaticn: card("Sciatic nerve", "N. ischiadicus", "lower", "#ffe066",
    ["The thickest nerve in the body: tibial and common fibular parts in one sheath", "Motor: hamstrings and everything below the knee"],
    "L4–S3.",
    ["Sciatica: L5 or S1 root pressed by a disc; straight leg raise positive", "Injured by posterior hip dislocation or a badly placed buttock injection"],
    "Inject in the upper OUTER quadrant of the buttock, or better the ventrogluteal site.",
    "Foot drop, weak knee flexion, and numbness below the knee except the medial side."),
  tibialn: card("Tibial nerve", "N. tibialis", "lower", "#ffb74d",
    ["Motor: calf and sole (plantarflexion, inversion, toe flexion)", "Sensation: sole of the foot"],
    "L4–S3.",
    ["Tarsal tunnel syndrome behind the medial malleolus", "Ankle jerk tests S1"],
    "TIP: Tibial Inverts and Plantarflexes; if injured you can't stand on TIPtoes.",
    "Can't stand on tiptoe; the sole is numb and at risk of ulcers."),
  fibularn: card("Common fibular (peroneal) nerve", "N. fibularis communis", "lower", "#4dd0e1",
    ["Deep branch: dorsiflexion, first web space · Superficial branch: eversion, dorsum of the foot"],
    "L4–S2.",
    ["Winds round the NECK of the fibula: crushed by plaster casts, fractures or leg crossing", "L5 radiculopathy also gives foot drop, but weakens inversion too"],
    "PED: Peroneal Everts and Dorsiflexes; if injured, foot dropPED.",
    "Foot drop with a high-stepping gait and a numb dorsum of the foot."),
  suraln: card("Sural nerve", "N. suralis", "lower", "#90caf9",
    ["Purely sensory: posterolateral calf and lateral foot"],
    "S1–S2 (tibial and common fibular contributions).",
    ["Used for nerve grafts and biopsies, because losing it costs little"],
    "Runs with the small saphenous vein behind the lateral malleolus.",
    "Only a numb strip along the lateral foot."),
  pudendaln: card("Pudendal nerve", "N. pudendus", "lower", "#f48fb1",
    ["Motor: external urethral and anal sphincters, perineal muscles", "Sensation: perineum and external genitalia"],
    "S2–S4.",
    ["Pudendal nerve block at the ischial spine during childbirth", "Stretch injury in labour → incontinence"],
    "Leaves by the greater sciatic foramen, re-enters by the lesser.",
    "Loss of voluntary control of urine and stool, with perineal numbness."),

  /* ---------------- Vessels ---------------- */
  vheart: card("Heart", "Cor", "central", "#ef5350",
    ["Two pumps in series: right side to the lungs, left side to the body", "Cardiac output ≈ 5 L/min at rest"],
    "Cardiac output = heart rate × stroke volume.",
    ["Cardiogenic shock: cold, clammy, raised JVP", "Open the heart scene for its chambers, valves and ECG"],
    "Mean arterial pressure ≈ diastolic + ⅓ of the pulse pressure.",
    "Output falls to zero: unconscious within seconds, brain injury within minutes."),
  vaorta: card("Aorta", "Aorta", "central", "#ff5252",
    ["Elastic recoil keeps blood moving in diastole (Windkessel effect)", "Enters the abdomen at T12 and splits at L4"],
    "Supplies the whole systemic circulation.",
    ["Dissection: sudden tearing chest pain to the back, unequal arm pressures", "Abdominal aneurysm: > 3 cm; repair usually considered at ≥ 5.5 cm in men"],
    "Diaphragm openings: IVC T8, oesophagus T10, aorta T12 ('I 8 10 Eggs At 12').",
    "Rupture → massive internal bleeding and collapse within minutes."),
  vpulm: card("Pulmonary trunk & arteries", "Truncus pulmonalis", "central", "#7986cb",
    ["Carry DEOXYGENATED blood to the lungs at low pressure (~25/10 mmHg)"],
    "Supplies the alveolar capillaries for gas exchange.",
    ["Pulmonary embolism: sudden breathlessness, pleuritic pain, tachycardia", "Pulmonary hypertension → right heart failure (cor pulmonale)"],
    "Pulmonary arteries and umbilical arteries are the arteries that carry deoxygenated blood.",
    "Blocked by a large clot → acute right heart strain, hypoxia and obstructive shock."),
  carotids: card("Carotid arteries", "Aa. carotides", "artneck", "#ff6e6e",
    ["Common carotid splits at about C4 (upper border of the thyroid cartilage)", "Internal → brain and eye, no branches in the neck · External → face and scalp"],
    "Supplies the anterior circulation of the brain, the face and the neck.",
    ["Stenosis: TIA, amaurosis fugax → endarterectomy if symptomatic and severe", "Carotid massage slows the heart through the baroreceptor reflex"],
    "Carotid sinus = pressure (CN IX); carotid body = O₂, CO₂ and pH.",
    "Anterior-circulation stroke: opposite-side weakness and, on the dominant side, aphasia."),
  vertebrala: card("Vertebral & basilar arteries", "Aa. vertebrales", "artneck", "#ff8a80",
    ["Climb through the transverse foramina of C6–C1 and join as the basilar artery"],
    "Supplies the brainstem, cerebellum and occipital lobes.",
    ["Dissection after neck trauma: neck pain, then vertigo and ataxia", "Subclavian steal: arm exercise draws blood backward down the vertebral artery"],
    "Posterior circulation signs: the '5 Ds': Dizziness, Diplopia, Dysarthria, Dysphagia, Drop attacks.",
    "Brainstem and cerebellar stroke; basilar occlusion can cause locked-in syndrome."),
  brachiala: card("Subclavian, axillary & brachial arteries", "A. brachialis", "artupper", "#ff7043",
    ["One vessel, three names: changes at the first rib and at teres major", "Brachial artery: blood pressure is measured here"],
    "Supplies the upper limb, plus the internal thoracic and vertebral branches.",
    ["Supracondylar fracture can kink it → forearm ischaemia (Volkmann contracture)", "Internal thoracic artery is used for coronary bypass"],
    "At the elbow from lateral to medial: biceps Tendon, brachial Artery, Median nerve (TAN).",
    "A cold, pale, pulseless, painful arm."),
  radulna: card("Radial & ulnar arteries, palmar arches", "Aa. radialis et ulnaris", "artupper", "#ff8f66",
    ["Radial: the pulse at the wrist · Ulnar: main feeder of the superficial palmar arch", "The arches link the two, so one can cover for the other"],
    "Supplies the forearm, hand and fingers.",
    ["Allen test checks the ulnar supply before radial artery puncture", "Radial access is preferred for coronary angiography"],
    "Scaphoid blood enters at its distal end, so a waist fracture risks necrosis of the proximal pole.",
    "One artery: usually fine thanks to the arches. Both: an ischaemic hand."),
  coeliac: card("Coeliac trunk", "Truncus coeliacus", "artabdo", "#ffab40",
    ["Leaves the aorta at T12–L1", "Three branches: left gastric, splenic, common hepatic"],
    "Supplies the foregut: stomach, liver, spleen, upper duodenum and pancreas.",
    ["Posterior duodenal ulcer erodes the gastroduodenal artery → haematemesis", "Splenic artery aneurysm can rupture in pregnancy"],
    "Foregut = coeliac; midgut = SMA; hindgut = IMA.",
    "Rarely catastrophic because the SMA backs it up; otherwise liver and stomach ischaemia."),
  vsma: card("Superior mesenteric artery", "A. mesenterica superior", "artabdo", "#ffca28",
    ["Leaves the aorta at L1, in front of the left renal vein and third part of the duodenum"],
    "Supplies the midgut: distal duodenum to the proximal two-thirds of the transverse colon.",
    ["Acute mesenteric ischaemia: severe pain with a soft abdomen, often atrial fibrillation, raised lactate", "Nutcracker: SMA and aorta squeeze the left renal vein"],
    "Pain out of proportion to the examination = mesenteric ischaemia.",
    "Midgut infarction: dead bowel, sepsis and high mortality."),
  vima: card("Inferior mesenteric artery", "A. mesenterica inferior", "artabdo", "#ffd54f",
    ["Leaves the aorta at L3", "Ends as the superior rectal artery"],
    "Supplies the hindgut: distal third of the transverse colon to the upper rectum.",
    ["Ischaemic colitis at the splenic flexure (watershed): cramps then bloody diarrhoea", "Often sacrificed in aortic aneurysm repair"],
    "Marginal artery of Drummond links SMA and IMA.",
    "Usually covered by collaterals; if not, left-sided ischaemic colitis."),
  vrenal: card("Renal arteries", "Aa. renales", "artabdo", "#ff8a65",
    ["Leave the aorta at L1–L2 and take ~20% of cardiac output", "The right one runs behind the IVC"],
    "Supplies the kidneys and the lower adrenals.",
    ["Renal artery stenosis: resistant hypertension, creatinine jumps on an ACE inhibitor", "Renal bruit on auscultation"],
    "Renal segmental arteries are end arteries: blockage gives a wedge infarct.",
    "That kidney dies; both → acute kidney failure."),
  viliac: card("Iliac arteries", "Aa. iliacae", "artlower", "#ff5c8a",
    ["Aorta splits at L4 into common iliacs, then internal and external"],
    "Internal → pelvis, buttock and perineum · External → leg.",
    ["Leriche syndrome: buttock claudication, impotence, absent femoral pulses", "Pelvic fractures can bleed heavily from internal iliac branches"],
    "The external iliac becomes the femoral artery under the inguinal ligament.",
    "Buttock and leg ischaemia on that side."),
  femorala: card("Femoral artery", "A. femoralis", "artlower", "#ff4081",
    ["Pulse at the mid-inguinal point", "Profunda femoris feeds the thigh"],
    "Supplies the thigh and everything below.",
    ["Site for angiography and arterial access", "Peripheral arterial disease: calf claudication, low ankle–brachial index (< 0.9)"],
    "The superficial femoral artery in the adductor canal is the commonest site of leg atherosclerosis.",
    "Acute limb ischaemia, the 6 Ps: Pain, Pallor, Pulseless, Paraesthesia, Paralysis, Perishingly cold."),
  popliteala: card("Popliteal, tibial & dorsalis pedis arteries", "A. poplitea", "artlower", "#f06292",
    ["Popliteal: the deepest structure behind the knee", "Splits into anterior tibial (→ dorsalis pedis) and posterior tibial (± fibular)"],
    "Supplies the leg and foot.",
    ["Knee dislocation can tear it: always check the foot pulses", "Popliteal aneurysm: often bilateral, linked with AAA"],
    "Posterior tibial pulse: behind the medial malleolus. 'Tom, Dick And Very Nervous Harry'.",
    "A pulseless foot; without repair in about 6 hours the leg may be lost."),
  jugulars: card("Jugular veins", "Vv. jugulares", "veins", "#5c9dff",
    ["Internal: drains the brain, lies lateral to the carotid in its sheath", "External: crosses the sternocleidomastoid"],
    "Drains the brain, face and neck.",
    ["JVP reflects right atrial pressure: raised in right heart failure and tamponade", "Right internal jugular: first choice for many central lines"],
    "JVP waves: a = atrial contraction (lost in AF); cannon a = complete heart block.",
    "One side is tolerated; both sides raise intracranial pressure and swell the face."),
  vsvc: card("Superior vena cava & brachiocephalic veins", "V. cava superior", "veins", "#448aff",
    ["Two brachiocephalic veins join behind the first right costal cartilage"],
    "Drains the head, neck, arms and (through the azygos) chest wall.",
    ["SVC obstruction: swollen face, distended neck veins, worse on bending forward; usually lung cancer", "Central line tips sit near its junction with the right atrium"],
    "The left brachiocephalic vein is the longer one; it crosses in front of the arch branches.",
    "SVC syndrome: face and arm swelling, headache and breathlessness."),
  vivc: card("Inferior vena cava", "V. cava inferior", "veins", "#2979ff",
    ["Forms at L5, right of the aorta; passes the diaphragm at T8", "Receives the renal and hepatic veins"],
    "Drains everything below the diaphragm.",
    ["Late pregnancy: lying flat compresses it → faintness; turn to the LEFT side", "IVC filters catch clots when anticoagulation isn't possible"],
    "The left gonadal vein drains into the left RENAL vein; the right one straight into the IVC. That's why varicoceles are usually left-sided.",
    "Leg swelling and a fall in venous return → low cardiac output."),
  azygosv: card("Azygos vein", "V. azygos", "veins", "#82b1ff",
    ["Runs up the right side of the spine and arches over the right main bronchus into the SVC"],
    "Drains the posterior chest wall and oesophagus.",
    ["Enlarges as a bypass when the IVC or SVC is blocked"],
    "It links the SVC and IVC systems.",
    "Little effect while both venae cavae are open."),
  armveins: card("Cephalic, basilic & median cubital veins", "Vv. superficiales membri superioris", "veins", "#64b5f6",
    ["Cephalic: lateral side · Basilic: medial side · Median cubital: joins them at the elbow"],
    "Drains the skin of the hand, forearm and arm.",
    ["Median cubital vein: the usual site for taking blood", "Cephalic vein is used for dialysis fistulas"],
    "The bicipital aponeurosis protects the brachial artery beneath the median cubital vein.",
    "Superficial veins are spare: deep veins take over."),
  portalv: card("Hepatic portal vein", "V. portae hepatis", "veins", "#7c4dff",
    ["Formed by the splenic and superior mesenteric veins behind the neck of the pancreas", "Gives the liver ~75% of its blood"],
    "Drains the gut, spleen and pancreas INTO the liver.",
    ["Portal hypertension (cirrhosis): oesophageal varices, ascites, splenomegaly", "Variceal bleed: terlipressin or octreotide, antibiotics, banding"],
    "Portosystemic links: oesophagus (varices), umbilicus (caput medusae), rectum (anorectal varices).",
    "Portal vein thrombosis: bowel congestion, splenomegaly and bleeding varices."),
  legdeep: card("Iliac, femoral & popliteal veins", "Vv. profundae membri inferioris", "veins", "#536dfe",
    ["Deep veins carry ~90% of the leg's venous blood", "The calf muscle pump and valves push it upward"],
    "Drains the leg and pelvis.",
    ["DVT: swollen, tender calf → duplex ultrasound → anticoagulate; risk of pulmonary embolism", "May–Thurner: left common iliac vein pressed by the right iliac artery"],
    "Virchow's triad: Stasis, Hypercoagulability, Endothelial injury.",
    "A swollen, painful blue leg, and clots that can travel to the lungs."),
  saphenous: card("Great & small saphenous veins", "Vv. saphenae", "veins", "#40c4ff",
    ["Great: the longest vein, in FRONT of the medial malleolus up to the groin", "Small: behind the lateral malleolus to the popliteal vein"],
    "Drains the skin of the leg and foot.",
    ["Varicose veins: leaking valves", "Harvested for coronary bypass grafts"],
    "Emergency cut-down site: just in front of the medial malleolus.",
    "Easily spared: the deep veins do the work."),
  thoracicd: card("Thoracic duct & lymph nodes", "Ductus thoracicus", "lymph", "#aed581",
    ["Returns lymph to the LEFT venous angle (left subclavian–internal jugular junction)", "The right arm and right side of the head and chest drain to the right lymphatic duct"],
    "Drains about three-quarters of the body's lymph; starts at the cisterna chyli (L1–L2).",
    ["Virchow node (left supraclavicular): think stomach or other abdominal cancer", "Duct injury → chylothorax: milky fluid high in triglycerides"],
    "Rubbery, painless nodes suggest lymphoma; tender nodes suggest infection.",
    "Lymph backs up: swelling, chylothorax and loss of fat and lymphocytes."),
};

/* ================================================================
   Scenes, natural colours and see-through layers
   ================================================================ */

export const SCENES2 = {
  bladder: {
    name: "bladder", cmd: "bladder, capacity≈500 mL", status: "15 structures · male pelvis, seen from the front-left",
    groups: { wall: "BLADDER WALL", inside: "INSIDE THE BLADDER", outlet: "OUTLET & SPHINCTERS", around: "AROUND THE BLADDER", supply: "VESSELS & NERVES" },
    shell: ["wall"], xr: 0.4, xrayLabel: "wall opacity", cutLabel: "cut-away",
    view: { p: [1.6, 0.8, 3.7], t: [0, -0.05, 0] }, focus: 1.4, pick: 0.03,
  },
  skin: {
    name: "skin", cmd: "skin_block, 2 mm wide", status: "15 structures · the body's largest organ, ~2 m²",
    groups: { epi: "EPIDERMIS", derm: "DERMIS & SUBCUTIS", append: "HAIR & GLANDS", sense: "TOUCH, PAIN & VIBRATION", supply: "BLOOD VESSELS" },
    shell: ["epi", "derm"], xr: 1, xrayLabel: "layer opacity", cutLabel: "cut-away",
    view: { p: [1.6, 1.0, 4.7], t: [0, 0.02, -0.1] }, focus: 1.3, pick: 0.02,
  },
  nerves: {
    name: "nervous system", cmd: "nerves, length≈150,000 km", status: "20 structures · 12 cranial + 31 spinal pairs",
    groups: { cns: "CENTRAL", trunk: "NECK & TRUNK", upper: "UPPER LIMB", lower: "LOWER LIMB & PELVIS" }, cutLabel: "cut-away", bloodH: "ROOTS / ORIGIN",
    view: { p: [2.0, 0.25, 5.6], t: [0, -0.12, 0] }, focus: 1.2, pick: 0.02,
  },
  vessels: {
    name: "blood vessels", cmd: "vessels, flow=5 L/min", status: "23 structures · arteries red, veins blue, lymph green",
    groups: { central: "HEART & GREAT ARTERIES", artneck: "ARTERIES · NECK", artupper: "ARTERIES · ARM", artabdo: "ARTERIES · ABDOMEN", artlower: "ARTERIES · LEG", veins: "VEINS", lymph: "LYMPHATICS" }, cutLabel: "cut-away", bloodH: "TERRITORY",
    view: { p: [2.0, 0.25, 5.6], t: [0, -0.12, 0] }, focus: 1.2, pick: 0.02,
  },
};

const NERVE = "phrenicn vagusn sympch intercostaln brachialp axillaryn musculocut mediann ulnarn radialn lumbosacral femoraln obturatorn sciaticn tibialn fibularn suraln pudendaln pelvicn caudaeq".split(" ");
const ART = "vaorta carotids vertebrala brachiala radulna coeliac vsma vima vrenal viliac femorala popliteala vesicala".split(" ");
const VEIN = "jugulars vsvc vivc azygosv armveins legdeep saphenous vpulm".split(" ");
export const REAL2 = {
  bperit: "#e6d8cc", detrusor: "#b5554a", urothelium: "#eab0a2", trigone: "#d98476", uorif: "#8c3f38", bureters: "#e2c5a4", intsph: "#a8483f", extsph: "#8f2f2a", burethra: "#e3a796", bprostate: "#b98473", levator: "#963a33", urachus: "#e6d9c2", urine: "#e8c64a",
  corneum: "#ecd2b4", granspin: "#dfa488", basale: "#a8694a", papderm: "#e7a598", retderm: "#dc9488", hypoderm: "#f0cd6c", hairshaft: "#3a271c", follicle: "#b9795a", sebaceous: "#ecc874", arrector: "#a3362e", sweat: "#c98fa0", meissner: "#e9dfb8", pacinian: "#ece3cf", freeend: "#f2dc8a",
  ncns: "#e2b9a6", vheart: "#9e3029", portalv: "#6a5aa8", thoracicd: "#b9c98a",
  ...Object.fromEntries(NERVE.map((k) => [k, "#f2d67c"])), ...Object.fromEntries(ART.map((k) => [k, "#cf3a32"])), ...Object.fromEntries(VEIN.map((k) => [k, "#4a66b0"])),
};
export const CLEAR2 = { urine: 0.45, bperit: 0.3 };

/* ================================================================
   Geometry
   ================================================================ */

// Front of the spine (vertebral bodies) by height, shared with the skeleton
const SPZ = [[1.14, -0.03], [1.05, -0.022], [0.95, -0.045], [0.7, -0.075], [0.4, -0.06], [0.2, -0.03], [0.06, -0.05], [-0.06, -0.095], [-0.16, -0.08]];
export const spineZ = (y) => {
  if (y >= SPZ[0][0]) return SPZ[0][1];
  for (let i = 1; i < SPZ.length; i++) if (y >= SPZ[i][0]) { const k = (y - SPZ[i][0]) / (SPZ[i - 1][0] - SPZ[i][0]); return lerp(SPZ[i][1], SPZ[i - 1][1], k * k * (3 - 2 * k)); }
  return SPZ.at(-1)[1];
};
// Vertebra centres: 7 cervical, 12 thoracic, 5 lumbar
export const VERT_Y = [...Array.from({ length: 7 }, (_, i) => 1.14 - i * 0.027), ...Array.from({ length: 12 }, (_, i) => 0.937 - i * 0.052), ...Array.from({ length: 5 }, (_, i) => 0.312 - i * 0.055)];
export const ribPath = (i, dy = 0, end = i < 10 ? 1 : 0.55) => {
  const y = 0.86 - i * 0.042 + dy, w = 0.15 + 0.1 * Math.sin((Math.PI * (i + 2)) / 14);
  return (t) => { const a = t * Math.PI * end, f = (1 - Math.cos(a)) / 2; return [w * Math.sin(a), y - 0.06 * f, lerp(-0.08, i < 7 ? 0.15 : 0.11, f)]; };
};
const pipe = (pts, r0, r1 = r0, n = 300) => tube(n, crv(pts), (t) => lerp(r0, r1, t));
const FINGER = (f) => [[0.472, -0.19, 0.016 + f * 0.0215], [0.46, -0.272 - 0.012 * [0, 1, 1.4, 0.8][f] + (f === 0 ? 0.014 : 0), 0.02 + f * 0.0215]];

export function build({ addStructure, decor, addFrame, SCENES, disc }) {
  const M = {}; // handles for the animations
  const sprite = (key, color, size) => {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: disc, color, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
    s.scale.setScalar(size);
    s.visible = false;
    SCENES[key].group.add(s);
    return s;
  };
  const add = (scene, id, part, opt) => (M[id] = addStructure(scene, id, part, opt));

  /* ---------------- Bladder (x = patient's left, z = front) ---------------- */
  {
    const C = [0, 0.1, 0], R = [0.5, 0.46, 0.42];
    // Rounded dome, flatter top, tapering to the neck below
    const shape = (k) => (p) => { const y = (p[1] - C[1]) / R[1]; const f = y < -0.2 ? 1 - 0.55 * ((-y - 0.2) / 0.8) ** 1.5 : 1; return [p[0] * f, p[1], p[2] * f + (y > 0 ? 0.05 * y : 0)].map((v, i) => (i === 1 ? C[1] + (v - C[1]) * k : v * k)); };
    const open = (p) => p[1] > -0.335; // neck opens into the urethra
    add("bladder", "detrusor", merge(ellipsoidSurface(9000, C, R, { warp: shape(1), keep: open }), ellipsoidSurface(9000, C, R, { noise: 0.018, warp: shape(0.93), keep: open })), { labelAt: [0.5, 0.15, 0.1], fibre: 1, scale: 15, relief: 0.5 });
    add("bladder", "urothelium", ellipsoidSurface(26000, C, R, { noise: 0.045, warp: shape(0.88), keep: (p) => p[1] > -0.3 }), { labelAt: [-0.42, 0.2, 0.15], wet: 0.8 });
    add("bladder", "bperit", ellipsoidSurface(4000, C, R, { warp: shape(1.035), keep: (p) => p[1] > 0.3 + p[2] * 0.25 }), { labelAt: [0.2, 0.6, 0] });
    add("bladder", "urine", ellipsoidSurface(4000, C, R, { warp: shape(0.8) }), { labelAt: [0.05, 0.0, 0.2], relief: 0.04, wet: 1 });
    M.pivot = new V3(0, -0.36, 0);

    const wall = (x, y, k = 0.84) => { // point on the inner back wall
      const q = (y - C[1]) / R[1], f = q < -0.2 ? 1 - 0.55 * ((-q - 0.2) / 0.8) ** 1.5 : 1;
      return [x, y * k + C[1] * (1 - k), -R[2] * f * k * Math.sqrt(Math.max(0, 1 - q * q - (x / (R[0] * f)) ** 2))];
    };
    const A = [0.19, -0.04], N = [0, -0.31];
    add("bladder", "trigone", { G: [gridMesh(30, 40, (u, v) => { const x = lerp(-A[0], A[0], v) * (1 - u), y = lerp(A[1], N[1], u); return [wall(x, y), 1]; }, { wrap: false })] }, { labelAt: [0, -0.16, -0.22], relief: 0.1 });
    const orif = [1, -1].map((s) => wall(s * A[0], A[1], 0.83));
    add("bladder", "uorif", merge(...orif.map((o) => ellipsoidVolume(300, o, [0.03, 0.014, 0.014]))), { labelAt: [0.23, 0.0, -0.22] });
    add("bladder", "bureters", both(tube(1400, crv([[0.42, 1.0, -0.35], [0.5, 0.6, -0.48], [0.46, 0.2, -0.5], [0.33, 0.02, -0.42], [A[0], A[1], orif[0][2]]]), (t) => 0.034 + 0.004 * Math.sin(t * 40))), { labelAt: [0.55, 0.55, -0.48] });

    const ringAt = (y, Ro, r, n = 700, z = 0) => tube(n, (t) => [Math.cos(t * 6.2832) * Ro, y, z + Math.sin(t * 6.2832) * Ro], () => r);
    add("bladder", "intsph", merge(...[0, 1, 2].map((k) => ringAt(-0.345 - k * 0.026, 0.088 - k * 0.006, 0.022))), { labelAt: [0.16, -0.36, 0.05] });
    add("bladder", "burethra", tube(1500, crv([[0, -0.3, 0], [0, -0.5, 0.01], [0, -0.72, 0.03], [0, -0.86, 0.1], [0, -0.92, 0.26]]), (t) => 0.055 - 0.015 * t), { labelAt: [0.06, -0.9, 0.3] });
    add("bladder", "bprostate", merge(both(ellipsoidVolume(2200, [0.09, -0.5, -0.02], [0.115, 0.105, 0.125])), ellipsoidVolume(900, [0, -0.47, -0.08], [0.1, 0.075, 0.07])), { labelAt: [0.24, -0.5, 0.02] });
    add("bladder", "extsph", merge(...[0, 1, 2, 3].map((k) => ringAt(-0.665 - k * 0.022, 0.072, 0.018, 700, 0.025 + k * 0.006))), { labelAt: [0.14, -0.7, 0.06], fibre: 1 });
    // Levator ani: funnel-shaped sling open in the middle
    add("bladder", "levator", { G: [1, 0.93].map((k) => gridMesh(30, 120, (u, v) => { const a = v * 6.2832, r = lerp(0.115, 0.8, u); return [[Math.cos(a) * r, (-0.66 + 0.36 * u ** 1.6) * (k === 1 ? 1 : 1.03), Math.sin(a) * r * 0.82 - 0.06], 0.7 + 0.3 * Math.abs(Math.sin(a * 22))]; })) }, { labelAt: [0.62, -0.5, 0.3], fibre: 1 });
    add("bladder", "urachus", pipe([[0, 0.55, 0.08], [0, 0.8, 0.3], [0, 1.1, 0.42]], 0.022, 0.012, 500), {});
    const hug = (p, k = 1.02) => { // press a point onto the bladder's outer surface
      const d = new V3((p[0] - C[0]) / R[0], (p[1] - C[1]) / R[1], (p[2] - C[2]) / R[2]).normalize(), f = d.y < -0.2 ? 1 - 0.55 * ((-d.y - 0.2) / 0.8) ** 1.5 : 1;
      return [d.x * R[0] * f * k, C[1] + d.y * R[1] * k, (d.z * R[2] * f + (d.y > 0 ? 0.05 * d.y : 0)) * k];
    };
    const va = [];
    for (const [a, b, c, d] of [[0.85, 0.28, -0.15, 0.42], [0.85, -0.12, -0.12, -0.12]]) {
      va.push(pipe([[0.95, 0.3, -0.35], [a, b, c], hug([0.54, d * 0.9, 0.0], 1.03)], 0.026, 0.015, 500));
      for (let k = 0; k < 6; k++) { const y0 = d * 0.9, e = (k - 2.5) * 0.14; const g = crv([[0.54, y0, 0], [0.46, y0 + e * 0.6, 0.2], [0.28, Math.max(-0.24, y0 + e), 0.36], [0.06, Math.max(-0.26, y0 + e * 1.4 + 0.04 * Math.sin(k * 5)), 0.42]]); va.push(tube(420, (t) => hug(g(t)), (t) => 0.011 * (1 - 0.75 * t))); }
    }
    add("bladder", "vesicala", both(merge(...va)), { labelAt: [0.85, 0.25, -0.2] });
    const pn = [];
    for (let k = 0; k < 3; k++) pn.push(pipe([[0.3 + k * 0.05, 0.55 - k * 0.3, -0.95], [0.5, 0.2 - k * 0.16, -0.7], [0.44, 0.0 - k * 0.07, -0.42]], 0.018, 0.012, 300));
    for (let k = 0; k < 9; k++) pn.push(pipe([[0.44, -0.05, -0.42], [0.42 - k * 0.012, -0.2 + k * 0.06, -0.36], [0.4 - (k % 3) * 0.1, -0.28 + k * 0.085, -0.3 + (k % 4) * 0.06]], 0.009, 0.003, 160));
    pn.push(pipe([[0.4, -0.05, -0.95], [0.5, -0.5, -0.5], [0.3, -0.7, -0.12], [0.09, -0.7, 0.03]], 0.016, 0.01, 400));
    add("bladder", "pelvicn", both(merge(...pn)), { labelAt: [0.5, 0.15, -0.7] });
    M.drops = Array.from({ length: 8 }, () => sprite("bladder", 0xffe36e, 0.09));
    M.orif = orif;
    addFrame("bladder", -1.05, 0.95);
  }

  /* ---------------- Skin: a block cut open along its front face (z = 0) ---------------- */
  {
    const X = 1.15, Z0 = -0.75;
    const wave = (x, z) => 0.016 * Math.sin(x * 5 + z * 3) + 0.012 * Math.sin(x * 11 - z * 7);
    const pap = (x, z) => 0.05 * Math.abs(Math.sin(x * 13) * Math.cos(z * 11 + 0.4)) ** 0.8; // dermal papillae
    const Y = {
      top: (x, z) => 0.7 + wave(x, z) - 0.012 * Math.abs(Math.sin(x * 9 + z * 5)) ** 8, gran: (x, z) => 0.63 + wave(x, z), base: (x, z) => 0.475 + wave(x, z) + pap(x, z),
      pap: (x, z) => 0.452 + wave(x, z) + pap(x, z), ret: (x, z) => 0.33 + 0.02 * Math.sin(x * 4 + z), sub: (x, z) => -0.38 + 0.05 * Math.sin(x * 5 + 1) * Math.cos(z * 4), bot: () => -1.12,
    };
    const slab = (hi, lo, nx = 220, nz = 60) => {
      const grid = (a, b, at) => gridMesh(a, b, at, { wrap: false });
      const side = (n, px, pz) => grid(14, n, (u, v) => { const x = px(v), z = pz(v); return [[x, lerp(hi(x, z), lo(x, z), u), z], 1]; });
      return { G: [hi, lo].map((f) => grid(nz, nx, (u, v) => { const x = lerp(-X, X, v), z = lerp(Z0, 0, u); return [[x, f(x, z), z], 1]; }))
        .concat(side(nx, (v) => lerp(-X, X, v), () => 0), side(nx, (v) => lerp(-X, X, v), () => Z0), side(nz, () => X, (v) => lerp(Z0, 0, v)), side(nz, () => -X, (v) => lerp(Z0, 0, v))) };
    };
    const S = { relief: 0.22 };
    const flakes = [];
    for (let k = 0; k < 60; k++) { const x = (rnd() * 2 - 1) * 1.08, z = -rnd() * 0.7; flakes.push(ellipsoidVolume(60, [x, Y.top(x, z) + 0.004, z], [0.04 + rnd() * 0.04, 0.006, 0.03 + rnd() * 0.03])); }
    add("skin", "corneum", merge(slab(Y.top, Y.gran), ...flakes), { ...S, labelAt: [-0.95, 0.68, 0.04], scale: 50 });
    add("skin", "granspin", slab(Y.gran, Y.base), { ...S, labelAt: [-0.95, 0.58, 0.04], scale: 60, relief: 0.5 });
    const mel = [];
    for (let k = 0; k < 16; k++) { const x = -1.05 + k * 0.14, y = Y.pap(x, 0) + 0.012; mel.push(ellipsoidVolume(120, [x, y, 0.004], [0.014, 0.012, 0.012])); for (const a of [0.5, 1.2, 1.9, 2.6]) mel.push(tube(40, line([x, y, 0.005], [x + Math.cos(a) * 0.045, y + Math.sin(a) * 0.045, 0.006]), (t) => 0.004 * (1 - 0.7 * t))); }
    add("skin", "basale", merge(slab(Y.base, Y.pap), ...mel), { ...S, labelAt: [-0.95, 0.49, 0.04], scale: 60 });
    add("skin", "papderm", slab(Y.pap, Y.ret), { ...S, labelAt: [-0.95, 0.4, 0.04] });
    const coll = [];
    for (let k = 0; k < 90; k++) { const x = (rnd() * 2 - 1) * 1.05, y = lerp(-0.28, 0.28, rnd()), a = rnd() * 3.14, l = 0.1 + rnd() * 0.1, dx = Math.cos(a) * l, dy = Math.sin(a) * l * 0.4; const c = (v) => Math.min(1.12, Math.max(-1.12, v)); coll.push(pipe([[c(x - dx), y - dy, 0.001], [x, y + 0.02, 0.004], [c(x + dx), y + dy, 0.001]], 0.007, 0.007, 90)); }
    add("skin", "retderm", merge(slab(Y.ret, Y.sub), ...coll), { ...S, labelAt: [-0.95, 0.05, 0.04] });
    const fat = [];
    for (let i = 0; i < 17; i++) for (let j = 0; j < 6; j++) { const x = -1.06 + i * 0.132 + (j % 2) * 0.05, y = -0.49 - j * 0.112 + (rnd() - 0.5) * 0.03; if (x < 1.1) fat.push(ellipsoidVolume(240, [x, y, -0.035], [0.074, 0.064, 0.06])); }
    add("skin", "hypoderm", merge(slab(Y.sub, Y.bot), ...fat), { ...S, labelAt: [-0.95, -0.8, 0.06], wet: 0.8 });

    // Two hairs; the main one sits in the cut face
    const hairs = [[-0.42, 0.02], [0.82, -0.02]];
    const hp = ([x, z]) => crv([[x + 0.13, -0.5, z], [x + 0.05, -0.05, z + 0.01], [x - 0.04, 0.45, z], [x - 0.1, 0.74, z], [x - 0.26, 1.25, z + 0.04], [x - 0.48, 1.6, z + 0.1]]);
    const [h1, h2] = hairs.map(hp);
    add("skin", "hairshaft", merge(tube(1600, h1, (t) => 0.024 * (1 - 0.6 * t)), tube(1600, h2, (t) => 0.02 * (1 - 0.6 * t))), { labelAt: [-0.75, 1.35, 0.05], scale: 60 });
    M.hairRoot = new V3(...h1(0.5));
    const foll = hairs.map((h, i) => merge(tube(1300, (t) => (i ? h2 : h1)(t * 0.57), (t) => (t < 0.12 ? 0.075 * Math.sin(1.2 + t * 12) : 0.05)), ellipsoidVolume(200, [h[0] + 0.13, -0.53, h[1] + 0.03], [0.035, 0.05, 0.035])));
    add("skin", "follicle", merge(...foll), { clear: 0.7, labelAt: [-0.25, -0.5, 0.12] });
    const seb = [];
    for (const [x, z] of hairs) for (const s of [1, -1]) {
      const c = [x + s * 0.115, 0.24, z + 0.02];
      for (let k = 0; k < 9; k++) seb.push(ellipsoidVolume(220, [c[0] + (rnd() - 0.5) * 0.09, c[1] - 0.03 + (rnd() - 0.5) * 0.13, c[2] + (rnd() - 0.5) * 0.05], [0.038, 0.042, 0.036]));
      seb.push(pipe([c, [x + s * 0.03, 0.36, z]], 0.026, 0.018, 120));
    }
    add("skin", "sebaceous", merge(...seb), { labelAt: [-0.24, 0.26, 0.1], wet: 0.9 });
    add("skin", "arrector", merge(...hairs.map(([x, z]) => merge(...[0, 1, 2, 3].map((k) => pipe([[x + 0.09, -0.16 + k * 0.02, z + 0.035 - k * 0.012], [x + 0.24, 0.12 + k * 0.015, z + 0.04 - k * 0.012], [x + 0.36, 0.4, z + 0.03 - k * 0.012]], 0.017, 0.01, 260))))), { labelAt: [-0.12, 0.12, 0.08], fibre: 1 });

    // Eccrine gland: tangled coil, straight duct, corkscrew through the epidermis
    const sweatPath = (x, z) => {
      const pts = [];
      for (let k = 0; k <= 40; k++) { const a = k * 1.05; pts.push([x + Math.cos(a) * (0.1 + 0.03 * Math.sin(k * 1.7)), -0.42 + 0.09 * Math.sin(k * 0.73) + 0.02 * Math.sin(a), z + 0.03 + 0.05 * Math.sin(a * 1.3)]); }
      pts.push([x, -0.2, z], [x + 0.02, 0.15, z], [x, 0.45, z]);
      for (let k = 1; k <= 12; k++) pts.push([x + 0.018 * Math.cos(k * 1.5), 0.45 + k * 0.0215, z + 0.018 * Math.sin(k * 1.5)]);
      return crv(pts);
    };
    const sw = [[0.28, 0.01], [-0.86, 0.0]];
    add("skin", "sweat", merge(...sw.map(([x, z]) => tube(3300, sweatPath(x, z), (t) => (t < 0.72 ? 0.021 : 0.014)))), { labelAt: [0.42, -0.35, 0.1] });
    M.pore = [0.28, 0.72, 0.01];

    const meis = [], pac = [];
    for (const x of [0.06, 0.55, 1.0, -0.68]) { const y = 0.435; meis.push(ellipsoidVolume(260, [x, y, 0.008], [0.024, 0.045, 0.022])); for (let k = 0; k < 4; k++) meis.push(tube(130, (t) => [x + Math.cos(t * 6.2832) * 0.025, y - 0.03 + k * 0.02 + 0.006 * Math.sin(t * 6.28), 0.008 + Math.sin(t * 6.2832) * 0.023], () => 0.0035)); meis.push(pipe([[x, 0.39, 0.01], [x + 0.02, 0.2, 0.01], [x + 0.06, -0.05, 0.0]], 0.006, 0.006, 160)); }
    add("skin", "meissner", merge(...meis), { labelAt: [0.55, 0.43, 0.06] });
    for (const x of [0.66, 0.02]) { const c = [x, -0.62, 0.035]; pac.push(ellipsoidSurface(900, c, [0.075, 0.115, 0.07], { keep: (p) => p[2] < 0.06 })); for (const k of [0.82, 0.64, 0.46]) pac.push(ellipsoidSurface(700, c, [0.075 * k, 0.115 * k, 0.07 * k], { keep: (p) => p[2] < 0.035 + 0.025 * k })); pac.push(pipe([[x, -0.58, 0.035], [x, -0.75, 0.035], [x + 0.05, -1.05, 0.02]], 0.014, 0.01, 260)); }
    add("skin", "pacinian", merge(...pac), { labelAt: [0.8, -0.62, 0.1], scale: 60 });
    const fe = [];
    for (const x of [-0.6, -0.1, 0.44, 0.7]) { fe.push(pipe([[x + 0.05, -0.34, 0.01], [x, 0.0, 0.015], [x + 0.02, 0.3, 0.012]], 0.009, 0.007, 260)); for (let k = 0; k < 5; k++) fe.push(pipe([[x + 0.02, 0.3, 0.012], [x + (k - 2) * 0.035, 0.42, 0.014], [x + (k - 2) * 0.05, 0.56, 0.012]], 0.006, 0.002, 110)); }
    add("skin", "freeend", merge(...fe), { labelAt: [0.44, 0.2, 0.05] });

    // Deep and subpapillary plexuses joined by vertical vessels, with a capillary loop per papilla
    const red = [], blue = [];
    for (const [list, dz, dy, r] of [[red, 0.012, 0, 0.02], [blue, 0.0, -0.06, 0.027]]) {
      const deep = (x) => [x, -0.36 + dy + 0.03 * Math.sin(x * 6), 0.02 + dz], upper = (x) => [x, 0.315 + dy * 0.4 + 0.012 * Math.sin(x * 9), 0.012 + dz * 0.5];
      list.push(tube(900, (t) => deep(lerp(-1.1, 1.1, t)), () => r), tube(900, (t) => upper(lerp(-1.1, 1.1, t)), () => r * 0.5));
      for (let k = 0; k < 6; k++) { const x = -0.98 + k * 0.385 + dz * 4; list.push(pipe([deep(x), [x + 0.03, 0, 0.02], upper(x + 0.02)], r * 0.55, r * 0.45, 240)); }
    }
    for (let k = 0; k < 18; k++) { // papillae peak where |sin 13x| = 1
      const x = (Math.PI / 13) * (k - 8.5); if (Math.abs(x) > 1.08) continue; const y = Y.pap(x, 0) - 0.02;
      red.push(pipe([[x - 0.02, 0.32, 0.014], [x - 0.016, y - 0.03, 0.012], [x, y, 0.012]], 0.0055, 0.0045, 120)); blue.push(pipe([[x, y, 0.012], [x + 0.016, y - 0.03, 0.012], [x + 0.02, 0.3, 0.014]], 0.0045, 0.0065, 120));
    }
    add("skin", "dermvess", merge(tint(merge(...red), "#cf3a32"), tint(merge(...blue), "#4a66b0")), { labelAt: [0.95, -0.36, 0.06] });
    M.sweatDrops = Array.from({ length: 6 }, () => sprite("skin", 0x9be7ff, 0.1));
  }

  /* ---------------- Nerves in a see-through body ---------------- */
  {
    const sp = (y, dx = 0.02) => [dx, y, spineZ(y) - 0.04];
    const n = (id, parts, labelAt, paired = true) => add("nerves", id, paired ? both(merge(...parts)) : merge(...parts), { bilateral: paired, labelAt, relief: 0.1 });
    decor("nerves", humanBody(), 0xd9a98c, 0.13);
    n("ncns", [ellipsoidSurface(26000, [0, 1.35, -0.015], [0.1, 0.1, 0.13], { noise: 0.06 }), ellipsoidSurface(3000, [0, 1.265, -0.075], [0.065, 0.035, 0.045], { folia: 40 }), pipe([[0, 1.29, -0.02], [0, 1.22, -0.035], sp(1.14, 0)], 0.022, 0.013, 400),
      tube(1600, (t) => { const y = lerp(1.15, 0.27, t); return [0, y, spineZ(y) - 0.04]; }, (t) => (0.0115 + 0.003 * Math.exp(-(((t - 0.17) / 0.07) ** 2)) + 0.003 * Math.exp(-(((t - 0.86) / 0.06) ** 2))) * (t > 0.95 ? (1 - t) * 20 : 1))], [0.1, 1.42, 0], false);
    const ce = [];
    for (let k = 0; k < 9; k++) { const x = (k - 4) * 0.0035, e = 0.16 - Math.abs(k - 4) * -0.05 - 0.16; ce.push(tube(200, (t) => { const y = lerp(0.3, -0.02 + e * 0.6, t); return [x * (1 + 2 * t), y, spineZ(y) - 0.04 + 0.003 * Math.sin(k * 2 + t * 5)]; }, () => 0.0028)); }
    n("caudaeq", ce, [0.03, 0.12, -0.1], false);

    n("phrenicn", [pipe([sp(1.06), [0.05, 1.0, 0.0], [0.045, 0.88, 0.03], [0.075, 0.72, 0.05], [0.09, 0.57, 0.04]], 0.0065, 0.005, 500), ...[-1, 0, 1].map((k) => pipe([[0.09, 0.57, 0.04], [0.11 + k * 0.02, 0.555, 0.04 + k * 0.03], [0.14 + k * 0.03, 0.55, 0.04 + k * 0.06]], 0.004, 0.002, 90))], [0.08, 0.7, 0.06]);
    const vag = [pipe([[0.03, 1.21, -0.02], [0.045, 1.05, 0.002], [0.038, 0.92, 0.02], [0.03, 0.75, -0.005], [0.02, 0.55, 0.0], [0.04, 0.42, 0.04], [0.08, 0.34, 0.06]], 0.0075, 0.004, 800), pipe([[0.036, 0.88, 0.02], [0.03, 0.82, 0.005], [0.018, 0.84, -0.005], [0.018, 1.02, 0.02]], 0.0045, 0.0035, 400)];
    for (let k = 0; k < 6; k++) vag.push(pipe([[0.03, 0.78 - k * 0.07, -0.002], [0.05 + k * 0.008, 0.74 - k * 0.075, 0.03], [0.06 + (k % 3) * 0.03, 0.71 - k * 0.085, 0.05]], 0.0035, 0.0015, 120));
    n("vagusn", vag, [0.05, 1.06, 0.03]);
    const ganglia = [];
    for (let k = 0; k < 24; k++) { const y = lerp(1.1, -0.04, k / 23); ganglia.push(0.034, y, spineZ(y) - 0.005); }
    n("sympch", [tube(900, (t) => { const y = lerp(1.11, -0.07, t); return [0.034, y, spineZ(y) - 0.005]; }, () => 0.0032), beads(ganglia, 0.0085, 6)], [0.05, 0.45, -0.06]);
    n("intercostaln", Array.from({ length: 12 }, (_, i) => { const p = ribPath(i, -0.013, i < 10 ? 0.93 : 0.62); return tube(260, p, (t) => 0.0048 - 0.002 * t); }), [0.22, 0.6, 0.02]);

    const bp = [], trunkE = [[0.1, 1.0, -0.025], [0.105, 0.98, -0.03], [0.105, 0.955, -0.035]], cord = [[0.22, 0.915, 0.0], [0.22, 0.905, -0.03], [0.22, 0.893, -0.012]];
    [[1.045, 0], [1.02, 0], [0.995, 1], [0.968, 2], [0.94, 2]].forEach(([y, k]) => bp.push(pipe([sp(y, 0.012), [0.055, y - 0.012, spineZ(y) - 0.01], trunkE[k]], 0.006, 0.007, 160)));
    for (const [a, b] of [[0, 0], [1, 0], [2, 2], [0, 1], [1, 1], [2, 1]]) bp.push(pipe([trunkE[a], [0.16, lerp(trunkE[a][1], cord[b][1], 0.55), lerp(trunkE[a][2], cord[b][2], 0.5)], cord[b]], 0.0065, 0.0065, 160));
    cord.forEach((c, k) => bp.push(pipe([c, [0.26, 0.888, c[2] * 0.8], [0.295, 0.862, [0.006, -0.02, -0.008][k]]], 0.0075, 0.007, 160)));
    n("brachialp", bp, [0.16, 1.0, 0]);
    const limb = (id, main, r0, r1, extra, labelAt) => n(id, [pipe(main, r0, r1, 900), ...extra], labelAt);
    limb("axillaryn", [[0.295, 0.862, -0.02], [0.315, 0.83, -0.05], [0.355, 0.82, -0.06], [0.395, 0.84, -0.03], [0.405, 0.86, 0.01]], 0.006, 0.003, [0, 1, 2].map((k) => pipe([[0.395, 0.84, -0.03], [0.405, 0.8 + k * 0.03, -0.01], [0.41, 0.77 + k * 0.05, 0.02]], 0.003, 0.0012, 90)), [0.4, 0.84, -0.05]);
    limb("musculocut", [[0.295, 0.862, 0.006], [0.335, 0.74, 0.03], [0.375, 0.55, 0.04], [0.41, 0.4, 0.034], [0.44, 0.18, 0.045], [0.465, -0.02, 0.06]], 0.006, 0.0022, [0, 1, 2].map((k) => pipe([[0.345 + k * 0.014, 0.69 - k * 0.07, 0.034], [0.372, 0.64 - k * 0.07, 0.05], [0.38, 0.6 - k * 0.07, 0.06]], 0.0032, 0.0012, 90)), [0.4, 0.56, 0.05]);
    const palm = [0.455, -0.14, 0.05];
    limb("mediann", [[0.295, 0.862, 0.0], [0.33, 0.65, 0.012], [0.365, 0.43, 0.028], [0.405, 0.2, 0.024], [0.442, -0.05, 0.042], palm], 0.0085, 0.0055, [
      ...[3, 2, 1].map((f) => pipe([palm, FINGER(f)[0], FINGER(f)[1]].map((p, i) => (i ? [p[0] - 0.006, p[1], p[2]] : p)), 0.0032, 0.0015, 160)), pipe([palm, [0.45, -0.16, 0.085], [0.438, -0.197, 0.107]], 0.0035, 0.0015, 160), pipe([[0.385, 0.32, 0.027], [0.42, 0.2, 0.01], [0.448, -0.02, 0.03]], 0.0035, 0.002, 260)], [0.42, 0.14, 0.04]);
    limb("ulnarn", [[0.295, 0.862, -0.01], [0.325, 0.65, -0.02], [0.355, 0.43, -0.045], [0.375, 0.36, -0.04], [0.41, 0.2, -0.018], [0.438, -0.05, 0.01], [0.452, -0.14, 0.02]], 0.0075, 0.005, [0, 1].map((f) => pipe([[0.452, -0.14, 0.02], ...FINGER(f).map((p) => [p[0] - 0.006, p[1], p[2]])], 0.0032, 0.0015, 160)), [0.34, 0.42, -0.06]);
    limb("radialn", [[0.295, 0.862, -0.018], [0.335, 0.73, -0.045], [0.378, 0.6, -0.045], [0.415, 0.48, -0.005], [0.428, 0.39, 0.022], [0.455, 0.18, 0.04], [0.478, -0.05, 0.06]], 0.008, 0.0035, [pipe([[0.428, 0.39, 0.022], [0.44, 0.28, -0.02], [0.47, 0.0, 0.025]], 0.005, 0.002, 300), ...[0, 1, 2].map((k) => pipe([[0.478, -0.05, 0.06], [0.484, -0.12, 0.05 + k * 0.015], [0.482, -0.18, 0.04 + k * 0.025]], 0.0028, 0.0013, 110))], [0.41, 0.56, -0.05]);

    const lp = [];
    [0.312, 0.257, 0.202, 0.147].forEach((y, k) => lp.push(pipe([sp(y, 0.015), [0.05, y - 0.03, spineZ(y) + 0.005], [0.075, 0.08 - k * 0.01, -0.005]], 0.005, 0.005, 160)));
    [0.1, 0.04, 0.0, -0.035].forEach((y) => lp.push(pipe([sp(y, 0.015), [0.045, y - 0.03, spineZ(y) - 0.005], [0.075, -0.06, -0.1]], 0.006, 0.006, 160)));
    n("lumbosacral", lp, [0.08, 0.16, -0.02]);
    limb("femoraln", [[0.075, 0.08, -0.005], [0.1, -0.02, 0.04], [0.125, -0.12, 0.08], [0.128, -0.2, 0.08]], 0.0085, 0.007, [
      ...[0, 1, 2, 3].map((k) => pipe([[0.128, -0.2, 0.08], [0.125 + k * 0.015, -0.32, 0.085 - k * 0.006], [0.115 + k * 0.02, -0.48 - k * 0.04, 0.085 - k * 0.012]], 0.0045, 0.0018, 200)),
      pipe([[0.128, -0.2, 0.08], [0.105, -0.5, 0.06], [0.085, -0.86, 0.0], [0.085, -1.1, 0.0], [0.098, -1.41, 0.0], [0.11, -1.455, 0.06]], 0.0045, 0.002, 900)], [0.15, -0.28, 0.1]);
    limb("obturatorn", [[0.07, 0.06, -0.015], [0.065, -0.08, 0.01], [0.075, -0.17, 0.04], [0.075, -0.3, 0.04]], 0.0055, 0.004, [0, 1, 2].map((k) => pipe([[0.075, -0.3, 0.04], [0.07 + k * 0.008, -0.38, 0.03], [0.065 + k * 0.012, -0.46 - k * 0.03, 0.02]], 0.003, 0.0012, 110)), [0.05, -0.3, 0.06]);
    limb("sciaticn", [[0.075, -0.06, -0.1], [0.115, -0.15, -0.1], [0.135, -0.28, -0.075], [0.135, -0.55, -0.045], [0.135, -0.76, -0.04]], 0.0125, 0.0105, [0, 1, 2].map((k) => pipe([[0.135, -0.35 - k * 0.1, -0.06], [0.12 + k * 0.015, -0.42 - k * 0.1, -0.08], [0.11 + k * 0.025, -0.48 - k * 0.1, -0.085]], 0.004, 0.0016, 120)), [0.17, -0.4, -0.08]);
    limb("tibialn", [[0.135, -0.76, -0.04], [0.13, -0.9, -0.045], [0.125, -1.12, -0.035], [0.105, -1.4, -0.04], [0.112, -1.465, 0.0], [0.13, -1.48, 0.06]], 0.009, 0.005, [0, 1, 2, 3].map((k) => pipe([[0.13, -1.48, 0.06], [0.12 + k * 0.018, -1.483, 0.1], [0.115 + k * 0.022, -1.48, 0.16 - k * 0.006]], 0.003, 0.0014, 110)), [0.1, -1.1, -0.07]);
    limb("fibularn", [[0.135, -0.76, -0.04], [0.165, -0.88, -0.035], [0.183, -0.95, -0.005], [0.172, -1.0, 0.025], [0.155, -1.2, 0.025], [0.14, -1.41, 0.02], [0.14, -1.45, 0.08], [0.135, -1.46, 0.15]], 0.0075, 0.0025, [pipe([[0.172, -1.0, 0.025], [0.178, -1.15, 0.015], [0.17, -1.38, 0.02], [0.165, -1.45, 0.09], [0.168, -1.46, 0.14]], 0.0045, 0.002, 500)], [0.21, -0.96, 0]);
    limb("suraln", [[0.14, -0.94, -0.075], [0.145, -1.1, -0.085], [0.165, -1.35, -0.055], [0.172, -1.44, -0.02], [0.18, -1.465, 0.07]], 0.0035, 0.002, [], [0.18, -1.25, -0.08]);
    limb("pudendaln", [[0.04, -0.03, -0.12], [0.07, -0.12, -0.1], [0.055, -0.19, -0.06], [0.025, -0.215, -0.01], [0.012, -0.205, 0.05]], 0.0045, 0.002, [pipe([[0.06, -0.17, -0.07], [0.035, -0.2, -0.075], [0.012, -0.2, -0.08]], 0.003, 0.0015, 100)], [0.09, -0.16, -0.1]);

    M.knee = [0.122, -0.83, 0.065];
    const toL3 = [[0.122, -0.83, 0.065], [0.14, -0.5, 0.085], [0.128, -0.2, 0.08], [0.1, -0.02, 0.04], [0.06, 0.14, -0.02], sp(0.28, 0.005)];
    M.afferent = crv(toL3);
    M.inhib = crv([sp(0.28, 0.005), [0.05, 0.02, -0.09], [0.115, -0.15, -0.1], [0.135, -0.5, -0.05]]);
    M.nDot = sprite("nerves", 0xfff176, 0.13);
    M.nDot2 = sprite("nerves", 0x80d8ff, 0.1);
    M.quadFlash = sprite("nerves", 0xff6e6e, 0.4);
    addFrame("nerves", -1.6, 0.8);
  }

  /* ---------------- Vessels in a see-through body ---------------- */
  {
    const v = (id, parts, labelAt, paired = true) => add("vessels", id, paired ? both(merge(...parts)) : merge(...parts), { bilateral: paired, labelAt, relief: 0.08 });
    const fan = (from, ends, r0, r1 = 0.0018, n = 130) => ends.map((e) => pipe([from, [lerp(from[0], e[0], 0.5) + 0.006, lerp(from[1], e[1], 0.45), lerp(from[2], e[2], 0.6) + 0.004], e], r0, r1, n));
    decor("vessels", humanBody(), 0xd9a98c, 0.13);
    // Faint organs for context: lungs, liver, kidneys, spleen
    decor("vessels", merge(both(ellipsoidVolume(900, [0.12, 0.7, 0.0], [0.09, 0.15, 0.09])), ellipsoidVolume(900, [-0.09, 0.47, 0.03], [0.12, 0.07, 0.08]), both(ellipsoidVolume(500, [0.1, 0.25, -0.05], [0.035, 0.06, 0.025]))), 0xc98a80, 0.1);

    v("vheart", [ellipsoidSurface(3000, [0.035, 0.66, 0.055], [0.062, 0.075, 0.052], { taper: 0.4, warp: (p) => [p[0] - (p[1] - 0.66) * 0.45, p[1], p[2] - (p[1] - 0.66) * 0.15] })], [0.09, 0.63, 0.1], false);
    const az = (y) => spineZ(y) + 0.034;
    v("vaorta", [tube(2200, crv([[0.0, 0.7, 0.045], [-0.012, 0.77, 0.045], [0.0, 0.825, 0.02], [0.028, 0.815, -0.012], [0.036, 0.75, az(0.75) - 0.002], [0.03, 0.6, az(0.6)], [0.014, 0.4, az(0.4)], [0.006, 0.28, az(0.28)], [0.004, 0.15, az(0.15)]]), (t) => 0.0175 - 0.0055 * t), ...Array.from({ length: 9 }, (_, i) => both(tube(130, (t) => ribPath(i + 2, -0.01, 0.6)(t), (t) => 0.0035 - 0.0018 * t)))], [0.05, 0.55, 0], false);
    v("vpulm", [pipe([[0.02, 0.7, 0.07], [0.02, 0.755, 0.05], [0.012, 0.775, 0.02]], 0.0155, 0.014, 400), ...both(pipe([[0.012, 0.775, 0.02], [0.06, 0.765, 0.005], [0.1, 0.75, 0.0]], 0.011, 0.008, 260)).G.map((g) => ({ G: [g] })), both(merge(...fan([0.1, 0.75, 0], [[0.15, 0.83, 0.01], [0.17, 0.74, 0.03], [0.17, 0.66, 0.03], [0.14, 0.6, -0.03], [0.13, 0.64, 0.06], [0.16, 0.78, -0.03]], 0.006)))], [0.12, 0.8, 0.04], false);

    v("carotids", [pipe([[0.01, 0.825, 0.015], [0.03, 0.9, 0.015], [0.038, 1.0, 0.008], [0.042, 1.075, 0.005]], 0.0095, 0.0085, 500), pipe([[0.042, 1.075, 0.005], [0.048, 1.13, -0.008], [0.04, 1.2, -0.015], [0.03, 1.26, 0.0]], 0.007, 0.005, 300), pipe([[0.042, 1.075, 0.005], [0.054, 1.13, 0.02], [0.085, 1.2, 0.02], [0.115, 1.3, 0.02]], 0.0062, 0.003, 400),
      ...fan([0.115, 1.3, 0.02], [[0.1, 1.42, 0.06], [0.11, 1.42, -0.02], [0.125, 1.36, -0.06]], 0.0035, 0.0014), ...fan([0.054, 1.13, 0.02], [[0.06, 1.19, 0.11], [0.03, 1.16, 0.1], [0.08, 1.23, -0.1]], 0.0038, 0.0016), ...fan([0.03, 1.26, 0.0], [[0.02, 1.4, 0.09], [0.07, 1.38, 0.05], [0.085, 1.34, -0.03], [0.02, 1.44, 0.0]], 0.0042, 0.0016)], [0.06, 1.03, 0.03]);
    v("vertebrala", [pipe([[0.07, 0.91, -0.005], [0.04, 0.99, -0.03], [0.026, 1.06, -0.035], [0.03, 1.15, -0.05], [0.006, 1.215, -0.02]], 0.0048, 0.0042, 500), pipe([[0.006, 1.215, -0.02], [0.002, 1.265, -0.01], [0.03, 1.29, -0.05], [0.03, 1.32, -0.11]], 0.0045, 0.002, 260)], [0.04, 1.1, -0.06]);
    const elbow = [0.385, 0.4, 0.022];
    v("brachiala", [pipe([[0.022, 0.83, 0.005], [0.06, 0.91, -0.005], [0.14, 0.915, 0.0], [0.23, 0.885, 0.0], [0.295, 0.845, 0.0], [0.33, 0.68, 0.005], [0.36, 0.5, 0.015], elbow], 0.0115, 0.0072, 900), pipe([[0.3, 0.83, -0.005], [0.35, 0.72, -0.04], [0.385, 0.55, -0.03], [0.4, 0.42, -0.02]], 0.0045, 0.002, 300), pipe([[0.06, 0.91, 0.0], [0.035, 0.84, 0.09], [0.035, 0.65, 0.125], [0.045, 0.45, 0.125]], 0.004, 0.002, 400), ...fan([0.28, 0.86, 0], [[0.24, 0.75, 0.06], [0.26, 0.7, -0.02], [0.25, 0.78, -0.08]], 0.0045)], [0.34, 0.68, 0.03]);
    const rw = [0.462, -0.06, 0.06], uw = [0.44, -0.06, 0.014];
    const arch = (y) => pipe([[uw[0] + 0.01, -0.12, 0.018], [0.456, y, 0.035], [0.456, y, 0.06], [0.46, -0.11, 0.078]], 0.0034, 0.0028, 200);
    v("radulna", [pipe([elbow, [0.425, 0.25, 0.04], [0.45, 0.08, 0.052], rw, [0.46, -0.11, 0.078]], 0.0058, 0.0036, 600), pipe([elbow, [0.395, 0.25, 0.0], [0.42, 0.08, 0.0], uw, [0.45, -0.12, 0.018]], 0.006, 0.0036, 600), arch(-0.165), arch(-0.14), ...[0, 1, 2, 3].flatMap((f) => [0.006, -0.006].map((d) => pipe([[0.456, -0.16, 0.025 + f * 0.015], ...FINGER(f).map((p) => [p[0] - 0.004, p[1], p[2] + d])], 0.0022, 0.0011, 110))), pipe([[0.46, -0.11, 0.078], [0.45, -0.15, 0.092], [0.438, -0.197, 0.107]], 0.0024, 0.0012, 110)], [0.47, 0.1, 0.06]);

    const cz = az(0.345);
    v("coeliac", [pipe([[0.011, 0.345, cz], [0.012, 0.35, cz + 0.035]], 0.0085, 0.0075, 160), pipe([[0.012, 0.35, cz + 0.035], [-0.03, 0.36, cz + 0.045], [-0.07, 0.42, cz + 0.05]], 0.006, 0.004, 260), pipe([[0.012, 0.35, cz + 0.035], [0.06, 0.37, cz + 0.02], [0.1, 0.355, cz - 0.0], [0.15, 0.39, cz - 0.035]], 0.006, 0.004, 400), pipe([[0.012, 0.35, cz + 0.035], [0.04, 0.42, cz + 0.05], [0.09, 0.4, cz + 0.07], [0.06, 0.32, cz + 0.08]], 0.0042, 0.002, 300), pipe([[-0.035, 0.36, cz + 0.045], [-0.04, 0.3, cz + 0.06], [0.03, 0.27, cz + 0.08], [0.09, 0.32, cz + 0.07]], 0.0038, 0.002, 300), ...fan([-0.07, 0.42, cz + 0.05], [[-0.15, 0.48, 0.04], [-0.12, 0.5, 0.07], [-0.02, 0.47, 0.08], [-0.17, 0.44, 0.0]], 0.0036), ...fan([0.15, 0.39, cz - 0.035], [[0.175, 0.43, -0.05], [0.18, 0.39, -0.06], [0.17, 0.35, -0.05]], 0.003)], [0.06, 0.39, 0.05], false);
    const sm = [0.0, 0.2, 0.06];
    v("vsma", [pipe([[0.01, 0.315, az(0.315)], [0.008, 0.29, 0.02], [0.0, 0.24, 0.05], sm, [-0.04, 0.08, 0.06]], 0.0075, 0.0035, 500), ...Array.from({ length: 9 }, (_, k) => pipe([[0.002 - k * 0.004, 0.23 - k * 0.016, 0.055], [0.05, 0.2 - k * 0.024, 0.075], [0.1 - (k % 3) * 0.012, 0.17 - k * 0.028, 0.07 + (k % 2) * 0.02]], 0.0034, 0.0014, 140)), ...[[-0.12, 0.26, 0.07], [-0.14, 0.17, 0.05], [-0.13, 0.06, 0.04]].map((e, k) => pipe([[-0.002, 0.22 - k * 0.05, 0.058], [-0.07, 0.22 - k * 0.06, 0.075], e], 0.0038, 0.0016, 200))], [0.03, 0.2, 0.1], false);
    v("vima", [pipe([[0.008, 0.205, az(0.205)], [0.025, 0.17, 0.03], [0.035, 0.08, 0.02], [0.02, -0.02, -0.02], [0.005, -0.1, -0.05]], 0.0045, 0.0025, 400), ...fan([0.028, 0.14, 0.03], [[0.14, 0.2, 0.03], [0.145, 0.1, 0.03], [0.12, 0.02, 0.03], [0.09, -0.03, 0.02]], 0.003)], [0.1, 0.09, 0.05], false);
    v("vrenal", [pipe([[0.006, 0.285, az(0.285)], [0.04, 0.28, -0.015], [0.075, 0.26, -0.04]], 0.006, 0.005, 260), ...fan([0.075, 0.26, -0.04], [[0.11, 0.3, -0.05], [0.12, 0.27, -0.05], [0.12, 0.24, -0.05], [0.11, 0.21, -0.05]], 0.003)], [0.09, 0.31, -0.02]);
    v("viliac", [pipe([[0.004, 0.155, az(0.15)], [0.03, 0.09, -0.005], [0.05, 0.04, -0.01]], 0.0095, 0.0085, 300), pipe([[0.05, 0.04, -0.01], [0.085, -0.04, 0.03], [0.118, -0.125, 0.075]], 0.0082, 0.0078, 300), pipe([[0.05, 0.04, -0.01], [0.055, -0.02, -0.05], [0.07, -0.08, -0.07]], 0.0062, 0.004, 260), ...fan([0.065, -0.06, -0.065], [[0.13, -0.06, -0.12], [0.12, -0.15, -0.12], [0.03, -0.13, 0.0], [0.04, -0.19, -0.04], [0.09, -0.16, 0.0]], 0.0038)], [0.1, 0.0, 0.03]);
    v("femorala", [pipe([[0.118, -0.125, 0.075], [0.118, -0.3, 0.065], [0.1, -0.55, 0.035], [0.11, -0.75, -0.02]], 0.0085, 0.0072, 700), pipe([[0.118, -0.19, 0.075], [0.145, -0.28, 0.03], [0.14, -0.5, -0.005], [0.14, -0.68, -0.02]], 0.0062, 0.0028, 500), ...fan([0.142, -0.28, 0.03], [[0.2, -0.25, 0.05], [0.2, -0.45, 0.05], [0.09, -0.26, -0.05], [0.19, -0.38, -0.03]], 0.0038)], [0.13, -0.42, 0.08]);
    v("popliteala", [pipe([[0.11, -0.75, -0.02], [0.13, -0.88, -0.035], [0.13, -0.97, -0.03]], 0.0072, 0.0065, 300), pipe([[0.13, -0.97, -0.03], [0.145, -1.0, 0.012], [0.145, -1.2, 0.02], [0.135, -1.41, 0.02], [0.135, -1.452, 0.08], [0.125, -1.465, 0.14]], 0.0048, 0.0026, 700), pipe([[0.13, -0.97, -0.03], [0.118, -1.15, -0.028], [0.1, -1.41, -0.035], [0.11, -1.47, 0.0], [0.135, -1.482, 0.08]], 0.005, 0.0028, 700), pipe([[0.127, -1.02, -0.03], [0.15, -1.15, -0.025], [0.158, -1.4, -0.03]], 0.0036, 0.002, 400), ...fan([0.13, -0.88, -0.035], [[0.085, -0.86, 0.04], [0.175, -0.86, 0.04], [0.09, -0.92, 0.04], [0.172, -0.92, 0.04]], 0.0028)], [0.16, -1.15, 0.05]);

    v("jugulars", [pipe([[0.05, 1.21, -0.025], [0.058, 1.1, -0.002], [0.052, 0.98, 0.016], [0.055, 0.89, 0.02]], 0.0085, 0.0105, 500), pipe([[0.095, 1.17, 0.0], [0.085, 1.08, 0.015], [0.08, 0.97, 0.02], [0.09, 0.9, 0.012]], 0.0045, 0.0052, 400), ...fan([0.095, 1.17, 0], [[0.12, 1.3, -0.02], [0.06, 1.18, 0.1], [0.11, 1.26, -0.09]], 0.0036)], [0.1, 1.06, 0.03]);
    v("vsvc", [pipe([[-0.055, 0.89, 0.02], [-0.048, 0.84, 0.035], [-0.045, 0.79, 0.04], [-0.04, 0.71, 0.045]], 0.0115, 0.0145, 500), pipe([[0.055, 0.89, 0.02], [0.02, 0.865, 0.045], [-0.044, 0.83, 0.038]], 0.0105, 0.0115, 400), both(pipe([[0.055, 0.89, 0.02], [0.14, 0.9, 0.014], [0.23, 0.87, 0.014], [0.29, 0.83, 0.008]], 0.0095, 0.007, 400))], [-0.08, 0.8, 0.06], false);
    const iz = (y) => spineZ(y) + 0.038;
    v("vivc", [tube(1400, crv([[-0.035, 0.64, 0.045], [-0.034, 0.55, 0.01], [-0.03, 0.4, iz(0.4)], [-0.026, 0.25, iz(0.25)], [-0.02, 0.12, iz(0.12)]]), (t) => 0.0165 - 0.0035 * t), pipe([[-0.027, 0.27, iz(0.27)], [0.02, 0.285, 0.015], [0.075, 0.255, -0.03]], 0.0075, 0.006, 260), pipe([[-0.027, 0.27, iz(0.27)], [-0.05, 0.268, -0.01], [-0.078, 0.255, -0.03]], 0.0075, 0.006, 200), ...[[-0.14, 0.5, 0.02], [-0.07, 0.53, 0.07], [-0.0, 0.5, 0.07]].map((e) => pipe([[-0.034, 0.535, 0.008], [lerp(-0.034, e[0], 0.5), 0.53, 0.03], e], 0.007, 0.003, 200))], [-0.06, 0.4, 0.02], false);
    v("azygosv", [tube(800, crv([[-0.018, 0.33, iz(0.33) - 0.01], [-0.018, 0.55, spineZ(0.55) + 0.028], [-0.02, 0.74, spineZ(0.74) + 0.03], [-0.045, 0.79, -0.01], [-0.045, 0.785, 0.035]]), () => 0.0055), ...Array.from({ length: 6 }, (_, i) => tube(130, (t) => { const p = ribPath(i + 3, -0.004, 0.45)(t); return [-p[0], p[1], p[2]]; }, () => 0.0024))], [-0.06, 0.6, -0.05], false);
    v("armveins", [pipe([[0.48, -0.14, 0.07], [0.474, 0.0, 0.066], [0.455, 0.2, 0.05], [0.425, 0.4, 0.04], [0.415, 0.6, 0.045], [0.39, 0.8, 0.06], [0.3, 0.88, 0.045], [0.25, 0.87, 0.016]], 0.004, 0.0052, 900), pipe([[0.478, -0.14, 0.02], [0.445, 0.02, -0.01], [0.39, 0.25, -0.03], [0.365, 0.4, -0.005], [0.345, 0.55, -0.005], [0.31, 0.75, -0.004]], 0.004, 0.0055, 800), pipe([[0.432, 0.36, 0.044], [0.4, 0.4, 0.045], [0.364, 0.44, 0.012]], 0.0048, 0.0048, 260), ...[0, 1, 2, 3].map((f) => pipe([[0.484, -0.19, 0.018 + f * 0.021], [0.49, -0.155, 0.03 + f * 0.013], [0.48, -0.12, f < 2 ? 0.025 : 0.066]], 0.0024, 0.003, 120))], [0.46, 0.4, 0.06]);
    v("portalv", [pipe([[-0.005, 0.3, 0.045], [-0.03, 0.35, 0.045], [-0.06, 0.42, 0.045]], 0.0095, 0.0085, 300), pipe([[0.15, 0.38, -0.04], [0.09, 0.335, 0.0], [0.03, 0.315, 0.035], [-0.005, 0.3, 0.045]], 0.0055, 0.0068, 400), pipe([[-0.05, 0.08, 0.055], [-0.015, 0.18, 0.06], [-0.01, 0.25, 0.055], [-0.005, 0.3, 0.045]], 0.004, 0.0072, 400), pipe([[0.06, 0.06, 0.02], [0.055, 0.2, 0.025], [0.04, 0.315, 0.028]], 0.003, 0.0042, 300), ...fan([-0.06, 0.42, 0.045], [[-0.16, 0.46, 0.03], [-0.13, 0.49, 0.07], [-0.1, 0.5, -0.01], [0.0, 0.48, 0.08]], 0.0055, 0.002), ...[[0.08, 0.16, 0.08], [0.06, 0.1, 0.085], [-0.1, 0.18, 0.07]].map((e) => pipe([[-0.01, 0.22, 0.058], [lerp(0, e[0], 0.5), e[1] + 0.02, 0.078], e], 0.0036, 0.0016, 160))], [-0.08, 0.36, 0.08], false);
    v("legdeep", [pipe([[-0.018, 0.12, iz(0.12)], [0.022, 0.06, -0.02], [0.065, -0.03, 0.01], [0.1, -0.13, 0.068]], 0.0105, 0.0092, 400), pipe([[0.1, -0.13, 0.068], [0.103, -0.3, 0.055], [0.11, -0.55, 0.02], [0.125, -0.76, -0.03], [0.14, -0.88, -0.045], [0.136, -1.0, -0.042]], 0.0092, 0.007, 900), pipe([[0.136, -1.0, -0.042], [0.126, -1.2, -0.04], [0.106, -1.41, -0.045]], 0.0052, 0.003, 400), pipe([[0.136, -1.0, -0.042], [0.156, -1.15, -0.035], [0.162, -1.4, -0.038]], 0.0042, 0.0025, 400), pipe([[0.032, 0.05, -0.02], [0.05, -0.03, -0.06], [0.08, -0.1, -0.08]], 0.0066, 0.004, 240)], [0.15, -0.62, -0.03]);
    v("saphenous", [pipe([[0.12, -1.455, 0.12], [0.098, -1.42, 0.025], [0.088, -1.2, 0.005], [0.08, -0.95, -0.02], [0.072, -0.8, -0.015], [0.065, -0.5, 0.04], [0.095, -0.2, 0.085], [0.1, -0.15, 0.08]], 0.0038, 0.006, 1100), pipe([[0.175, -1.455, 0.07], [0.17, -1.43, -0.03], [0.15, -1.2, -0.08], [0.14, -0.96, -0.078], [0.138, -0.89, -0.05]], 0.003, 0.0042, 600), ...[[-1.1, 0.12, 0.03], [-1.25, 0.13, 0.03], [-0.6, 0.13, 0.095]].map(([y, x, z]) => pipe([[0.083, y, 0.0], [x - 0.02, y - 0.05, z], [x, y - 0.14, z]], 0.0026, 0.0014, 160))], [0.06, -1.1, 0.02]);
    const nodes = [];
    for (const [c, k, sx] of [[[0.07, 1.0, 0.02], 7, 0.02], [[0.25, 0.82, 0.0], 8, 0.035], [[0.1, -0.16, 0.085], 7, 0.03], [[0.03, 0.2, 0.01], 5, 0.02]]) for (let i = 0; i < k; i++) for (const s of [1, -1]) nodes.push(ellipsoidVolume(60, [s * (c[0] + (rnd() - 0.5) * sx * 1.6), c[1] + (rnd() - 0.5) * 0.11, c[2] + (rnd() - 0.5) * 0.03], [0.007, 0.0105, 0.007]));
    v("thoracicd", [tube(900, crv([[-0.004, 0.27, iz(0.27) - 0.005], [-0.004, 0.45, spineZ(0.45) + 0.026], [0.0, 0.65, spineZ(0.65) + 0.028], [0.022, 0.82, spineZ(0.82) + 0.03], [0.05, 0.92, -0.002], [0.062, 0.895, 0.018]]), (t) => (t < 0.08 ? 0.0075 : 0.0036)), ...nodes], [0.1, 0.92, 0.04], false);

    M.heartC = new V3(0.035, 0.66, 0.055);
    M.artPath = crv([[0, 0.7, 0.045], [0, 0.82, 0.02], [0.036, 0.75, -0.04], [0.014, 0.4, -0.026], [0.004, 0.155, 0], [0.05, 0.04, -0.01], [0.118, -0.125, 0.075], [0.1, -0.55, 0.035], [0.13, -0.9, -0.035], [0.145, -1.1, 0.018], [0.135, -1.452, 0.08]]);
    M.venPath = crv([[0.12, -1.47, 0.1], [0.106, -1.41, -0.045], [0.136, -1.0, -0.042], [0.11, -0.55, 0.02], [0.1, -0.13, 0.068], [0.022, 0.06, -0.02], [-0.026, 0.25, 0.01], [-0.03, 0.4, -0.02], [-0.035, 0.66, 0.05]]);
    M.flow = Array.from({ length: 26 }, () => sprite("vessels", 0xff5a5a, 0.05));
    addFrame("vessels", -1.6, 0.8);
  }
  return M;
}

/* ================================================================
   Animations
   ================================================================ */

export function anims(M, { L, glow, scaleAbout }) {
  const gauss = (x, m, w) => Math.exp(-(((x - m) / w) ** 2));
  const bladderParts = ["detrusor", "urothelium", "bperit", "urine", "vesicala"];
  const noVoid = () => L("detrusor") || L("pelvicn") || L("burethra");
  const sweatOn = () => !L("sweat"), vesselOn = () => !L("dermvess");
  const reflexOff = () => L("femoraln") || L("ncns") || L("lumbosacral");
  const noFlow = () => L("vheart") || L("vaorta");
  return {
    bladder: {
      button: "💧 fill & empty", title: "BLADDER PRESSURE", dur: 9.4, intro: "Press 💧 fill & empty to run one storage and voiding cycle.",
      chart: {
        x0: 0, x1: 9, y0: 0, y1: 60, color: "#ffe36e", yUnit: "cmH₂O", xLabel: "filling → voiding", ticks: [[50, "50"], [10, "10"]],
        fn: (x) => (x < 6 ? 3 + 5 * (x / 6) ** 2 : noVoid() ? 8 + 8 * clamp01((x - 6) / 2) : 8 * clamp01(7.6 - x) + 40 * gauss(x, 7, 0.75)),
        notes: [[0.3, 18, "stays low while filling", "#cfd8dc"], [5.2, 22, "urge", "#ffd54f"]], segs: [[0, 6, "storage"], [6, 9, "voiding"]],
      },
      progress: (t) => t / 9,
      steps: [[0, "1 · Storage: sympathetic nerves (T11–L2) relax the detrusor (β3) and close the neck (α1). The ureters drip urine in."], [2.6, "2 · Rugae flatten and the wall stretches, so pressure barely rises (compliance)."], [4.4, "3 · Stretch receptors signal through the pelvic nerves (S2–S4): first urge at ~150–200 mL. The external sphincter holds on."], [6, "4 · Voiding: the pontine micturition centre fires. The detrusor contracts (M3) and both sphincters relax."], [8.2, "5 · Empty: normally almost nothing is left behind. The sphincters close and filling starts again."]],
      update(t) {
        const stuck = noVoid(), k = t < 6 ? lerp(0.66, 1, t / 6) : stuck ? 1 + 0.04 * clamp01((t - 6) / 2) : lerp(1, 0.58, clamp01((t - 6) / 2.2));
        for (const id of bladderParts) scaleAbout(M[id], k, k, k, M.pivot);
        for (const id of ["trigone", "uorif"]) scaleAbout(M[id], lerp(1, k, 0.5), lerp(1, k, 0.5), k, M.pivot);
        glow(M.detrusor, t > 6 && t < 8.2 && !stuck, 1.4); glow(M.pelvicn, t > 4.4 && t < 7.5 && !L("pelvicn"), 1.6);
        glow(M.intsph, t < 6 && !L("intsph"), 1.3); glow(M.extsph, t > 4.4 && t < 6 && !L("extsph"), 1.5);
        M.drops.forEach((d, i) => {
          const f = (t * 0.7 + i / 8) % 1;
          if (t < 6 && i < 4 && !L("bureters")) { const s = i % 2 ? -1 : 1; d.visible = true; d.position.set(s * lerp(0.17, 0.06, f), lerp(-0.05, -0.25, f), -0.25 + 0.15 * f); }
          else if (t > 6.2 && t < 8.3 && !stuck) { d.visible = true; d.position.set(0, lerp(-0.35, -0.9, f), f > 0.7 ? (f - 0.7) * 0.8 : 0.01); }
          else d.visible = false;
        });
      },
      end() { for (const id of [...bladderParts, "trigone", "uorif"]) scaleAbout(M[id], 1, 1, 1, M.pivot); for (const id of ["detrusor", "pelvicn", "intsph", "extsph"]) glow(M[id], false); M.drops.forEach((d) => (d.visible = false)); },
    },
    skin: {
      button: "🌡 heat, then cold", title: "SKIN BLOOD FLOW", dur: 9.4, intro: "Press 🌡 heat, then cold to see how skin controls body temperature.",
      chart: {
        x0: 0, x1: 9, y0: 0, y1: 8, color: "#ff8a65", yUnit: "L/min", xLabel: "warm → hot → cold", ticks: [[6, "6"], [0.3, "0.3"]],
        fn: (x) => (vesselOn() ? 0.3 + 6 * clamp01((x - 1) / 2.4) ** 1.5 * (1 - clamp01((x - 4.8) / 1.3)) - 0.2 * clamp01((x - 5.6) / 1) : 0),
        notes: [[2.9, 7, "vasodilation", "#ff8a65"], [6.6, 1.6, "vasoconstriction", "#80d8ff"]], segs: [[1, 4.8, "hot"], [4.8, 9, "cold"]],
      },
      progress: (t) => t / 9,
      steps: [[0, "1 · At rest, the skin gets about 0.3 L of blood a minute."], [1, "2 · Heat: the hypothalamus releases vasoconstrictor tone. Dermal vessels and AV shunts open, bringing warm blood to the surface."], [2.4, "3 · Sympathetic CHOLINERGIC fibres switch on eccrine glands. Evaporating sweat carries the heat away."], [4.8, "4 · Cold: noradrenaline (α1) clamps the vessels down and sweating stops, keeping heat in the core."], [6.2, "5 · Arrector pili pull the hairs upright (goosebumps). In humans, shivering and clothing do far more."]],
      update(t) {
        const hot = clamp01((t - 1) / 1.6) * (1 - clamp01((t - 4.8) / 1)), cold = clamp01((t - 6) / 0.9);
        glow(M.dermvess, hot > 0.1 && vesselOn(), 1 + 0.7 * hot); glow(M.sweat, t > 2.4 && t < 4.9 && sweatOn(), 1.5); glow(M.arrector, cold > 0 && !L("arrector"), 1 + 0.6 * cold);
        M.sweatDrops.forEach((d, i) => { const f = (t * 0.55 + i / 6) % 1; d.visible = t > 2.6 && t < 5.2 && sweatOn(); d.position.set(M.pore[0] + (i % 3 - 1) * 0.02 * f, M.pore[1] + 0.4 * f, M.pore[2]); d.material.opacity = 1 - f; });
        const a = L("arrector") ? 0 : -0.3 * cold, r = M.hairRoot;
        M.hairshaft.points.rotation.z = a * 0.25; // a small lift about the mid-follicle
        M.hairshaft.points.position.set(r.x - (r.x * Math.cos(a * 0.25) - r.y * Math.sin(a * 0.25)), r.y - (r.x * Math.sin(a * 0.25) + r.y * Math.cos(a * 0.25)), 0);
      },
      end() { for (const id of ["dermvess", "sweat", "arrector"]) glow(M[id], false); M.sweatDrops.forEach((d) => (d.visible = false)); M.hairshaft.points.rotation.z = 0; M.hairshaft.points.position.set(0, 0, 0); },
    },
    nerves: {
      button: "🔨 test the knee jerk", title: "QUADRICEPS ACTIVITY (EMG)", dur: 7.4, intro: "Press 🔨 test the knee jerk to follow a stretch reflex to the cord and back.",
      chart: {
        x0: 0, x1: 100, y0: -1.2, y1: 1.2, color: "#fff176", yUnit: "mV", xLabel: "time after the tap (ms) →", ticks: [[1, "+1"], [0, "0"], [-1, "−1"]],
        fn: (x) => (reflexOff() ? 0 : 1.05 * Math.sin((x - 22) * 0.62) * gauss(x, 29, 6.5) * (x > 20 ? 1 : 0)), notes: [[1, 0.25, "tap", "#ffffff"], [38, 0.8, "reflex contraction", "#fff176"]],
      },
      progress: (t) => (t < 5.1 ? (t / 5.1) * 0.21 : 0.21 + (t - 5.1) / 2), // the trace fires when the motor signal arrives
      steps: [[0, "1 · The hammer stretches the quadriceps tendon, and muscle spindles fire."], [1, "2 · Ia sensory fibres race up the femoral nerve (up to ~120 m/s) to the cord at L3–L4."], [2.8, "3 · ONE synapse: Ia directly excites the α motor neuron. An interneuron inhibits the hamstrings at the same time (reciprocal inhibition)."], [3.6, "4 · The motor signal returns down the femoral nerve."], [5.1, "5 · The quadriceps twitches and the knee extends. Absent jerk = LMN or sensory lesion; brisk jerk = UMN lesion."]],
      update(t) {
        const off = reflexOff(), up = clamp01((t - 0.8) / 2), down = clamp01((t - 3.5) / 1.6), stop = off ? 0.45 : 1;
        M.quadFlash.visible = t < 0.7 || (!off && t > 5.1 && t < 6.4);
        if (t < 0.7) { M.quadFlash.position.set(...M.knee); M.quadFlash.material.color.set(0xffffff); } else { M.quadFlash.position.set(0.14, -0.5, 0.08); M.quadFlash.material.color.set(0xff6e6e); }
        M.nDot.visible = t > 0.8 && (off ? t < 2.6 : t < 5.1);
        M.nDot.position.set(...M.afferent(t < 3.5 ? Math.min(stop, up) : 1 - down));
        M.nDot.material.color.set(t < 3.5 ? 0x80d8ff : 0xfff176);
        M.nDot2.visible = !off && t > 3.5 && t < 5.1; M.nDot2.position.set(...M.inhib(down));
        glow(M.femoraln, t > 0.8 && t < 5.1 && !off, 1.4); glow(M.ncns, t > 2.7 && t < 3.6 && !off, 1.25);
      },
      end() { for (const k of ["nDot", "nDot2", "quadFlash"]) M[k].visible = false; glow(M.femoraln, false); glow(M.ncns, false); },
    },
    vessels: {
      button: "🩸 follow the blood", title: "PRESSURE ALONG THE CIRCULATION", dur: 9, intro: "Press 🩸 follow the blood for one trip from the heart to the foot and back.",
      chart: {
        x0: 0, x1: 100, y0: 0, y1: 140, color: "#ff6e6e", yUnit: "mmHg", xLabel: "distance from the heart →", ticks: [[120, "120"], [80, "80"], [5, "5"]],
        fn: (x) => { if (noFlow()) return 5; const mean = x < 28 ? 95 - x * 0.1 : x < 52 ? lerp(92.2, 34, (x - 28) / 24) : x < 66 ? lerp(34, 15, (x - 52) / 14) : lerp(15, 3, (x - 66) / 34); return mean + 23 * Math.sin(x * 1.6) * (x < 28 ? 1 + x * 0.006 : Math.max(0, 1.168 - (x - 28) / 18)); },
        notes: [[34, 112, "biggest drop: arterioles", "#ffd54f"]], segs: [[0, 28, "arteries"], [28, 52, "arterioles"], [52, 66, "caps"], [66, 100, "veins"]],
      },
      progress: (t) => t / 8.6,
      steps: [[0, "1 · The left ventricle ejects ~70 mL into the aorta. The elastic wall stretches, then recoils to keep flow going in diastole."], [2, "2 · Large arteries lose little pressure. The pulse you feel at the foot is a wave that travels far faster than the blood."], [3.6, "3 · Arterioles are the main resistance vessels: small changes in radius have huge effects (resistance ∝ 1/r⁴)."], [4.8, "4 · Capillaries: thin walls and a vast total area make flow slow, so gases and nutrients can exchange."], [6, "5 · Veins hold ~65–70% of the blood at low pressure. Valves, the calf pump and breathing bring it back to the right atrium."]],
      update(t) {
        const off = noFlow(), cut = L("femorala") || L("viliac") ? 0.56 : L("popliteala") ? 0.82 : 1, clot = L("legdeep") || L("vivc");
        const b = off ? 0 : Math.max(0, Math.sin(t * 7.5)) ** 3;
        scaleAbout(M.vheart, 1 - 0.1 * b, 1 - 0.1 * b, 1 - 0.1 * b, M.heartC);
        M.flow.forEach((d, i) => {
          const u = t / 8.2 - (i / 26) * 0.28;
          if (off || u < 0 || u > 1) { d.visible = false; return; }
          const art = u < 0.5, k = art ? u * 2 : (u - 0.5) * 2;
          d.visible = art ? k <= cut : cut === 1 && (!clot || k < 0.35);
          d.position.set(...(art ? M.artPath(k) : M.venPath(k)));
          d.material.color.set(art ? 0xff5a5a : 0x6aa5ff);
        });
        glow(M.vaorta, t < 2 && !off, 1.2); glow(M.popliteala, t > 2.8 && t < 4.4 && !off && cut === 1, 1.3); glow(M.vivc, t > 6.4 && t < 8.2 && !off && !clot, 1.3);
      },
      end() { scaleAbout(M.vheart, 1, 1, 1, M.heartC); M.flow.forEach((d) => (d.visible = false)); for (const id of ["vaorta", "popliteala", "vivc"]) glow(M[id], false); },
    },
  };
}
