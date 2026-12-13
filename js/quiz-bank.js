/* Original educational question bank. All cases fictional. */
window.IMAGING_QUESTIONS = [
  {
    "id": "q01",
    "topic": "xray",
    "case": true,
    "question": "A fictional upright PA chest radiograph shows an enlarged cardiac silhouette. What is the important limitation?",
    "answer": "Silhouette size alone does not establish the cause of enlargement",
    "choices": [
      "Silhouette size alone does not establish the cause of enlargement",
      "It proves dilated cardiomyopathy",
      "It measures ejection fraction directly",
      "It proves pericardial fluid is absent"
    ],
    "explanation": "Radiography depicts the projected silhouette; projection, inspiration and other factors affect apparent size. Echocardiography can assess cardiac structure and function.",
    "refs": [
      13,
      5
    ]
  },
  {
    "id": "q02",
    "topic": "xray",
    "case": true,
    "question": "A portable AP chest image appears to show a larger heart than a prior PA image. What physical effect may contribute?",
    "answer": "Projection magnification",
    "choices": [
      "Projection magnification",
      "T1 relaxation",
      "Positron annihilation",
      "Doppler aliasing"
    ],
    "explanation": "In AP portable imaging the heart is often farther from the detector, increasing magnification. Projection differences must be considered.",
    "refs": [
      13
    ]
  },
  {
    "id": "q03",
    "topic": "xray",
    "case": false,
    "question": "For an ideal narrow monoenergetic beam, what happens when material thickness doubles?",
    "answer": "Transmission changes exponentially",
    "choices": [
      "Transmission changes exponentially",
      "Transmission always halves",
      "Transmission increases linearly",
      "Attenuation becomes zero"
    ],
    "explanation": "I/I₀ = exp(−μx). Doubling x squares the original transmission fraction when μ is fixed.",
    "refs": [
      13
    ]
  },
  {
    "id": "q04",
    "topic": "xray",
    "case": false,
    "question": "Which interaction contributes to scatter that can reduce radiographic contrast?",
    "answer": "Compton scattering",
    "choices": [
      "Compton scattering",
      "Larmor precession",
      "Piezoelectric conversion",
      "Radioactive half-life"
    ],
    "explanation": "Compton interactions redirect photons; scattered photons reaching the detector can reduce image contrast.",
    "refs": [
      13
    ]
  },
  {
    "id": "q05",
    "topic": "ct",
    "case": true,
    "question": "A fictional adult with moderate acute head trauma needs rapid initial imaging for suspected intracranial bleeding. Which is generally appropriate?",
    "answer": "Noncontrast head CT",
    "choices": [
      "Noncontrast head CT",
      "Routine contrast-enhanced brain MRI as first test",
      "Abdominal ultrasound",
      "Whole-body FDG PET"
    ],
    "explanation": "Noncontrast CT is commonly used for rapid detection of traumatic hemorrhage and fractures. Exact management depends on clinical assessment.",
    "refs": [
      24,
      25
    ]
  },
  {
    "id": "q06",
    "topic": "ct",
    "case": true,
    "question": "A lung CT is displayed with a soft-tissue window. What display change is useful for exploring air-filled lung detail?",
    "answer": "Select a lung-oriented window",
    "choices": [
      "Select a lung-oriented window",
      "Increase administered iodine dose in the viewer",
      "Change magnetic field strength",
      "Invert the acquisition geometry"
    ],
    "explanation": "Windowing remaps stored attenuation values without changing the acquisition. Lung-oriented display emphasizes low-attenuation detail.",
    "refs": [
      13,
      23
    ]
  },
  {
    "id": "q07",
    "topic": "ct",
    "case": false,
    "question": "What is the conventional reference HU for water?",
    "answer": "0 HU",
    "choices": [
      "0 HU",
      "−1000 HU",
      "+1000 HU",
      "42.58 HU"
    ],
    "explanation": "HU expresses attenuation relative to water, defined as zero; air is approximately −1000 HU under conventional calibration.",
    "refs": [
      13
    ]
  },
  {
    "id": "q08",
    "topic": "ct",
    "case": false,
    "question": "What does a narrower CT display window do to values within the displayed range?",
    "answer": "Increases grayscale separation for a given difference in HU",
    "choices": [
      "Increases grayscale separation for a given difference in HU",
      "Improves acquired spatial resolution",
      "Reduces patient dose retrospectively",
      "Changes the original HU"
    ],
    "explanation": "Narrowing the display interval increases the grayscale slope while clipping more values outside the interval. It does not change raw image values.",
    "refs": [
      23
    ]
  },
  {
    "id": "q09",
    "topic": "ct",
    "case": false,
    "question": "Which artifact can arise from preferential attenuation of low-energy photons in a polychromatic X-ray beam?",
    "answer": "Beam hardening",
    "choices": [
      "Beam hardening",
      "Chemical shift in MRI",
      "Acoustic shadowing",
      "Doppler aliasing"
    ],
    "explanation": "Beam hardening changes the effective spectrum through matter and can produce cupping or streaks in CT.",
    "refs": [
      13
    ]
  },
  {
    "id": "q10",
    "topic": "mri",
    "case": true,
    "question": "A fictional stabilized trauma patient has persistent unexplained neurological deficits after CT. Which modality is more sensitive to subtle traumatic axonal injury?",
    "answer": "Brain MRI",
    "choices": [
      "Brain MRI",
      "Chest radiography",
      "SPECT of the thyroid",
      "B-mode abdominal ultrasound"
    ],
    "explanation": "MRI can reveal axonal injuries missed on CT; DWI and susceptibility-sensitive sequences are useful. CT remains important for acute triage.",
    "refs": [
      25
    ]
  },
  {
    "id": "q11",
    "topic": "mri",
    "case": true,
    "question": "A patient reports an implanted device before MRI. What is the appropriate principle?",
    "answer": "Verify the exact device and its MR safety conditions before scanning",
    "choices": [
      "Verify the exact device and its MR safety conditions before scanning",
      "Assume every implant is safe",
      "Assume every implant is forbidden",
      "Use a higher field to overcome risk"
    ],
    "explanation": "MRI safety depends on device identity and labeling, conditions of use, and formal screening.",
    "refs": [
      15,
      16
    ]
  },
  {
    "id": "q12",
    "topic": "mri",
    "case": false,
    "question": "Which sequence suppresses free CSF signal to help show many adjacent T2-hyperintense lesions?",
    "answer": "T2 FLAIR",
    "choices": [
      "T2 FLAIR",
      "Plain radiography",
      "PET coincidence detection",
      "Color Doppler"
    ],
    "explanation": "FLAIR uses inversion recovery to suppress fluid signal, commonly CSF in brain imaging.",
    "refs": [
      19
    ]
  },
  {
    "id": "q13",
    "topic": "mri",
    "case": false,
    "question": "At 3 T, what is the approximate hydrogen Larmor frequency using 42.58 MHz/T?",
    "answer": "127.74 MHz",
    "choices": [
      "127.74 MHz",
      "63.87 MHz",
      "14.19 MHz",
      "3 MHz"
    ],
    "explanation": "f₀ = (γ/2π)B₀; 42.58 × 3 = 127.74 MHz.",
    "refs": [
      19
    ]
  },
  {
    "id": "q14",
    "topic": "mri",
    "case": false,
    "question": "Bright DWI signal with low ADC supports which phenomenon?",
    "answer": "Restricted diffusion",
    "choices": [
      "Restricted diffusion",
      "Guaranteed malignancy",
      "Increased X-ray attenuation",
      "Increased acoustic impedance only"
    ],
    "explanation": "DWI can be bright from T2 shine-through; corresponding low ADC supports restricted diffusion. It is not disease-specific.",
    "refs": [
      19
    ]
  },
  {
    "id": "q15",
    "topic": "us",
    "case": true,
    "question": "A fictional adult has right upper quadrant pain and suspected biliary disease. Which listed modality is usually appropriate initially?",
    "answer": "Abdominal ultrasound",
    "choices": [
      "Abdominal ultrasound",
      "Routine brain MRI",
      "Chest fluoroscopy",
      "Whole-body FDG PET"
    ],
    "explanation": "ACR lists abdominal ultrasound as usually appropriate in suspected biliary disease; other tests can be appropriate depending on the clinical context.",
    "refs": [
      26
    ]
  },
  {
    "id": "q16",
    "topic": "us",
    "case": true,
    "question": "A fictional clinician wants real-time information about cardiac valve motion and blood flow. Which technique provides this?",
    "answer": "Echocardiography with Doppler",
    "choices": [
      "Echocardiography with Doppler",
      "Plain chest radiography",
      "Noncontrast head CT",
      "Static skeletal radiography"
    ],
    "explanation": "Ultrasound can image moving structures in real time; Doppler estimates motion-related frequency changes from flowing blood.",
    "refs": [
      5,
      13
    ]
  },
  {
    "id": "q17",
    "topic": "us",
    "case": false,
    "question": "At an ideal Doppler beam–flow angle of 90°, what is the predicted frequency shift?",
    "answer": "Zero",
    "choices": [
      "Zero",
      "Maximum positive shift",
      "Maximum negative shift",
      "Independent of angle"
    ],
    "explanation": "The shift is proportional to cos θ, which is zero at 90°.",
    "refs": [
      13
    ]
  },
  {
    "id": "q18",
    "topic": "us",
    "case": false,
    "question": "Why does increasing ultrasound frequency often reduce penetration?",
    "answer": "Higher frequency generally increases attenuation in tissue",
    "choices": [
      "Higher frequency generally increases attenuation in tissue",
      "Sound becomes ionizing",
      "All echoes become gamma photons",
      "The sound speed becomes zero"
    ],
    "explanation": "Higher frequency generally improves the potential for finer detail but increases attenuation, limiting useful depth.",
    "refs": [
      13
    ]
  },
  {
    "id": "q19",
    "topic": "nm",
    "case": true,
    "question": "A fictional oncology team wants to assess glucose-analogue tracer distribution. Which technique is relevant?",
    "answer": "FDG PET",
    "choices": [
      "FDG PET",
      "Plain skeletal radiograph",
      "T1 MRI without tracer",
      "B-mode ultrasound"
    ],
    "explanation": "FDG PET depicts the distribution of a radiolabeled glucose analogue; uptake is not specific to cancer and must be interpreted in context.",
    "refs": [
      20
    ]
  },
  {
    "id": "q20",
    "topic": "nm",
    "case": false,
    "question": "What is detected in conventional PET coincidence imaging?",
    "answer": "Two nearly opposing annihilation photons",
    "choices": [
      "Two nearly opposing annihilation photons",
      "An ultrasound echo pair",
      "Only the positron directly",
      "Two RF pulses"
    ],
    "explanation": "Positron–electron annihilation ordinarily produces two photons of approximately 511 keV each, traveling nearly oppositely.",
    "refs": [
      18
    ]
  },
  {
    "id": "q21",
    "topic": "nm",
    "case": false,
    "question": "After two physical half-lives, what fraction of initial activity remains if biological clearance is ignored?",
    "answer": "25%",
    "choices": [
      "25%",
      "50%",
      "75%",
      "0%"
    ],
    "explanation": "A/A₀ = 2^(−t/T½); after two half-lives, (1/2)² = 1/4.",
    "refs": [
      18
    ]
  },
  {
    "id": "q22",
    "topic": "nm",
    "case": false,
    "question": "How does conventional SPECT select photon direction?",
    "answer": "A physical collimator",
    "choices": [
      "A physical collimator",
      "A proton RF coil",
      "An acoustic lens only",
      "A CT display window"
    ],
    "explanation": "A collimator limits accepted photon directions before detection; rotating gamma cameras acquire projections.",
    "refs": [
      18
    ]
  },
  {
    "id": "q23",
    "topic": "mixed",
    "case": false,
    "question": "Which pair does not use ionizing radiation for its primary image acquisition?",
    "answer": "MRI and ultrasound",
    "choices": [
      "MRI and ultrasound",
      "CT and PET",
      "X-ray and SPECT",
      "CT and MRI"
    ],
    "explanation": "MRI uses magnetic fields and RF; ultrasound uses acoustic waves. CT, radiography and nuclear medicine involve ionizing radiation.",
    "refs": [
      4,
      5,
      9
    ]
  },
  {
    "id": "q24",
    "topic": "mixed",
    "case": true,
    "question": "A fictional patient has a history of a severe reaction to an imaging contrast agent. What is the best general principle?",
    "answer": "Clarify the agent and reaction, then assess risks and alternatives with the clinical team",
    "choices": [
      "Clarify the agent and reaction, then assess risks and alternatives with the clinical team",
      "Assume every contrast class is identical",
      "Ignore the history if the scanner is new",
      "Give a universal contrast dose"
    ],
    "explanation": "Contrast agents differ by class, route and risks. Prior reactions require individualized review and appropriate precautions.",
    "refs": [
      14,
      21
    ]
  },
  {
    "id": "q25",
    "topic": "mixed",
    "case": false,
    "question": "Which statement about imaging resolution is correct?",
    "answer": "Resolution depends on acquisition, reconstruction and the task",
    "choices": [
      "Resolution depends on acquisition, reconstruction and the task",
      "MRI always has higher spatial resolution than every CT",
      "PET always resolves smaller anatomic structures than CT",
      "Zoom creates new acquired detail"
    ],
    "explanation": "Spatial and contrast resolution differ. Display magnification cannot recover missing acquisition detail.",
    "refs": [
      13,
      18
    ]
  },
  {
    "id": "q26",
    "topic": "mixed",
    "case": false,
    "question": "Does absence of ionizing radiation mean MRI and ultrasound have no safety considerations?",
    "answer": "No; each has modality-specific safety requirements",
    "choices": [
      "No; each has modality-specific safety requirements",
      "Yes, both are risk-free",
      "Yes, for every exposure duration",
      "Only CT has safety requirements"
    ],
    "explanation": "MRI requires magnetic-field and device screening; ultrasound uses acoustic energy and should be used prudently.",
    "refs": [
      15,
      17
    ]
  }
];
