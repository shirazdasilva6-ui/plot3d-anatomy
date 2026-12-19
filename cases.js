// Patient cases for "Treat Shiraz", and the rules that decide how the patient responds.
// Severity: 0 = well, 1 = as they arrived, 2 = needs the intensive care team.
// Every triple [well, arrival, critical] is blended by severity.

// Ask / examine / test: the art is drawn next to the finding
const A = (id, label, min, art, find, o = {}) => ({ id, label, min, art, find, ...o });
// Treatment: w = share of the recovery it gives, steps = the three-part illustration
const T = (id, label, min, o, why, steps) => ({ id, label, min, treat: true, why, steps, ...o });

export const CASES = [
  {
    id: "chest", icon: "heart:hurt", title: "Crushing chest pain", level: "Core", drift: 0.012, rhythm: "st",
    intro: "Shiraz was gardening when a heavy pain spread across the chest and into the left arm 50 minutes ago. Shiraz is sweaty, grey and feels sick.",
    answer: "Heart attack (inferior STEMI)", options: ["Heart attack (inferior STEMI)", "Acid reflux", "Aortic dissection", "Pericarditis", "Panic attack"],
    dxWhy: "ST elevation in II, III and aVF means a blocked artery, usually the right coronary, is starving the inferior wall.",
    v: { hr: [72, 58, 40], sys: [124, 98, 66], dia: [78, 62, 40], rr: [14, 22, 32], spo2: [98, 96, 86], temp: [36.8, 36.7, 36.2], gcs: [15, 15, 11] },
    skin: ["#b9a596", "#8f8d92"],
    organs: {
      heart: [0.75, 1, "The inferior wall has no blood supply. Muscle starts to die within about 20–40 minutes, and more is lost every minute the artery stays shut."],
      vessels: [0.35, 0.8, "The weakened pump, with the right ventricle involved, lets blood pressure fall."],
      lungs: [0.1, 0.6, "Clear now. If the left ventricle fails, fluid backs up into the lungs."],
      kidneys: [0.1, 0.6, "Low pressure means less blood to filter, so urine output falls."],
      brain: [0.05, 0.5, "Still perfused, but low pressure will cause drowsiness."],
    },
    look: [
      A("history", "Ask about the pain", 2, "person", "Heavy, central, 8/10, into the left arm and jaw. Not changed by breathing or position. Smoker, high blood pressure. No allergies.", { key: true }),
      A("pulse", "Feel the hands and pulse", 1, "artery:narrow", "Cool, clammy hands. Pulse 58 and weak but equal in both arms.", { organ: "vessels" }),
      A("chestx", "Listen to the heart and lungs", 2, "steth", "Heart sounds normal, no murmur. Lungs clear, but the neck veins are raised: a clue that the right ventricle is struggling.", { organ: "heart" }),
    ],
    tests: [
      A("ecg", "12-lead ECG, with right-sided leads", 3, "ecg:st", "ST elevation in II, III and aVF, and in V4R. An inferior STEMI with right ventricular involvement.", { key: true, organ: "heart" }),
      A("bloods", "Send bloods, don't wait for them", 3, "vial", "Full blood count, kidney function, clotting and troponin sent. Results will follow.", {}),
      A("trop", "Wait for the troponin result", 45, "clock", "Troponin is very high. The ECG had already given the answer, and waiting cost heart muscle.", { slow: true }),
      A("cxr", "Portable chest X-ray", 8, "scan", "Normal heart size, normal mediastinum, clear lungs.", { organ: "lungs" }),
    ],
    treat: [
      T("aspirin", "Aspirin 300 mg, chewed", 1, { w: 0.2, target: "heart" }, "Aspirin stops platelets sticking together, so the clot stops growing. It lowers the risk of dying.", [["pill", "Aspirin chewed"], ["cell:platelet", "Platelets stop clumping"], ["artery:clot", "Clot stops growing"]]),
      T("pci", "Call the cath lab: open the artery (PCI)", 25, { w: 0.6, needs: ["ecg"], early: "The cath lab team asks what the ECG shows. Record one first.", target: "heart" }, "A balloon and stent reopen the artery. This is the treatment that saves the muscle, and every minute counts.", [["artery:clot", "Blocked artery"], ["artery:stent", "Balloon and stent"], ["heart:ok", "Blood returns to the muscle"]]),
      T("p2y12", "Second antiplatelet and heparin, with the cath team", 2, { w: 0.1, needs: ["ecg"], early: "Confirm the diagnosis on the ECG before adding strong blood thinners.", target: "vessels" }, "These keep the new stent open while it settles.", [["pill", "Second antiplatelet"], ["syringe", "Heparin"], ["artery:open", "Stent stays open"]]),
      T("morphine", "Small doses of IV morphine, with an anti-sickness drug", 3, { w: 0.1, fx: "drip" }, "Pain and fear drive adrenaline, which makes the heart work harder. Give small doses and watch the blood pressure.", [["syringe", "Small IV dose"], ["brain:ok", "Pain eases"], ["heart:hurt", "Heart works less hard"]]),
      T("gtn", "GTN spray under the tongue", 1, { harm: 0.25, target: "vessels" }, "The right ventricle is involved and pressure is already low. GTN widens the veins, less blood returns, and pressure drops sharply.", [["artery:wide", "Veins widen"], ["heart:hurt", "Less blood returns"], ["gauge:low", "Pressure falls"]]),
      T("o2", "High-flow oxygen", 1, { fx: "mask", mod: { spo2: 2 }, neutral: true }, "Saturation is already 96%. Extra oxygen doesn't help when the level is normal, so keep it for low saturations.", [["mask", "Oxygen on"], ["cell:red", "Blood already full"], ["heart:hurt", "Artery still blocked"]]),
      T("nsaid", "Ibuprofen for the pain", 1, { harm: 0.15 }, "Anti-inflammatory painkillers raise the risk of heart problems and bleeding. Avoid them in a heart attack.", [["pill", "Ibuprofen"], ["artery:clot", "More clotting risk"], ["heart:hurt", "Higher risk"]]),
    ],
    worse: [
      [1.35, "More of the heart wall has stopped moving. Blood pressure is falling.", [["artery:clot", "Artery still shut"], ["heart:hurt", "Less muscle pumping"], ["gauge:low", "Pressure falls"]]],
      [1.7, "Cardiogenic shock: the heart can no longer push enough blood to the brain and kidneys.", [["heart:hurt", "Pump failing"], ["kidney:hurt", "No urine"], ["brain:hurt", "Drowsy"]]],
    ],
    well: "The artery is open and the pain has gone. Shiraz moves to the coronary care unit with heart-protecting medicines and a cardiac rehab plan.",
    learn: ["Record a 12-lead ECG within 10 minutes of arrival.", "ST elevation goes to the cath lab. Don't wait for troponin.", "In an inferior STEMI, check the right-sided leads before any nitrate."],
  },
  {
    id: "liver", icon: "liver:hurt", title: "Yellow skin and confusion", level: "Advanced", drift: 0.004, rhythm: "sinus",
    intro: "Shiraz has felt sick and tired for ten days and turned yellow a week ago. Today the family noticed muddled speech and a flapping tremor.",
    answer: "Acute liver failure (hepatitis B)", options: ["Acute liver failure (hepatitis B)", "Gallstones", "Haemolytic anaemia", "Meningitis", "Low thyroid"],
    dxWhy: "Jaundice, a raised INR and confusion in someone with no earlier liver disease is acute liver failure. The virus test gives the cause.",
    v: { hr: [72, 104, 134], sys: [122, 98, 72], dia: [76, 54, 36], rr: [14, 22, 30], spo2: [98, 96, 90], temp: [36.8, 37.4, 38.5], gcs: [15, 13, 7], glu: [5.4, 2.9, 1.6] },
    skin: ["#d9b23a", "#b98f2c"],
    organs: {
      liver: [0.8, 1, "Most liver cells are injured. It can't clear bilirubin or ammonia, make clotting factors or release glucose."],
      brain: [0.45, 1, "Ammonia the liver should have cleared reaches the brain, whose cells swell. This is hepatic encephalopathy."],
      kidneys: [0.35, 0.85, "Widened vessels and low pressure starve the kidneys of blood."],
      vessels: [0.4, 0.8, "Inflammation widens the vessels, so pressure falls. Clotting factors run low, so bleeding is a risk."],
      pancreas: [0.1, 0.3, "Insulin still works, but there is no liver glucose to balance it, so blood sugar drops."],
      heart: [0.1, 0.5, "Beating fast to keep pressure up through widened vessels."],
    },
    look: [
      A("history", "Ask Shiraz and the family", 4, "person", "No alcohol, no regular medicines, no supplements. No earlier liver disease. Never vaccinated against hepatitis B.", { key: true }),
      A("flap", "Check alertness and look for a flap", 2, "brain:hurt", "Opens eyes to voice, muddled about the date, hands flap when held out: grade 2 encephalopathy.", { key: true, organ: "brain" }),
      A("belly", "Examine the abdomen", 2, "liver:hurt", "Tender under the right ribs. The liver edge is hard to feel: it may be shrinking.", { organ: "liver" }),
    ],
    tests: [
      A("glucose", "Fingerprick glucose", 1, "gauge:low", "2.9 mmol/L. Low. The liver has run out of stored glucose.", { key: true }),
      A("bloods", "Liver tests, INR, ammonia, kidney function", 15, "vial", "ALT 4,200, bilirubin 310, INR 3.8, ammonia 140, creatinine 160. The INR shows the liver has stopped making clotting factors.", { key: true, organ: "liver" }),
      A("virus", "Hepatitis virus tests", 20, "bug", "Hepatitis B surface antigen and core IgM positive: a new hepatitis B infection.", { key: true }),
      A("usliver", "Ultrasound of the liver", 15, "scan", "A small liver with open vessels and no blocked bile ducts.", { organ: "liver" }),
    ],
    treat: [
      T("glucose10", "IV glucose, with hourly checks", 5, { w: 0.2, fx: "drip", mod: { glu: 2.6 }, target: "brain" }, "The liver can't release glucose, so a steady drip protects the brain.", [["bag:clear", "Glucose drip"], ["gauge:up", "Sugar rises"], ["brain:ok", "Brain fuelled"]]),
      T("transplant", "Call the liver transplant centre early", 10, { w: 0.3, needs: ["bloods"], early: "The centre needs the INR, creatinine and grade of confusion. Get the bloods first.", target: "liver" }, "Some livers recover and some don't. Early transfer keeps the option of a transplant open.", [["phone", "Early call"], ["team", "Specialist team"], ["liver:ok", "A way back for the liver"]]),
      T("neuro", "High-dependency bed, head up 30°, watch the airway", 5, { w: 0.15, target: "brain" }, "Raising the head and keeping things calm limits brain swelling. If drowsiness deepens, the airway needs protecting.", [["bed", "Head up 30°"], ["brain:hurt", "Less swelling"], ["team", "Close watch"]]),
      T("antiviral", "Start a hepatitis B antiviral", 5, { w: 0.15, needs: ["virus"], early: "Find out which virus is responsible before choosing an antiviral.", target: "liver" }, "Tenofovir or entecavir stops the virus copying itself.", [["pill", "Antiviral"], ["bug", "Virus can't copy"], ["liver:ok", "Cells can regrow"]]),
      T("bpliver", "Careful IV fluids, then noradrenaline if needed", 10, { w: 0.1, fx: "drip", target: "kidneys" }, "Enough pressure keeps blood moving through the brain, the kidneys and the liver itself.", [["bag:clear", "Fluids"], ["gauge:up", "Pressure rises"], ["kidney:ok", "Kidneys filter"]]),
      T("cultures", "Take cultures and treat infection early", 5, { w: 0.1, target: "vessels" }, "A failing liver weakens the immune system. Infection is common and easy to miss.", [["vial", "Cultures"], ["syringe", "Antibiotics"], ["bug", "Infection held back"]]),
      T("sedate", "Lorazepam to settle the agitation", 2, { harm: 0.35, target: "brain" }, "Sedatives depend on the liver to clear them. They deepen the confusion, hide changes and can stop breathing.", [["syringe", "Sedative"], ["liver:hurt", "Not cleared"], ["brain:hurt", "Deeper confusion"]]),
      T("ffp", "Plasma to correct the INR, with no bleeding", 10, { neutral: true }, "Without bleeding or a procedure, plasma only hides the INR, which is the best guide to how the liver is doing.", [["bag:plasma", "Plasma given"], ["vial", "INR looks better"], ["liver:hurt", "Liver unchanged"]]),
    ],
    worse: [
      [1.35, "Ammonia is climbing. Shiraz is harder to wake.", [["liver:hurt", "Ammonia not cleared"], ["brain:hurt", "Brain cells swell"], ["person", "Hard to wake"]]],
      [1.7, "Several organs are failing together: liver, brain and kidneys.", [["liver:hurt", "Liver failing"], ["gauge:low", "Pressure falls"], ["kidney:hurt", "Kidneys stop filtering"]]],
    ],
    well: "Confusion is clearing and the INR is starting to fall. Shiraz is at the transplant centre, the liver is regrowing, and close contacts are being offered vaccination.",
    learn: ["Acute liver failure = jaundice + raised INR + confusion, without earlier liver disease.", "Check glucose early and often.", "Call the transplant centre early and avoid sedatives."],
  },
  {
    id: "bleed", icon: "stomach:hurt", title: "Vomiting blood", level: "Core", drift: 0.012, rhythm: "sinus",
    intro: "Shiraz has vomited blood twice this morning and feels faint. There have been black, tarry stools since yesterday.",
    answer: "Bleeding duodenal ulcer", options: ["Bleeding duodenal ulcer", "Nosebleed", "Gastroenteritis", "Appendicitis", "Coughing blood from the lungs"],
    dxWhy: "Vomited blood with black stools comes from the upper gut. Weeks of ibuprofen point to an ulcer.",
    v: { hr: [72, 122, 150], sys: [122, 86, 56], dia: [78, 52, 30], rr: [14, 24, 34], spo2: [98, 95, 86], temp: [36.8, 36.3, 35.2], gcs: [15, 14, 8] },
    skin: ["#d3bfb2", "#b9b4b4"],
    organs: {
      stomach: [0.85, 1, "An ulcer just beyond the stomach has worn into an artery, which is bleeding into the gut."],
      vessels: [0.6, 1, "About a third of the blood volume is gone. Skin and gut vessels clamp down to protect the heart and brain."],
      kidneys: [0.45, 0.9, "Blood is diverted away, so urine almost stops."],
      heart: [0.25, 0.7, "Beating fast with less blood to pump each time."],
      brain: [0.2, 0.7, "Anxiety is an early sign of low blood flow. Drowsiness is a late one."],
      liver: [0.1, 0.5, "Less flow means lactic acid isn't cleared."],
    },
    look: [
      A("history", "Ask about the bleeding and medicines", 2, "person", "Ibuprofen three times a day for back pain for six weeks. No alcohol. No blood thinners.", { key: true }),
      A("cap", "Check hands, refill and pulse", 1, "artery:narrow", "Cold, pale hands. Capillary refill 5 seconds. Pulse 122 and thready.", { key: true, organ: "vessels" }),
      A("belly", "Examine the abdomen", 2, "stomach:hurt", "Tender in the upper middle. Soft, no sign of a hole in the gut.", { organ: "stomach" }),
    ],
    tests: [
      A("cross", "Blood group, crossmatch, blood count, clotting", 4, "vial", "Haemoglobin 71 g/L, urea raised from digested blood, clotting normal. Blood is being matched.", { key: true }),
      A("lactate", "Blood gas with lactate", 3, "gauge:up", "Lactate 5.6 mmol/L: the tissues are short of oxygen.", { organ: "vessels" }),
      A("ctabdo", "Send to CT now", 25, "scan", "CT adds little here, and the scanner is a risky place for someone this unstable. Resuscitate, then scope.", { slow: true }),
    ],
    treat: [
      T("cannula", "Two wide drips, small warm fluid bolus", 3, { w: 0.1, fx: "drip", target: "vessels" }, "Short, wide cannulas let fluid and blood run in fast. Use only a little clear fluid until blood arrives.", [["syringe", "Two wide cannulas"], ["bag:clear", "Small warm bolus"], ["gauge:up", "A little more pressure"]]),
      T("blood", "Start the major haemorrhage protocol: give blood", 6, { w: 0.35, fx: "blood", target: "vessels" }, "Blood carries oxygen. Clear fluid doesn't. O negative can start before the matched blood is ready.", [["bag:blood", "Blood running"], ["cell:red", "More oxygen carried"], ["heart:ok", "Organs supplied"]]),
      T("scope", "Urgent endoscopy to clip the vessel", 20, { w: 0.4, needs: ["blood"], early: "Endoscopy on someone this unstable is dangerous. Start blood first.", target: "stomach" }, "The scope finds the ulcer, and a clip with heat or adrenaline closes the artery.", [["scope", "Scope passed"], ["stomach:hurt", "Ulcer found"], ["stomach:ok", "Vessel clipped"]]),
      T("ppi", "IV proton pump inhibitor after endoscopy", 2, { w: 0.1, needs: ["scope"], early: "It won't stop a bleeding artery. Find and clip the vessel first, then give it.", target: "stomach" }, "Less acid means a steadier clot over the ulcer.", [["syringe", "Acid blocker"], ["gauge:low", "Less acid"], ["stomach:ok", "Clot holds"]]),
      T("stopnsaid", "Stop ibuprofen and test for H. pylori", 1, { w: 0.05 }, "This removes the two commonest causes, so the ulcer heals and stays healed.", [["pill:no", "Ibuprofen stopped"], ["bug", "H. pylori test"], ["stomach:ok", "Ulcer heals"]]),
      T("saline", "Three litres of cold saline, fast", 5, { harm: 0.3, fx: "drip", target: "vessels" }, "Large amounts of cold clear fluid thin out clotting factors and cool the blood, so the bleeding gets worse.", [["bag:clear", "Litres of saline"], ["cell:thin", "Blood thinned"], ["artery:leak", "Bleeds more"]]),
      T("txa", "Tranexamic acid", 2, { neutral: true }, "It helps in some kinds of bleeding, but a large trial found no benefit in bleeding from the gut.", [["syringe", "Tranexamic acid"], ["artery:leak", "Ulcer still open"], ["scope", "Needs the scope"]]),
    ],
    worse: [
      [1.35, "Still bleeding. The skin is colder and urine has stopped.", [["artery:leak", "Blood lost"], ["artery:narrow", "Vessels clamp down"], ["kidney:hurt", "Urine stops"]]],
      [1.7, "Severe shock: cold, acidic blood clots poorly, so bleeding feeds more bleeding.", [["gauge:low", "Pressure very low"], ["cell:thin", "Clotting fails"], ["brain:hurt", "Drowsy"]]],
    ],
    well: "The vessel is clipped and the hands are warm again. Shiraz is on the ward with an acid blocker and a safer plan for the back pain.",
    learn: ["Give blood early and go easy on clear fluid.", "Resuscitate before endoscopy.", "Ask everyone with a bleed about anti-inflammatories and blood thinners."],
  },
  {
    id: "stroke", icon: "brain:hurt", title: "Sudden weakness, lost words", level: "Core", drift: 0.008, rhythm: "af",
    intro: "Forty-five minutes ago, over breakfast, Shiraz's right arm dropped, the face sagged on the right, and the words came out wrong.",
    answer: "Ischaemic stroke (left middle cerebral artery)", options: ["Ischaemic stroke (left middle cerebral artery)", "Bleed in the brain", "Low blood sugar", "Migraine with aura", "Bell's palsy"],
    dxWhy: "Sudden right face and arm weakness with language loss fits the left middle cerebral artery. CT excluded a bleed.",
    v: { hr: [72, 92, 112], sys: [124, 172, 212], dia: [78, 94, 116], rr: [14, 16, 24], spo2: [98, 97, 91], temp: [36.8, 36.9, 37.9], gcs: [15, 13, 7], glu: [5.4, 6.4, 8] },
    skin: ["#dcae92", "#c79b8c"],
    organs: {
      brain: [0.8, 1, "A clot blocks the left middle cerebral artery. About two million brain cells are lost each minute, but the rim around the core can still be saved."],
      heart: [0.4, 0.5, "Atrial fibrillation: blood pools in the left atrium, forms a clot, and the clot travels to the brain."],
      vessels: [0.35, 0.6, "Pressure rises on purpose, to push blood around the blockage."],
      lungs: [0.1, 0.6, "Weak swallowing lets food and fluid slip into the lungs."],
    },
    look: [
      A("onset", "Pin down the exact time it started", 2, "clock", "Last seen well 45 minutes ago, confirmed by the family. Inside the window for clot-busting treatment. No blood thinners.", { key: true }),
      A("fast", "Examine face, arms, speech, eyes", 3, "brain:hurt", "Right face droop, right arm weaker than leg, eyes drift left, can't find words. NIHSS 16: a large stroke.", { key: true, organ: "brain" }),
      A("pulse", "Feel the pulse", 1, "ecg:af", "Irregularly irregular: atrial fibrillation.", { organ: "heart" }),
    ],
    tests: [
      A("glucose", "Fingerprick glucose", 1, "gauge:ok", "6.4 mmol/L. Normal, so low sugar isn't pretending to be a stroke.", { key: true }),
      A("ct", "CT head and CT angiogram, straight away", 10, "scan", "No bleeding. The angiogram shows a clot in the first part of the left middle cerebral artery.", { key: true, organ: "brain" }),
      A("mri", "Wait for an MRI instead", 50, "clock", "MRI shows the stroke clearly, but the CT would have been enough to start treatment much sooner.", { slow: true }),
    ],
    treat: [
      T("lysis", "Clot-busting drug (thrombolysis)", 5, { w: 0.35, needs: ["ct", "onset"], early: "Not yet. Without a CT and a clear start time, this could turn a bleed into a catastrophe.", earlyHarm: 0.1, fx: "drip", target: "brain" }, "The drug helps dissolve the clot. It works best in the first hours, and only after CT has excluded a bleed.", [["scan", "No bleed on CT"], ["syringe", "Clot-buster"], ["artery:narrow", "Clot softens"]]),
      T("thrombectomy", "Mechanical thrombectomy", 25, { w: 0.4, needs: ["ct"], early: "The team needs to see where the clot is. Get the CT angiogram first.", target: "brain" }, "A catheter goes from the wrist or groin up to the brain and pulls the clot out.", [["artery:clot", "Large clot"], ["artery:stent", "Clot pulled out"], ["brain:ok", "Blood returns"]]),
      T("swallow", "Nothing by mouth until a swallow check", 2, { w: 0.1, target: "lungs" }, "A weak throat lets food slip into the lungs. This simple step prevents pneumonia.", [["cup:no", "No food or drink yet"], ["team", "Swallow test"], ["lung:ok", "Lungs protected"]]),
      T("unit", "Admit to the stroke unit", 5, { w: 0.15, target: "brain" }, "Stroke unit care, with early therapy and close watching, saves lives in every type of stroke.", [["bed", "Stroke unit"], ["team", "Early therapy"], ["brain:ok", "Brain rewires"]]),
      T("aspirin", "Aspirin now", 1, { harm: 0.15 }, "Not before CT, and not in the 24 hours after a clot-buster, because it raises the risk of bleeding in the brain.", [["pill", "Aspirin too early"], ["artery:leak", "Bleeding risk"], ["brain:hurt", "Danger to the brain"]]),
      T("bpdown", "Bring the blood pressure down to 120 quickly", 5, { harm: 0.25, target: "brain" }, "The raised pressure is feeding the threatened rim. It's below the 185/110 limit for clot-busters, so leave it alone.", [["gauge:low", "Pressure dropped"], ["artery:narrow", "Rim loses its supply"], ["brain:hurt", "Stroke grows"]]),
      T("water", "Offer a glass of water", 1, { harm: 0.1, target: "lungs" }, "Shiraz coughs and splutters. Nothing goes in the mouth until swallowing has been tested.", [["cup", "Sip of water"], ["airway:narrow", "Wrong way down"], ["lung:hurt", "Pneumonia risk"]]),
    ],
    worse: [
      [1.35, "The damaged core is spreading into tissue that could have been saved.", [["artery:clot", "Clot still there"], ["brain:hurt", "Core grows"], ["person", "Leg weak too"]]],
      [1.7, "The brain is swelling. Shiraz is hard to wake.", [["brain:hurt", "Swelling"], ["gauge:up", "Pressure in the skull"], ["person", "Hard to wake"]]],
    ],
    well: "The artery is open. Shiraz can lift the right arm and is finding words again. A blood thinner for the atrial fibrillation will be timed by the stroke team.",
    learn: ["Time is brain: find out when the patient was last well.", "CT before any clot-buster or aspirin.", "Leave raised blood pressure alone unless it passes the treatment limit."],
  },
  {
    id: "sepsis", icon: "lung:hurt", title: "Fever, cough and shivering", level: "Core", drift: 0.008, rhythm: "sinus",
    intro: "Three days of cough with rusty phlegm. Today Shiraz is shaking with fever, breathing fast and a little muddled.",
    answer: "Sepsis from pneumonia", options: ["Sepsis from pneumonia", "Common cold", "Asthma attack", "Clot in the lung", "Heart failure"],
    dxWhy: "A chest infection with low pressure, fast breathing, confusion and raised lactate means the infection is harming organs: sepsis.",
    v: { hr: [72, 118, 146], sys: [122, 88, 60], dia: [76, 48, 30], rr: [14, 28, 40], spo2: [98, 89, 76], temp: [36.8, 39.2, 40.1], gcs: [15, 14, 8] },
    skin: ["#e08d78", "#a58591"],
    organs: {
      lungs: [0.8, 1, "The right lower lobe is full of pus and fluid, so blood passes through without picking up oxygen."],
      vessels: [0.6, 1, "The immune response makes vessels widen and leak, so pressure falls."],
      kidneys: [0.45, 0.9, "Low pressure and inflammation cut filtration. Little urine is made."],
      brain: [0.3, 0.75, "Low oxygen and inflammation cause confusion."],
      heart: [0.25, 0.65, "Racing to fill widened, leaky vessels."],
      liver: [0.15, 0.55, "Less flow, so lactate builds up."],
    },
    look: [
      A("history", "Ask about the illness and allergies", 2, "person", "Rusty phlegm, sharp pain on the right with each breath. No allergies. Passed urine once today.", { key: true }),
      A("chestx", "Listen to the chest", 2, "steth", "Crackles and bronchial breathing at the right base, dull when tapped.", { key: true, organ: "lungs" }),
      A("cap", "Check skin and refill", 1, "artery:wide", "Hot, flushed hands with a bounding pulse. Refill 3 seconds. No rash.", { organ: "vessels" }),
    ],
    tests: [
      A("cultures", "Blood cultures", 2, "vial", "Two sets taken before antibiotics.", { key: true }),
      A("lactate", "Blood gas with lactate", 3, "gauge:up", "Lactate 4.2 mmol/L: the tissues are short of oxygen.", { key: true, organ: "vessels" }),
      A("cxr", "Portable chest X-ray", 8, "scan", "White shadowing in the right lower lobe: pneumonia.", { organ: "lungs" }),
      A("waitcult", "Wait to see which germ grows", 90, "clock", "The lab needs a day or two. In septic shock, antibiotics should start within the hour.", { slow: true }),
    ],
    treat: [
      T("o2", "High-flow oxygen", 1, { w: 0.15, fx: "mask", mod: { spo2: 5 }, target: "lungs" }, "More oxygen in each breath makes up for the flooded lobe. Aim for 94–98%.", [["mask", "Oxygen on"], ["cell:red", "Blood fills with oxygen"], ["brain:ok", "Clearer thinking"]]),
      T("abx", "Broad IV antibiotics within the hour", 4, { w: 0.35, soft: ["cultures", "Antibiotics are in. Cultures first would have helped to name the germ, but never delay for them."], fx: "drip", target: "lungs" }, "This is the treatment for the cause. Each hour of delay in septic shock raises the risk.", [["syringe", "IV antibiotics"], ["bug", "Bacteria killed"], ["lung:ok", "Lung clears"]]),
      T("fluids", "IV fluid, reassess after each bag", 10, { w: 0.2, fx: "drip", target: "vessels" }, "Fluid refills the widened, leaky vessels. Recheck pressure, lactate and lungs each time.", [["bag:clear", "Fluid bolus"], ["artery:open", "Vessels fill"], ["gauge:up", "Pressure rises"]]),
      T("norad", "Noradrenaline if pressure stays low", 5, { w: 0.15, needs: ["fluids"], early: "Fill the vessels first. Start fluids, then tighten.", target: "vessels" }, "It tightens widened vessels to keep mean pressure at 65 or above.", [["syringe", "Noradrenaline"], ["artery:narrow", "Vessels tighten"], ["kidney:ok", "Kidneys filter"]]),
      T("urine", "Measure urine every hour", 2, { w: 0.05, target: "kidneys" }, "Urine output is a simple, live measure of how well the organs are supplied.", [["bag:urine", "Hourly measure"], ["kidney:ok", "Kidneys recover"], ["gauge:up", "Output rises"]]),
      T("icu", "Ask critical care to review", 3, { w: 0.1 }, "Early help means support arrives before the organs fail.", [["phone", "Early call"], ["team", "Critical care"], ["bed", "Right bed"]]),
      T("para", "Paracetamol for comfort", 1, { neutral: true, mod: { temp: -0.6 } }, "It eases the fever and aches but doesn't treat the infection.", [["pill", "Paracetamol"], ["gauge:low", "Fever eases"], ["bug", "Bacteria still there"]]),
      T("furo", "A diuretic for the crackles", 2, { harm: 0.25, target: "kidneys" }, "The crackles are infection, not heart failure. Losing fluid drops the pressure further.", [["pill", "Diuretic"], ["gauge:low", "Pressure falls"], ["kidney:hurt", "Kidneys suffer"]]),
    ],
    worse: [
      [1.35, "Pressure is sliding and the skin is turning blotchy.", [["bug", "Infection spreads"], ["artery:wide", "Vessels widen and leak"], ["gauge:low", "Pressure falls"]]],
      [1.7, "Septic shock: lungs, kidneys and brain are all struggling.", [["lung:hurt", "Oxygen very low"], ["kidney:hurt", "No urine"], ["brain:hurt", "Drowsy"]]],
    ],
    well: "Fever is settling, lactate is back to normal and Shiraz is asking for tea. Antibiotics can be narrowed once the cultures report.",
    learn: ["Infection + failing organs = sepsis.", "Cultures, then antibiotics within the hour.", "Reassess after every bag of fluid."],
  },
  {
    id: "asthma", icon: "airway:narrow", title: "Can't finish a sentence", level: "Core", drift: 0.018, rhythm: "sinus",
    intro: "Shiraz has asthma and has been wheezing since a cold began. Today the blue inhaler isn't helping, and speech comes one word at a time.",
    answer: "Acute severe asthma", options: ["Acute severe asthma", "Panic attack", "Pneumonia", "Collapsed lung", "Anaphylaxis"],
    dxWhy: "Known asthma, widespread wheeze, peak flow at 35% of best and no rash or collapsed lung.",
    v: { hr: [72, 126, 148], sys: [122, 134, 90], dia: [76, 80, 52], rr: [14, 32, 9], spo2: [98, 90, 74], temp: [36.8, 37.2, 37.2], gcs: [15, 15, 8] },
    skin: ["#c9a093", "#8e8fa8"],
    organs: {
      lungs: [0.8, 1, "Airway muscle is squeezed tight, the lining is swollen and mucus plugs the tubes. Air gets in but can't get out."],
      brain: [0.15, 0.85, "Anxious from lack of oxygen. Drowsiness would mean carbon dioxide is rising."],
      heart: [0.25, 0.65, "Racing from the effort, and squeezed by the over-filled lungs."],
      vessels: [0.1, 0.5, "Trapped air slows blood returning to the chest."],
    },
    look: [
      A("history", "Ask short yes/no questions", 1, "person", "Two admissions this year, one to intensive care. Ran out of the brown preventer inhaler a month ago.", { key: true }),
      A("chestx", "Listen to the chest", 1, "steth", "Wheeze everywhere, equal on both sides. A silent chest would be worse: no air moving at all.", { key: true, organ: "lungs" }),
    ],
    tests: [
      A("peak", "Peak flow", 1, "gauge:low", "35% of best. Under 50% is severe, under 33% is life-threatening.", { key: true, organ: "lungs" }),
      A("abg", "Arterial blood gas", 3, "vial", "Oxygen low. Carbon dioxide is normal at 5.3 kPa, which is a warning: at this breathing rate it should be low. Shiraz is tiring.", { key: true, organ: "lungs" }),
      A("cxr", "Chest X-ray", 10, "scan", "Over-filled lungs, no collapse, no pneumonia.", { organ: "lungs" }),
    ],
    treat: [
      T("o2", "Oxygen, aiming for 94–98%", 1, { w: 0.15, fx: "mask", mod: { spo2: 4 }, target: "lungs" }, "Low oxygen is the immediate danger. Nebulisers can run on oxygen too.", [["mask", "Oxygen on"], ["cell:red", "Blood fills with oxygen"], ["brain:ok", "Brain supplied"]]),
      T("salb", "Salbutamol nebulisers, back to back", 3, { w: 0.3, fx: "mask", target: "lungs" }, "It relaxes the airway muscle within minutes.", [["mask", "Salbutamol mist"], ["airway:narrow", "Muscle relaxes"], ["airway:open", "Airways open"]]),
      T("ipra", "Add ipratropium to the nebuliser", 2, { w: 0.15, fx: "mask", target: "lungs" }, "It blocks a second pathway that tightens the airway.", [["mask", "Ipratropium"], ["airway:open", "Second signal blocked"], ["lung:ok", "More air moves"]]),
      T("steroid", "Steroid now", 1, { w: 0.2, target: "lungs" }, "It calms the swelling, but takes hours to work, so give it early.", [["pill", "Prednisolone"], ["airway:narrow", "Swelling settles"], ["airway:open", "Stays open"]]),
      T("mag", "IV magnesium", 5, { w: 0.1, fx: "drip", target: "lungs" }, "A single dose relaxes airway muscle when nebulisers aren't enough.", [["bag:clear", "Magnesium"], ["airway:narrow", "Muscle relaxes"], ["airway:open", "Airways open"]]),
      T("icu", "Call critical care early", 2, { w: 0.1 }, "A normal carbon dioxide in a severe attack means tiring. Get help before Shiraz needs a ventilator.", [["phone", "Early call"], ["team", "Critical care"], ["lung:ok", "Help is ready"]]),
      T("sedate", "A sedative to calm the panic", 1, { harm: 0.45, target: "brain" }, "The panic is from lack of air. Sedation weakens the drive to breathe.", [["syringe", "Sedative"], ["brain:hurt", "Less drive to breathe"], ["lung:hurt", "Oxygen falls"]]),
      T("bb", "A beta-blocker for the fast heart", 1, { harm: 0.45, target: "lungs" }, "The heart is racing because oxygen is low. Beta-blockers tighten the airways and block salbutamol.", [["pill", "Beta-blocker"], ["airway:narrow", "Airways tighten"], ["lung:hurt", "Less air"]]),
      T("abx", "Antibiotics just in case", 3, { neutral: true }, "Most attacks are set off by viruses. Antibiotics need a reason.", [["pill", "Antibiotics"], ["bug", "Probably a virus"], ["airway:narrow", "Airways still tight"]]),
    ],
    worse: [
      [1.35, "The wheeze is getting quieter. That isn't better: less air is moving.", [["airway:narrow", "Tubes almost shut"], ["lung:hurt", "Quiet chest"], ["gauge:low", "Oxygen falls"]]],
      [1.7, "Shiraz is exhausted. Breathing is slowing and carbon dioxide is rising.", [["lung:hurt", "Tired muscles"], ["gauge:up", "Carbon dioxide rises"], ["brain:hurt", "Drowsy"]]],
    ],
    well: "Shiraz can talk in full sentences and peak flow is 78% of best. Next: a preventer inhaler, an inhaler technique check and a written asthma plan.",
    learn: ["A quiet chest or normal carbon dioxide in a severe attack is a danger sign.", "Give steroids early because they take hours.", "Never sedate someone who is fighting for breath."],
  },
  {
    id: "dka", icon: "sugar", title: "Thirst, vomiting, deep breathing", level: "Intermediate", drift: 0.004, rhythm: "sinus",
    intro: "Shiraz has been very thirsty for two weeks and has lost weight. Today there is vomiting, tummy pain, deep sighing breaths and a pear-drop smell.",
    answer: "Diabetic ketoacidosis", options: ["Diabetic ketoacidosis", "Food poisoning", "Appendicitis", "Panic attack", "Pneumonia"],
    dxWhy: "High glucose + high ketones + acidic blood. In a new patient this is how type 1 diabetes can first appear.",
    v: { hr: [72, 118, 144], sys: [122, 96, 66], dia: [76, 58, 36], rr: [14, 30, 38], spo2: [98, 98, 94], temp: [36.8, 36.6, 36], gcs: [15, 14, 7], glu: [6, 28, 38] },
    skin: ["#cf9f8a", "#b09a94"],
    organs: {
      pancreas: [0.95, 1, "The insulin-making cells have been destroyed by the immune system. Without insulin, glucose can't enter cells."],
      liver: [0.45, 0.7, "Without insulin, it turns fat into ketones, which are acids."],
      kidneys: [0.45, 0.85, "Sugar spills into the urine and drags litres of water and salts with it."],
      brain: [0.25, 0.8, "Thirsty and slowed by dehydration and acid."],
      heart: [0.3, 0.75, "Racing from dehydration. Potassium swings can disturb its rhythm."],
      lungs: [0.2, 0.4, "Healthy, but breathing deeply to blow off acid: Kussmaul breathing."],
      vessels: [0.4, 0.8, "About six litres of fluid are missing."],
    },
    look: [
      A("history", "Ask about the last two weeks", 2, "person", "Drinking and passing urine all night, 8 kg lost. A cousin has type 1 diabetes.", { key: true }),
      A("dry", "Check for dehydration", 1, "artery:narrow", "Dry tongue, sunken eyes, slow refill. Deep, regular breathing.", { organ: "vessels" }),
      A("belly", "Examine the abdomen", 2, "stomach:ok", "Tender all over but soft. The pain comes from the acid and should settle with treatment.", {}),
    ],
    tests: [
      A("ketones", "Fingerprick glucose and ketones", 1, "sugar", "Glucose 28 mmol/L, ketones 6.2 mmol/L. Both very high.", { key: true, organ: "pancreas" }),
      A("vbg", "Venous blood gas with potassium", 3, "vial", "pH 7.08, bicarbonate 8, potassium 4.1. Potassium looks normal, but body stores are very low.", { key: true }),
      A("ecg", "ECG", 3, "ecg:sinus", "Fast sinus rhythm, no potassium changes yet.", { organ: "heart" }),
      A("ctabdo", "CT for the tummy pain", 40, "clock", "Normal. The pain was from the acid, and treatment was held up.", { slow: true }),
    ],
    treat: [
      T("saline", "IV saline, first litre over an hour", 30, { w: 0.3, fx: "drip", target: "vessels" }, "Fluid comes first. It restores pressure and starts bringing the sugar down.", [["bag:clear", "Saline"], ["artery:open", "Vessels refill"], ["kidney:ok", "Kidneys work"]]),
      T("insulin", "Fixed-rate insulin drip", 10, { w: 0.3, needs: ["vbg", "saline"], early: "Not yet. Insulin pushes potassium into cells, so check the potassium and start fluids first.", earlyHarm: 0.1, fx: "drip", mod: { glu: -6 }, target: "liver" }, "Insulin switches off ketone production. Watch the ketones fall, not just the sugar.", [["syringe", "Insulin"], ["cell:sugar", "Sugar enters cells"], ["liver:ok", "Ketones stop"]]),
      T("potassium", "Add potassium to the fluids", 5, { w: 0.2, needs: ["vbg"], early: "Never give potassium without knowing the level. Do a blood gas first.", fx: "drip", target: "heart" }, "Insulin drives potassium into cells. Replacing it keeps the heart rhythm safe.", [["bag:clear", "Fluids + potassium"], ["gauge:ok", "Level steady"], ["heart:ok", "Rhythm safe"]]),
      T("gluc", "Add glucose to the drip once sugar is under 14", 10, { w: 0.1, needs: ["insulin"], early: "The sugar is still very high. This step comes after insulin has brought it down.", fx: "drip" }, "Insulin must carry on until the ketones clear. Added glucose prevents a low.", [["bag:clear", "Glucose added"], ["syringe", "Insulin continues"], ["gauge:ok", "No low sugar"]]),
      T("team", "Long-acting insulin and the diabetes team", 5, { w: 0.1 }, "Background insulin prevents a rebound. Teaching helps Shiraz stay safe at home.", [["syringe", "Long-acting insulin"], ["team", "Diabetes team"], ["person", "Confident at home"]]),
      T("bicarb", "Bicarbonate for the acid", 5, { harm: 0.15 }, "It isn't recommended routinely: it can drop potassium and worsen brain swelling. Fluids and insulin clear the acid.", [["syringe", "Bicarbonate"], ["gauge:low", "Potassium falls"], ["heart:hurt", "Rhythm risk"]]),
      T("cola", "A sugary drink for energy", 1, { harm: 0.1, mod: { glu: 3 } }, "There is plenty of sugar. It can't get into the cells without insulin.", [["cup", "Sugary drink"], ["sugar", "Sugar climbs"], ["kidney:hurt", "More water lost"]]),
    ],
    worse: [
      [1.35, "The blood is getting more acidic and Shiraz is drier.", [["liver:hurt", "More ketones"], ["lung:ok", "Deep breaths can't keep up"], ["gauge:low", "Pressure falls"]]],
      [1.7, "Shiraz is drowsy. Severe acid and dehydration are slowing the brain and heart.", [["sugar", "Sugar very high"], ["heart:hurt", "Weak beat"], ["brain:hurt", "Drowsy"]]],
    ],
    well: "Ketones have cleared and Shiraz is eating toast. The diabetes team is teaching injections, glucose checks and sick-day rules.",
    learn: ["Fluids first, then insulin.", "Know the potassium before you give insulin.", "Treat until the ketones clear, not just until the sugar looks good."],
  },
  {
    id: "anaphylaxis", icon: "skin:hives", title: "Swelling and wheeze after lunch", level: "Core", drift: 0.04, rhythm: "sinus", hives: true,
    intro: "Ten minutes after eating a satay wrap, Shiraz came out in hives, the lips swelled, and breathing became noisy. Now Shiraz feels faint.",
    answer: "Anaphylaxis", options: ["Anaphylaxis", "Asthma attack", "Food poisoning", "Panic attack", "Simple hives"],
    dxWhy: "Sudden skin changes with airway, breathing and circulation problems after a likely trigger: anaphylaxis.",
    v: { hr: [72, 132, 150], sys: [122, 78, 46], dia: [76, 40, 24], rr: [14, 30, 38], spo2: [98, 91, 75], temp: [36.8, 36.9, 36.6], gcs: [15, 14, 7] },
    skin: ["#e5796a", "#a98a97"],
    organs: {
      vessels: [0.8, 1, "Histamine makes vessels widen and leak. A third of the plasma can leave in minutes, so pressure crashes."],
      lungs: [0.7, 1, "The throat lining swells and the airways tighten."],
      heart: [0.35, 0.85, "Beating fast with too little blood coming back."],
      brain: [0.25, 0.8, "Faint from low pressure."],
      stomach: [0.3, 0.5, "Cramps and vomiting are part of the reaction."],
      kidneys: [0.15, 0.6, "Flow falls along with the pressure."],
    },
    look: [
      A("abc", "Check airway, breathing, circulation", 1, "person", "Hoarse voice, swollen lips, wheeze, weak fast pulse. Airway, breathing and circulation are all affected.", { key: true }),
      A("skin", "Look at the skin", 1, "skin:hives", "Raised, itchy hives over the chest and arms. The skin can be normal in some people with anaphylaxis.", { organ: "skin" }),
      A("trigger", "Ask about food, stings and medicines", 1, "person", "The satay sauce had peanuts. Mild reaction to peanuts as a child.", {}),
    ],
    tests: [
      A("trypt", "Tryptase blood test, after treatment starts", 1, "vial", "Sent. It supports the diagnosis later, and never delays treatment.", {}),
      A("ecg", "Put on the monitor", 1, "ecg:sinus", "Fast sinus rhythm.", { organ: "heart" }),
      A("bloodwait", "Wait for blood results before treating", 20, "clock", "Anaphylaxis is diagnosed at the bedside. Waiting is dangerous.", { slow: true }),
    ],
    treat: [
      T("adren", "Adrenaline 0.5 mg into the outer thigh", 1, { w: 0.5, target: "vessels" }, "Adrenaline tightens vessels, opens airways and calms the cells releasing histamine. It's the first treatment, every time.", [["syringe", "Into the thigh muscle"], ["artery:open", "Vessels tighten"], ["airway:open", "Airways open"]]),
      T("flat", "Lie flat, legs raised", 1, { w: 0.1, target: "heart" }, "Blood runs back to the heart from the legs. If breathing is the main trouble, let the person sit up.", [["bed", "Legs raised"], ["heart:ok", "More blood returns"], ["brain:ok", "Less faint"]]),
      T("o2", "High-flow oxygen", 1, { w: 0.1, fx: "mask", mod: { spo2: 4 }, target: "lungs" }, "Swollen, tight airways need every breath to count.", [["mask", "Oxygen on"], ["cell:red", "Blood fills with oxygen"], ["brain:ok", "Brain supplied"]]),
      T("fluids", "Fast IV fluid", 3, { w: 0.15, fx: "drip", target: "vessels" }, "Fluid replaces the plasma that leaked out.", [["bag:clear", "Fast fluid"], ["artery:open", "Vessels fill"], ["gauge:up", "Pressure rises"]]),
      T("adren2", "Repeat adrenaline after 5 minutes", 5, { w: 0.1, needs: ["adren"], early: "Give the first dose now. Then reassess at 5 minutes.", target: "lungs" }, "Still wheezy and low after 5 minutes, so a second dose is right.", [["clock", "5 minutes"], ["syringe", "Second dose"], ["airway:open", "Breathing eases"]]),
      T("observe", "Observe, give two auto-injectors and an allergy referral", 3, { w: 0.05, needs: ["adren"], early: "Treat first. This is for when Shiraz is stable." }, "Reactions can return hours later. Shiraz should leave with a plan and two auto-injectors.", [["clock", "Watch for hours"], ["syringe", "Two auto-injectors"], ["team", "Allergy clinic"]]),
      T("antihist", "Antihistamine", 2, { neutral: true }, "It helps the itch, later. It doesn't help the airway or blood pressure, and must never delay adrenaline.", [["pill", "Antihistamine"], ["skin:ok", "Less itch"], ["gauge:low", "Pressure still low"]]),
      T("stand", "Help Shiraz walk to another room", 2, { harm: 0.4, target: "heart" }, "Standing up can suddenly empty the heart in anaphylaxis. Keep the person lying down.", [["person", "Stands up"], ["heart:hurt", "Heart empties"], ["brain:hurt", "Faints"]]),
    ],
    worse: [
      [1.35, "The voice is hoarser and the pressure is dropping.", [["airway:narrow", "Throat swells"], ["artery:leak", "Plasma leaks out"], ["gauge:low", "Pressure crashes"]]],
      [1.7, "The airway is closing and very little blood is reaching the brain.", [["airway:narrow", "Airway closing"], ["heart:hurt", "Heart under-filled"], ["brain:hurt", "Losing awareness"]]],
    ],
    well: "The swelling is going down and breathing is quiet. Shiraz is being watched and knows how to use an auto-injector.",
    learn: ["Adrenaline into the outer thigh comes first.", "Keep the patient lying down.", "Antihistamines and steroids are not first-line treatment."],
  },
  {
    id: "kidney", icon: "kidney:hurt", title: "Weak, sick, hardly any urine", level: "Advanced", drift: 0.012, rhythm: "hyperk",
    intro: "After five days of vomiting and diarrhoea, Shiraz is weak and has barely passed urine since yesterday. The pulse is slow.",
    answer: "Kidney injury with high potassium", options: ["Kidney injury with high potassium", "Heart attack", "Low thyroid", "Guillain–Barré syndrome", "Simple dehydration"],
    dxWhy: "Little urine, creatinine five times normal and potassium 7.4 with ECG changes: acute kidney injury with dangerous hyperkalaemia.",
    v: { hr: [72, 48, 30], sys: [122, 96, 66], dia: [76, 56, 36], rr: [14, 24, 30], spo2: [98, 96, 90], temp: [36.8, 36.5, 36], gcs: [15, 14, 8] },
    skin: ["#c4a392", "#a09a98"],
    organs: {
      kidneys: [0.9, 1, "Dehydration plus two medicines shut down filtration. Potassium and acid can't leave the body."],
      heart: [0.6, 1, "High potassium slows electrical signals: tall T waves, wide complexes, then dangerous rhythms."],
      vessels: [0.35, 0.7, "Low on fluid after days of illness."],
      stomach: [0.35, 0.4, "Inflamed by the stomach bug, and losing fluid."],
      brain: [0.2, 0.7, "Slowed by waste products and low pressure."],
      lungs: [0.15, 0.4, "Breathing faster to blow off acid."],
    },
    look: [
      A("history", "Ask about illness, urine and medicines", 2, "person", "Kept taking ramipril for blood pressure and naproxen for a sore knee all week. About a cupful of urine since yesterday.", { key: true }),
      A("dry", "Check for dehydration", 1, "artery:narrow", "Dry mouth, low neck veins, slow weak pulse.", { organ: "vessels" }),
      A("bladder", "Feel for a full bladder", 1, "bag:urine", "The bladder is empty, so this isn't a blockage below it.", { organ: "kidneys" }),
    ],
    tests: [
      A("ecg", "12-lead ECG", 2, "ecg:hyperk", "Slow, tall tented T waves, no P waves, wide QRS. The heart is in danger now.", { key: true, organ: "heart" }),
      A("vbg", "Blood gas with potassium", 2, "vial", "Potassium 7.4 mmol/L, pH 7.21.", { key: true }),
      A("ue", "Kidney function", 20, "kidney:hurt", "Creatinine 486 µmol/L. It was 88 in the spring.", { organ: "kidneys" }),
      A("usk", "Kidney ultrasound", 20, "scan", "Normal-sized kidneys with no swelling: not blocked.", { organ: "kidneys" }),
    ],
    treat: [
      T("calcium", "IV calcium gluconate", 3, { w: 0.25, needs: ["ecg"], early: "Record an ECG first. It takes two minutes and shows why calcium is needed.", fx: "drip", target: "heart" }, "Calcium steadies the heart within minutes. It doesn't lower potassium, so the next step must follow straight away.", [["syringe", "Calcium"], ["ecg:sinus", "ECG narrows"], ["heart:ok", "Heart protected"]]),
      T("insgluc", "Insulin with glucose", 10, { w: 0.25, needs: ["vbg"], early: "Confirm the potassium on a blood gas first.", fx: "drip", target: "heart" }, "Insulin moves potassium into the cells. Glucose goes with it to prevent a low, so keep checking the sugar.", [["syringe", "Insulin + glucose"], ["cell:potassium", "Potassium enters cells"], ["gauge:low", "Blood level falls"]]),
      T("salb", "Salbutamol nebuliser", 5, { w: 0.1, fx: "mask" }, "It also shifts potassium into cells and adds to the insulin.", [["mask", "Salbutamol"], ["cell:potassium", "More shifts in"], ["gauge:low", "Blood level falls"]]),
      T("fluids", "IV fluid to refill the circulation", 15, { w: 0.2, fx: "drip", target: "kidneys" }, "The kidneys shut down because they were dry. Refilling lets them filter again.", [["bag:clear", "Balanced fluid"], ["artery:open", "Blood reaches kidneys"], ["kidney:ok", "Urine returns"]]),
      T("stop", "Stop ramipril and naproxen", 1, { w: 0.1, target: "kidneys" }, "Both cut filtration when the body is dry. Sick-day advice: pause them during vomiting or diarrhoea.", [["pill:no", "Medicines paused"], ["kidney:ok", "Filter pressure returns"], ["gauge:low", "Potassium leaves"]]),
      T("renal", "Call the kidney team", 3, { w: 0.1, target: "kidneys" }, "If potassium or acid won't settle, dialysis does the kidneys' job while they recover.", [["phone", "Early call"], ["team", "Kidney team"], ["kidney:ok", "Dialysis ready"]]),
      T("kdrip", "A drip with added potassium", 5, { harm: 0.45, fx: "drip", target: "heart" }, "Potassium is already 7.4. Adding more could stop the heart. Always check what is in the bag.", [["bag:clear", "Potassium added"], ["gauge:up", "Level climbs"], ["heart:hurt", "Rhythm fails"]]),
      T("wait", "Repeat the blood test tomorrow", 5, { harm: 0.35 }, "A potassium of 7.4 with ECG changes is an emergency now.", [["clock", "Waiting"], ["gauge:up", "Potassium climbs"], ["heart:hurt", "Rhythm at risk"]]),
    ],
    worse: [
      [1.35, "The ECG complexes are getting wider and the pulse slower.", [["kidney:hurt", "Potassium trapped"], ["ecg:hyperk", "Signals slow"], ["heart:hurt", "Weak beat"]]],
      [1.7, "The heart rhythm is close to failing.", [["gauge:up", "Potassium very high"], ["ecg:hyperk", "Wide, slow waves"], ["brain:hurt", "Faint"]]],
    ],
    well: "Potassium is 5.2, the ECG is normal and urine is flowing. The kidneys should recover over the next days, and Shiraz has a sick-day plan for medicines.",
    learn: ["Calcium protects the heart, insulin shifts potassium, kidneys or dialysis remove it.", "An ECG is the quickest danger check.", "Pause ramipril-type drugs and anti-inflammatories during vomiting or diarrhoea."],
  },
];

