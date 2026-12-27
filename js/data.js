/* Services, prices and bank rates.
   Edit a price here and it changes on every page that shows it. */
(function () {
  "use strict";

  /* Photos that already live on the current website. */
  var LIVE = "https://kutusslab.lk/";
  function live(path) { return LIVE + encodeURI(path); }

  window.KDL = {
    live: live,

    services: [
      { id: "3d", icon: "cube", cat: "design", img: "3d_printing", name: "3D Printing", price: "Starting from Rs. 12.00 per gram",
        desc: "High-quality 3D printing services using durable materials like PLA and resin. Ideal for prototypes, custom parts, and creative projects." },
      { id: "iot", icon: "iot", cat: "iot", img: "iot", name: "IoT Project Development", price: "Starting from Rs. 6,800 (or Rs. 1,000/hr)",
        desc: "Smart automation, sensor-based systems, and custom embedded solutions for students, prototypes, and business applications." },
      { id: "home", icon: "smart", cat: "iot", img: "smart_home", name: "Smart Home Automation", price: "Packages starting from Rs. 6,800",
        desc: "Lighting control, security systems, and IoT-based automation for modern living." },
      { id: "uni", icon: "book", cat: "academic", img: "university", name: "University Assignment Help", price: "Writing: Rs. 2.50 – 4.00/word, Dev: Rs. 1,000/hr",
        desc: "Project support and technical writing across various IT and engineering subjects." },
      { id: "ai", icon: "ai", cat: "academic", img: "ai_robotic", name: "AI, ML and Robotic Projects", price: "Starting from Rs. 2,000/hr, Projects from Rs. 10,000",
        desc: "Advanced Machine Learning and Robotics development services for students and businesses." },
      { id: "drone", icon: "drone", cat: "design", img: "drone", name: "Custom Drone Design", price: "Starting from Rs. 2,500/hr, Projects from Rs. 10,000",
        desc: "Tailored drone design and development services for specific industrial or hobbyist applications." },
      { id: "cad", icon: "cad", cat: "design", img: "cad_modeling", name: "CAD Modeling and Simulation", price: "Rs. 3,000 per hour",
        desc: "We offer CAD modeling and simulation services for product design, engineering analysis, and 3D visualization." },
      { id: "green", icon: "leaf", cat: "iot", img: "greenhouse", name: "Green House Automation", price: "Starting from Rs. 6,900",
        desc: "We offer greenhouse automation solutions including temperature control, irrigation systems, and smart monitoring." },
      { id: "cctv", icon: "cctv", cat: "security", img: "cctv", name: "CCTV and Home Security System", price: "Starting from Rs. 4,000 per point",
        desc: "We provide CCTV and home security system installation services for homes and businesses." },
      { id: "rnd", icon: "flask", cat: "academic", img: "rnd", name: "Custom R&D Solutions", price: "Starting from Rs. 3,500 per hour",
        desc: "We provide custom R&D solutions for innovative projects, prototypes, and advanced technical requirements." },
      { id: "wiring", icon: "plug", cat: "energy", img: "wiring", name: "Smart House Wiring & Safety", price: "Starting from Rs. 2,500 per point",
        desc: "We offer smart house wiring and safety system installation services, including secure electrical setups and protection solutions." }
    ],

    banks: {
      dfcc: { name: "DFCC Bank", rates: ["4%", "5%", "8%"], limit: "Rs. 10,000 – 600,000" },
      com: { name: "Commercial Bank", rates: ["0% FREE", "6%", "10%"], limit: "Rs. 10,000 – 1,000,000" },
      hnb: { name: "HNB Bank", rates: ["0% FREE", "0% FREE", "Contact Us"], limit: "Standard Bank Limits Apply" }
    }
  };
})();
