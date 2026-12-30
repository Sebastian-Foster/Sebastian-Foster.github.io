/* ============================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT TO UPDATE THE SITE.

   TO ADD A PROJECT: copy a whole { ... } block inside PROJECTS,
   paste it at the top of the list, and change the text.
   - "id" must be unique, lowercase, letters/numbers/hyphens only.
   - "category" creates the tabs automatically (new name = new tab).
   - Photos: put files in the images/ folder, reference as "images/name.jpg".
   - Videos: put small files in videos/ ("videos/name.mp4"), or use
     type "youtube" with the video ID (the part after v= in the URL).
   Mind the commas between blocks and between fields.
   ============================================================ */

const PROFILE = {
  name: "Sebastian Foster",
  tagline: "Electrical engineering student at Trinity University. I design digital and analog circuits, high-frequency systems, and the hardware around them.",
  email: "sfoster3@trinity.edu",
  linkedin: "https://linkedin.com/in/sebas-foster",
  resume: "SebastianFoster_Resume.pdf",
  about: [
    "I'm a student at Trinity University expected to graduate in 2028. I am studying electrical engineering with a minor in mathematics. I enjoy applying the theory and concepts I learn in the classroom to real-world solutions and simulations.",
    "Along with various independent projects, I'm currently collaborating with a high-frequency electronics professor doing research on passive logic gates. In Summer 2026, I was chosen to intern at a renowned biomedical engineering lab at the University of Texas. I also studied abroad at ITBA where I got to collaborate with other engineering students in Buenos Aires.",
    "Besides engineering, I also enjoy working on my 1991 Porsche 944, I play club soccer at my university, and I love to spend time with family and friends."
  ],

  skills: {
    "Design and simulation": ["HFSS", "MATLAB", "Fusion 360", "Python", "LTSpice", "Verilog", "Quartus"],
    "Electronics": ["Analog Circuit Design","Digital Circuit Design", "PCB layout and testing", "Microcontrollers"],
    "Fabrication": ["3D printing", "Lathe","Welding", "Mechanical prototyping"],
    "Languages": ["Spanish", "English"]
  }
};