/* ---------------- How the patient responds ---------------- */

export const blend = ([well, arrive, crit], s) => (s <= 1 ? well + (arrive - well) * Math.max(0, s) : arrive + (crit - arrive) * Math.min(1, s - 1));
export const allActions = (c) => [...c.look, ...c.tests, ...c.treat];
export const needed = (c) => c.treat.filter((t) => t.w);

export function start(c) {
  return { c, min: 0, worsen: 0, control: 0, done: new Set(), harms: 0, early: 0, mod: {}, fx: new Set(), warned: 0, log: [], trend: [], dx: null, dxTries: 0, result: null };
}
export const severity = (s) => (s.result === "well" ? 0.06 : Math.max(0.08, s.worsen + 1 - s.control));

export function vitals(s, sev = severity(s)) {
  const o = {};
  for (const k in s.c.v) o[k] = blend(s.c.v[k], sev) + (s.mod[k] || 0) * Math.min(1, sev);
  o.spo2 = Math.min(99, o.spo2);
  if (o.glu) o.glu = Math.max(1.4, o.glu);
  return o;
}

// Do one action. Returns the story panels it creates: the action itself, then any turn for the worse.
export function act(s, id) {
  const a = allActions(s.c).find((x) => x.id === id);
  if (!a || s.done.has(id) || s.result) return [];
  const out = [], push = (p) => { const q = { min: Math.round(s.min), ...p }; s.log.push(q); out.push(q); };
  const missing = (a.needs || []).filter((n) => !s.done.has(n));
  const pass = (dt) => { s.worsen += s.c.drift * (1 - s.control) * dt; s.min += dt; };
  if (missing.length) {
    pass(1);
    s.early++;
    if (a.earlyHarm) { s.worsen += a.earlyHarm; s.harms++; }
    push({ id, kind: "early", title: a.label, text: a.early, steps: [[a.steps[0][0], "Too soon"], ["clock", "First: " + allActions(s.c).find((x) => x.id === missing[0]).label]] });
  } else {
    pass(a.min);
    s.done.add(id);
    if (a.treat) {
      if (a.w) s.control = Math.min(1, s.control + a.w);
      if (a.harm) { s.worsen += a.harm; s.harms++; }
      for (const k in a.mod || {}) s.mod[k] = (s.mod[k] || 0) + a.mod[k];
      if (a.fx) s.fx.add(a.fx);
      const soft = a.soft && !s.done.has(a.soft[0]) ? " " + a.soft[1] : "";
      push({ id, kind: a.harm ? "harm" : a.neutral ? "neutral" : "good", title: a.label, text: a.why + soft, steps: a.steps, target: a.target });
    } else push({ id, kind: a.slow ? "slow" : "find", title: a.label, text: a.find, steps: [[a.art, ""]], target: a.organ });
  }
  if (needed(s.c).every((t) => s.done.has(t.id))) {
    s.result = "well";
    push({ kind: "well", title: "Shiraz is stable", text: s.c.well, steps: [["heart:ok", "Steady pulse"], ["lung:ok", "Easy breathing"], ["person:ok", "Feeling better"]] });
  } else {
    while (s.warned < s.c.worse.length && severity(s) >= s.c.worse[s.warned][0]) {
      const [, text, steps] = s.c.worse[s.warned++];
      if (severity(s) < 2 || s.warned === s.c.worse.length) push({ kind: "worse", title: "Getting worse", text, steps });
    }
    if (severity(s) >= 2) {
      s.result = "icu";
      push({ kind: "icu", title: "The intensive care team takes over", text: "Shiraz needs more support than this room can give, and is moved to intensive care. Look back over the steps, then try again.", steps: [["phone", "Emergency call"], ["team", "Intensive care team"], ["bed", "Full support"]] });
    }
  }
  s.trend.push({ min: s.min, ...vitals(s), sev: severity(s) });
  return out;
}

export function score(s) {
  const c = s.c, keys = [...c.look, ...c.tests].filter((a) => a.key), got = keys.filter((a) => s.done.has(a.id)), need = needed(c), gave = need.filter((t) => s.done.has(t.id));
  const pts = 40 * (gave.length / need.length) + 30 * (got.length / keys.length) + (s.dx === c.answer ? Math.max(0, 15 - 5 * (s.dxTries - 1)) : 0) + Math.max(0, 15 - 8 * s.harms - 3 * s.early - 4 * s.log.filter((l) => l.kind === "slow").length);
  return { pts: Math.round(pts), missed: keys.filter((a) => !s.done.has(a.id)).map((a) => a.label), untreated: need.filter((t) => !s.done.has(t.id)).map((t) => t.label) };
}

// Next sensible step, for the hint button
export function hint(s) {
  const c = s.c, ok = (a) => !s.done.has(a.id) && (a.needs || []).every((n) => s.done.has(n));
  const firstTx = needed(c).filter(ok)[0];
  const key = [...c.look, ...c.tests].find((a) => a.key && !s.done.has(a.id));
  return key || firstTx;
}
