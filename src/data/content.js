/**
 * Long-form copy, professionally rewritten from the brochure.
 * Edit text here; components only render it.
 */
export const hero = {
  eyebrow: "Packaging Manufacturer in Karachi",
  titleStart: "Eye-Catching",
  titleHighlight: "Printing & Packaging",
  titleEnd: "Services",
  subtitle:
    "Custom packaging boxes and folding cartons for food, pharma, cosmetics and FMCG brands, designed, printed and manufactured in-house in Karachi.",
};

/** Trust strip: verifiable facts only (no invented numbers). */
export const stats = [
  { id: "est", value: 2019, label: "Established", counter: true },
  { id: "cert", value: "ISO 22000", label: "Food Safety Certified" },
  { id: "haccp", value: "HACCP", label: "Certified by SGS" },
  { id: "colour", value: 5, suffix: "-Colour", label: "Heidelberg Offset", counter: true },
  { id: "design", value: "In-house", label: "Design to Delivery" },
];

export const about = {
  eyebrow: "About Us",
  title: "Where creativity meets precision printing",
  story: [
    "Habib Print Pack Industries (Pvt) Ltd. was established in 2019 by an experienced director and a dedicated team. From day one, we set out to become a trusted printing and packaging partner, investing in modern printing technology and continuously upgrading to match the best in the industry.",
    "We handle every job end to end, from concept and design to precise, on-time production. That means our clients no longer need to outsource design separately and then place print orders elsewhere.",
    "Today, HPP serves satisfied customers in Pakistan and abroad across pharmaceuticals, cosmetics, confectionery, food and many other manufacturing sectors. Quality, creativity and originality guide every project, without compromise.",
  ],
  vision:
    "To be the acknowledged leader in the printing industry through consistent innovation and creativity, with an unwavering eye for quality.",
  mission: [
    "Ensure maximum satisfaction for every client",
    "Achieve international standards in printing",
    "Ensure quality through a professional team and modern technology",
    "Continuously upgrade our technology to deliver the highest quality",
    "Introduce our clients to the latest trends in printing and packaging",
  ],
  chairman: {
    // TODO: confirm chairman's name and add a real photo
    name: "Chairman",
    title: "Habib Print Pack Industries (Pvt) Ltd.",
    message:
      "Doing more of what you do, and doing it better, is a key driver of business success. Established in 2019, we are a high-quality printing facility equipped with state-of-the-art machines and technology to handle all your printing and packaging needs. We are proud to see this enterprise grow from strength to strength, and none of it would have been possible without optimism and teamwork. We are grateful to everyone who has contributed to our growth, and we promise our customers continued dedication, because they are behind every success we achieve.",
  },
};

/** Process steps: generic production flow. */
export const process = [
  { icon: "PenTool", title: "Design", text: "Our in-house team develops or refines your artwork and structure." },
  { icon: "FileCheck", title: "Prepress", text: "Files are checked, proofed and prepared for accurate printing." },
  { icon: "Printer", title: "Printing", text: "Offset printing on Heidelberg presses for consistent colour." },
  { icon: "Scissors", title: "Finishing & Die-Cutting", text: "Lamination, UV, foiling, embossing and precision die-cutting." },
  { icon: "PackageCheck", title: "Pasting & Gluing", text: "Boxes are folded and glued, including clutch-bottom pasting." },
  { icon: "Truck", title: "Delivery", text: "Finished packaging is packed and dispatched to you." },
];

/** Why choose us. Fixes the brochure's duplicated heading. */
export const whyUs = [
  { icon: "ShieldCheck", title: "Quality Certified", text: "ISO 22000 and HACCP certified by SGS, suitable for food and pharma packaging." },
  { icon: "Cpu", title: "Modern Technology, Superior Output", text: "The right presses, the best print techniques and skilled people deliver high-quality, cost-effective output." },
  { icon: "PenTool", title: "In-house Design", text: "From concept to print-ready artwork under one roof, with no separate design agency needed." },
  { icon: "Zap", title: "Fast Turnaround", text: "Efficient workflows and automation help us meet the timelines our clients require." },
  { icon: "BadgeDollarSign", title: "Cost-effective Output", text: "Substantial investment in technology keeps quality high and costs competitive." },
  { icon: "Handshake", title: "A Partner, Not Just a Printer", text: "Customer satisfaction is our top priority. We aim to exceed expectations on every order." },
];

export const team = [
  { id: "design", icon: "Palette", title: "Design Team", text: "A young, creative design team bringing fresh, innovative ideas for today's consumers." },
  { id: "sales", icon: "Users", title: "Sales Team", text: "Coordinates every job from start to finish, giving you a stress-free process and the best final output." },
  { id: "multilingual", icon: "Languages", title: "Multilingual Staff", text: "Accurate data entry and proofreading services in multiple languages." },
];

export const testimonials = [
  { quote: "Habib Print Pack has completely transformed our packaging supply chain. Their quality is consistent, and they always deliver on time.", author: "Procurement Manager", company: "Leading FMCG Brand" },
  { quote: "The in-house design team helped us refine our box structures, saving us costs while improving the shelf appeal of our products.", author: "Marketing Director", company: "Pharmaceutical Co." },
  { quote: "Their HACCP and ISO 22000 certifications give us the peace of mind we need for our food packaging. A truly reliable partner.", author: "Supply Chain Head", company: "Confectionery Manufacturer" },
];

export const sustainability = {
  title: "Committed to Sustainable Packaging",
  intro: "We understand the environmental impact of packaging. That’s why we offer eco-friendly options and optimize our processes to reduce waste.",
  points: [
    "Recycled and Kraft paperboard options",
    "Eco-friendly, soy-based printing inks",
    "Waste reduction through precise die-cutting automation",
    "Energy-efficient manufacturing processes"
  ]
};

export const qa = {
  title: "Stringent Quality Assurance",
  intro: "Every batch of packaging goes through rigorous testing to ensure it meets international standards for durability and safety.",
  points: [
    { title: "Color Consistency", text: "Advanced spectrophotometers ensure precise brand color matching on every run." },
    { title: "Structural Integrity", text: "Burst and crush testing for corrugated boxes to guarantee product safety during transit." },
    { title: "Food Safety Compliance", text: "ISO 22000 & HACCP certified processes ensuring hygienic production environments." },
    { title: "Defect Inspection", text: "Automated and manual checks for precise die-cutting, clean edges, and perfect gluing." },
  ]
};

export const faqs = [
  { q: "What is your typical turnaround time?", a: "Turnaround times depend on the complexity and volume of the order. Generally, standard packaging orders take 7 to 10 business days after final artwork approval." },
  { q: "Do you offer minimum order quantities (MOQs)?", a: "Yes, our MOQ varies depending on the product type and manufacturing process. Please contact our sales team with your requirements for specific details." },
  { q: "Can you help with the packaging design?", a: "Absolutely! We have an in-house graphic design team that can take your concept and turn it into a print-ready packaging structure." },
  { q: "Are your boxes safe for direct food contact?", a: "Yes, we are ISO 22000 and HACCP certified by SGS. We manufacture food-grade packaging in a highly controlled and hygienic environment." },
  { q: "What file formats do you accept for artwork?", a: "We accept high-resolution files from both Mac and Windows, preferably in Adobe Illustrator (.ai), PDF, or EPS formats with outlined fonts and CMYK colors." },
];