const PROJECTS = [
 



 {
    id: "passive-logic-gates",
    title: "Passive logic gates at Gbps data rates",
    category: "Electronics",
    year: "2026 Fall to present",
    role: "Research collaborator, Trinity University",
    summary: "Logic gates built from passive components only, with no power supply, operating at gigabit data rates.",
    topics: ["HFSS", "S-parameter analysis", "Multi-stage Modeling"],
    tools: ["Passive Electronics", "S-parameter analysis", "Signal Processing"],
    description: [
      "Working with Dr. Joshua Schwartz, I'm expanding research on a validated passive LC-circuit NOT gate by testing it's multi-stage logic capabilities and optimizing the response. We are also working towards modifying the lattice to perform different logical operations, therefore inventing a library of passive logic gates.",
      "We first execute simulations and design in HFSS and obtain the S-paramaters of the device, then use the Fast-Fourier Transform in MATLAB to simulate an NRZ data stream and validate the functionality of the gate, and prepare the circuit for PCB implementation and testing."

    ],
    highlights: [
      "Built on a validated passive LC-circuit NOT gate",
      "Optimized the response of the NOT gate.",
      // "NAND gate designed and simulated in HFSS",
      // "S-parameter analysis of the power combiner, diode threshold stage, and NOT gate",
      // "Moving toward PCB fabrication and measurement"
    ],
    media: [
      { type: "image",   src: "images/not-gate-hfss.png", caption: "HFSS model of the NOT gate." },
      { type: "image",   src: "images/opt-not-ltspice.png", caption: "Circuit simulation for optimized NOT gate." },
      // { type: "image",   src: "images/s-parameters.png",    caption: "Simulated S-parameters" },
    ],
    links: [
  { label: "Passive NOT Gate Report (PDF)", url: "files/A_Passive_NOT_Gate_at_Gbps_Data_Rates_Using_an_LC_Lattice.pdf" },
  { label: "Fall 2026 Progress Report (PDF)", url: "files/Fall2026_SemesterReport_PassiveLogic.pdf" },
]
  },




  {
    id: "solar-tracker",
    title: "Dual-axis Solar Tracking System",
    category: "Electronics",
    year: "2026 Fall",
    role: "Designer",
    summary: "A solar panel that turns to follow the brightest light source.",
    topics: ["Solder Boards", "Microcontrollers", "Mechatronics"],
    tools: ["Mechatronics", "Design & Fabrication", "Motor Control"],
    description: [
      "This dual-axis solar tracking system compares light intensity across opposing sensors to control the tilt and yaw of the panel, incorporating a programmed deadband to improve tracking stability and LED indicators to display ambient light levels. ",
      "The system uses an Arduino Micro, four photoresistors, and two continuous-rotation servos to orient a solar panel toward the strongest light source. I also designed and fabricated a custom enclosure, 3D-printed components, and integrated the electronics into a cohesive and functioning system. Testing demonstrated successful tracking across multiple light-source orientations while identifying opportunities for improved motion control and energy efficiency."
    ],
    highlights: [
      "Custom panel design with inserts for photoresistors + Adafruit mini solar panel",
      "Solder board mounted under the panel to keep circuitry organized."
    ],
    media: [
       { type: "image",   src: "images/solar-tracker.png", caption: "Finished dual-axis solar tracker." },
       { type: "video",   src: "videos/solar-tracker-demo.mp4", caption: "Dual-axis solar tracker following a light source." },
      // { type: "youtube", id: "VIDEO_ID_HERE", caption: "Full demo" },
    ],
    links: [
{ label: "Download the full report (PDF)", url: "files/solar-tracker-report.pdf" },
]
  },




 {
    id: "open-source-coaxial-bioprinter",
    title: "Bioprinters at UT",
    category: "Biomedical",
    year: "2026 Summer",
    role: "Engineering lab assistant, University of Texas, Zoldan Lab",
    summary: "Open-source bioprinting hardware for engineered tissue vessels, work at the Zoldan Lab for cardiac tissue research.",
    tools: ["Design & Fabrication", "Circuit Design", "Systems Design"],
    topics: ["BME", "Circuit Design", "Systems Design"],
    description: [
  "In summer 2026, I was selected to join the Zoldan Lab in the University of Texas biomedical engineering department, led by principal investigator Dr. Janet Zoldan. One of the lab's focuses is the development of iPSC-derived tissue constructs for cardiac tissue repair and replacement, and engineered tissue like this needs vascular structures to keep cells alive. I worked on bioprinting hardware for fabricating tissue vessels, split across two projects: an open-source, low-cost pneumatic bioprinter, and a platform that converts an Ender 3 into a direct-drive coaxial bioprinter.",
  "For the pneumatic bioprinter, I designed a novel dual-channel system from the electronics up. MOSFET solenoid drivers switch the pressure channels, flyback protection circuitry shields the electronics from the solenoids, and a wireless microcontroller controls extrusion. Using lab air lines and low-cost parts keeps the design accessible to labs that can't afford commercial bioprinters.",
  "For the coaxial bioprinter, I modeled and fabricated an adaptive direct-drive coaxial extrusion system that mounts to the chassis of an Ender 3 3D printer. Coaxial extrusion deposits a material in layers around a core, which is the geometry needed to print hollow, vessel-like structures."
],
    highlights: [
      "Dual-channel pneumatic design with wireless extrusion control",
      "MOSFET solenoid drivers with flyback protection",
      "Modeled and fabricated a direct-drive coaxial extrusion system"
    ],
    cover: "images/bioprinter-overview-picture.png",
media: [
  { type: "image", src: "images/bioprinter-frontview.png", caption: "Front view of the finished motor-driven syringe extrusion coaxial bioprinter." },
  { type: "image", src: "images/bioprinter-sideview.png", caption: "Side view of the finished motor-driven syringe extrusion coaxial bioprinter." },
  { type: "image", src: "images/pneumatic-bioprinter-plans.png", caption: "Plans for the pneumatic bioprinter using lab air lines." },
],
    links: [
{ label: "Zoldan Lab Page", url: "https://www.zoldanlab.bme.utexas.edu/" }
]
  },

{
   id: "breadboard-to-milled-pcb",
    title: "Breadboard to milled PCB: one circuit, three implementations",
    category: "Electronics",
    year: "2026 Fall",
    role: "Designer",
    summary: "A 1 Hz 555 timer oscillator built three ways, then measured and compared on an oscilloscope.",
    tools: ["PCB Schematic and layout", "Digital Design Implementation"],
    topics: ["PCB Schematic and layout", "PCB milling", "SMD solder paste and reflow", "Oscilloscope", "Digital multimeter"],
    description: [
      "The goal was a 555 timer astable oscillator that blinks an LED once a second with equal time on and off. Th project was done to investigate how a design gets from paper to a working board, and how much the implementation method matters.",
      "I designed the 555 oscillator, built the circuit on a breadboard, then on a solder board, then as a custom PCB. For the PCB, I drew the schematic in Fusion using the exact parts available, converted it to a single-sided layout, and routed every trace by hand to the shop's trace-width and spacing rules. CAM files drove a mill that engraved the traces and cut the holes and outline. I placed the SMD parts with tweezers and solder paste, then reflowed the board in a temperature-controlled oven.",
      "All three versions worked. Measured frequencies ranged from 0.913 to 0.985 Hz against 0.905 Hz calculated, and measured duty cycles ranged from 50.5% to 51.4% against 48% calculated. The three boards differed from each other by under 8% in frequency and under 2% in duty cycle.",
    ],
    highlights: [
      "Full PCB workflow: schematic, hand-routed single-sided layout, CAM, milling, SMD placement, and reflow",
      "Same circuit built on breadboard, solder board, and milled PCB, with results compared",
      "Measured frequency within about 9% of calculation on every board",
    ],
    media: [
      { type: "image", src: "images/rcb-wcomps.png", caption: "Milled PCB with the 555 oscillator reflowed onto it." },
      { type: "image", src: "images/555-implementations.png", caption: "Breadboard, solder board, and milled PCB implementations of the circuit." },
      { type: "image", src: "images/rcb-nocomps.png", caption: "Milled PCB before placing components." },
      { type: "image", src: "images/rcb-layout.png", caption: "Milled PCB CAD design." },
      { type: "video",   src: "videos/rcb-demo.mp4", caption: "Milled PCB demo video." },
      // { type: "image", src: "images/solder-board.jpg",        caption: "Solder board version" },
      // { type: "image", src: "images/scope-routed-board.png",  caption: "Oscilloscope output of the PCB version" },
    ],
    links: [
{ label: "Download the full report (PDF)", url: "files/Lab2Report_DLD_SebastianFoster.pdf" },
]
  }
];
