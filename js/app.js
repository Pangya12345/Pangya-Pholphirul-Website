"use strict";
/* =====================================================================
   PORTFOLIO_DATA — the single source of truth for the whole site.
   To add content, append an object to the matching array.
   Every visible text field is { en: "...", th: "..." }.
   GitHub placeholders use "#github-repo-url": search for it and paste
   the real repository URL when the repo is public.
   ===================================================================== */
const GH = "https://github.com/Pangya12345/";
const PORTFOLIO_DATA = {

  /* ---------- Profile ---------- */
  profile: {
    name: { en: "Pangya Pholphirul", th: "ปังยะ ผลพิรุฬห์" },
    links: [
      // Empty url = icon hidden. Add yours later, e.g. "mailto:you@example.com"
      { id: "email",   label: "Email",          url: "" },
      { id: "github",  label: "GitHub",         url: "https://github.com/Pangya12345" },
      // Add later, e.g. "https://www.linkedin.com/in/your-name"
      { id: "linkedin",label: "LinkedIn",       url: "" },
      // Add later, e.g. "https://scholar.google.com/citations?user=XXXX"
      { id: "scholar", label: "Google Scholar", url: "" }
    ],
    cvUrl: "", // Add later: put your CV in this folder as cv.pdf and set cvUrl: "cv.pdf"
    bio: {
      en: [
        "I'm an engineer and researcher drawn to one question: <strong>how does a brain compute?</strong> I work where brain science meets computation, in <strong>computational neuroscience</strong> and <strong>neural computing</strong>. I build 3D brain models and biophysical simulations so neural circuits and brain states can be watched, poked and measured on a screen.",
        "My engineering foundation comes from <strong>CMKL University</strong>'s competency-based curriculum in Interdisciplinary AI & Computer Engineering, where every skill is proven with real projects. Before any of that, I grew up on the tennis court as a <strong>former Thailand National Junior Tennis Player</strong> and <strong>Thailand Junior National Champion</strong>. Tennis taught me discipline, grit and how to compete one point at a time, and I bring those habits to every experiment and every line of code.",
        "This site is my digital home: a living archive of what I explore, everything I build, and who I am beyond the lab."
      ],
      th: [
        "ผมเป็นวิศวกรและนักวิจัยที่หลงใหลในคำถามเดียว: <strong>สมองคำนวณได้อย่างไร?</strong> งานของผมอยู่ตรงจุดที่วิทยาศาสตร์สมองมาบรรจบกับการคำนวณ คือ <strong>ประสาทวิทยาศาสตร์เชิงคำนวณ (Computational Neuroscience)</strong> และ <strong>การคำนวณเชิงประสาท (Neural Computing)</strong> ผมสร้างแบบจำลองสมองสามมิติและการจำลองเชิงชีวฟิสิกส์ เพื่อให้เราได้เห็น ทดลอง และวัดการทำงานของวงจรประสาทและสภาวะต่าง ๆ ของสมองได้บนหน้าจอ",
        "รากฐานด้านวิศวกรรมของผมมาจากหลักสูตรแบบอิงสมรรถนะ (Competency-based) ด้านปัญญาประดิษฐ์และวิศวกรรมคอมพิวเตอร์แบบสหวิทยาการของ <strong>CMKL University</strong> ซึ่งทุกทักษะต้องพิสูจน์ด้วยผลงานจริง และก่อนหน้านั้น ผมเติบโตมาบนคอร์ตเทนนิสในฐานะ <strong>อดีตนักเทนนิสเยาวชนทีมชาติไทย</strong> และ <strong>แชมป์เยาวชนประเทศไทย</strong> เทนนิสสอนให้ผมมีวินัย ความอดทน และหัวใจนักสู้ที่เล่นทีละแต้ม ซึ่งผมนำมาใช้ในทุกการทดลองและทุกบรรทัดของโค้ด",
        "เว็บไซต์นี้คือบ้านดิจิทัลของผม เป็นคลังที่มีชีวิตของสิ่งที่ผมสำรวจ ทุกสิ่งที่ผมสร้าง และตัวตนของผมนอกห้องแล็บ"
      ]
    },
    focus: [
      { icon: "brain",    en: "Computational Neuroscience",              th: "ประสาทวิทยาศาสตร์เชิงคำนวณ" },
      { icon: "cpu",      en: "Neural Computing",                        th: "การคำนวณเชิงประสาท" },
      { icon: "zap",      en: "Spiking Neural Networks",                 th: "โครงข่ายประสาทแบบสไปก์ (SNN)" },
      { icon: "binary",   en: "Neural Coding",                           th: "การเข้ารหัสข้อมูลของระบบประสาท" },
      { icon: "sparkles", en: "Brain-Inspired AI",                       th: "ปัญญาประดิษฐ์ที่ได้แรงบันดาลใจจากสมอง" },
      { icon: "box",      en: "3D Brain Modeling & Neural Simulation",   th: "แบบจำลองสมองสามมิติและการจำลองระบบประสาท" }
    ]
  },

  /* ---------- Research & Explorations ----------
     status: "progress" | "preprint" | "published" | "report" | "planned"
     thumb:  an image path, or one of the built-in SVG motifs:
             "brain" | "econ" | "pca" | "snn"                                  */
  research: [
    {
      id: "brain-sim",
      status: "progress",
      year: "2026",
      thumb: "brain",
      title: { en: "Living Brain: 3D Brain Tractography & Biophysical Neural Simulation",
               th: "Living Brain: แผนที่เส้นใยประสาทสมองสามมิติและการจำลองระบบประสาทเชิงชีวฟิสิกส์" },
      venue: { en: "Independent research · interactive WebGL simulation", th: "งานวิจัยอิสระ · การจำลองแบบโต้ตอบได้ด้วย WebGL" },
      tags: ["LIF neurons", "DTI tractography", "Hebbian plasticity", "LFP", "Three.js"],
      abstract: {
        en: "A working, interactive model of a brain that runs in the browser. A translucent 3D cortex is filled with glowing white-matter fibre tracts in the style of diffusion-tensor (DTI) tractography, linking the cortex, thalamus and cerebellum. Inside it, a leaky integrate-and-fire (LIF) spiking network runs live. Action potentials travel along the fibres with length-dependent conduction delays and cable attenuation, and synapses change through Hebbian plasticity. Brain-state presets and physics sliders (drive current, membrane time constant, conduction velocity, inhibition) move the network between regimes such as rest and seizure-like synchrony. A live raster plot, local field potential (LFP) trace and power spectrum show the result as it happens.",
        th: "แบบจำลองสมองที่ทำงานได้จริงและโต้ตอบได้บนเบราว์เซอร์ เปลือกสมองสามมิติแบบโปร่งแสงถูกเติมด้วยเส้นใยเนื้อขาว (white-matter tracts) ที่เรืองแสงในสไตล์ภาพ DTI tractography เชื่อมโยงเปลือกสมอง ทาลามัส และสมองน้อย ภายในมีโครงข่ายนิวรอนแบบ Leaky Integrate-and-Fire (LIF) ทำงานแบบเรียลไทม์ ศักย์ไฟฟ้าเคลื่อนไหว (action potential) วิ่งไปตามเส้นใยพร้อมความหน่วงตามระยะทางและการลดทอนสัญญาณตามทฤษฎีเคเบิล และไซแนปส์ปรับความแรงด้วยกลไก Hebbian plasticity ผู้ใช้สามารถเลือกสภาวะสมองสำเร็จรูปหรือปรับพารามิเตอร์ทางฟิสิกส์ (กระแสกระตุ้น ค่าคงที่เวลาของเยื่อหุ้มเซลล์ ความเร็วการนำสัญญาณ และการยับยั้ง) เพื่อพาโครงข่ายไปสู่สภาวะต่าง ๆ เช่น ภาวะพัก หรือการซิงโครไนซ์คล้ายอาการชัก แล้วดูผลผ่าน raster plot สัญญาณ LFP และสเปกตรัมกำลังได้ทันที"
      },
      highlights: {
        en: ["LIF dynamics: τ·dV/dt = −(V − V_rest) + R·I, spike at −55 mV, then reset", "Conduction delay = fibre length ÷ velocity, with exponential cable attenuation", "Hebbian learning (dw/dt = η·x_pre·x_post): neurons that fire together wire together", "Click the cortex to inject current and watch activity spread along the tracts", "GPU-friendly rendering: BufferGeometry, custom shaders, additive blending and bloom"],
        th: ["พลวัตแบบ LIF: τ·dV/dt = −(V − V_rest) + R·I ยิงสไปก์ที่ −55 mV แล้วรีเซ็ต", "ความหน่วงการนำสัญญาณ = ความยาวเส้นใย ÷ ความเร็ว พร้อมการลดทอนแบบเอ็กซ์โพเนนเชียลตามทฤษฎีเคเบิล", "การเรียนรู้แบบ Hebbian (dw/dt = η·x_pre·x_post): นิวรอนที่ยิงพร้อมกันจะเชื่อมกันแน่นขึ้น", "คลิกที่เปลือกสมองเพื่อฉีดกระแส แล้วดูกิจกรรมแพร่ไปตามเส้นใยประสาท", "เรนเดอร์ด้วย GPU อย่างมีประสิทธิภาพ: BufferGeometry, shader ที่เขียนเอง, additive blending และ bloom"]
      },
      code: GH + "3D-Brain-Tractography-Biophysical-Neural-Simulation",
      bibtex: "@misc{pholphirul2026livingbrain,\n  author       = {Pholphirul, Pangya},\n  title        = {Living Brain: 3D Brain Tractography and Biophysical Neural Simulation},\n  year         = {2026},\n  howpublished = {\\url{https://github.com/Pangya12345/3D-Brain-Tractography-Biophysical-Neural-Simulation}},\n  note         = {Interactive simulation, work in progress}\n}"
    },
    {
      id: "neuroecon",
      status: "progress",
      year: "2026",
      thumb: "econ",
      title: { en: "Neuroeconomics of Temporal Discounting in Thai E-Commerce",
               th: "ประสาทเศรษฐศาสตร์ของการลดค่าตามเวลา (Temporal Discounting) ในอีคอมเมิร์ซไทย" },
      venue: { en: "Independent research · data collection stage", th: "งานวิจัยอิสระ · ขั้นเก็บข้อมูล" },
      tags: ["Neuroeconomics", "Intertemporal choice", "Python", "Playwright", "Web data"],
      abstract: {
        en: "Why do people take a smaller reward now over a larger one later? Temporal discounting is one of the clearest windows into how the brain's valuation systems weigh time. This project studies it in the wild, through real consumer behaviour on Thailand's two largest marketplaces. The first stage is a reproducible data pipeline that collects about 30,000 product reviews from 2026, from Thailand-based shops on Shopee and Lazada, to look for signals of impatience and delay sensitivity, such as reactions to delivery time and flash-sale urgency.",
        th: "ทำไมคนเราถึงเลือกรางวัลเล็ก ๆ ตอนนี้ มากกว่ารางวัลที่ใหญ่กว่าในอนาคต? การลดค่าตามเวลา (temporal discounting) เป็นหน้าต่างที่ชัดเจนที่สุดบานหนึ่งที่ทำให้เห็นว่าระบบประเมินคุณค่าในสมองชั่งน้ำหนักเรื่องเวลาอย่างไร โปรเจกต์นี้ศึกษาปรากฏการณ์ดังกล่าวจากพฤติกรรมผู้บริโภคจริงบนสองแพลตฟอร์มค้าออนไลน์ที่ใหญ่ที่สุดของไทย ขั้นแรกคือการสร้างไปป์ไลน์เก็บข้อมูลที่ทำซ้ำได้ เพื่อรวบรวมรีวิวสินค้าปี 2026 ราว 30,000 รายการจากร้านค้าในประเทศไทยบน Shopee และ Lazada สำหรับค้นหาสัญญาณของความใจร้อนและความอ่อนไหวต่อการรอคอย เช่น ปฏิกิริยาต่อระยะเวลาจัดส่ง หรือความเร่งรีบของแฟลชเซล"
      },
      highlights: {
        en: ["Collects Thailand-only shops and 2026 reviews; resumable and de-duplicated", "Captures the network responses the page already makes instead of calling private APIs directly", "Waits for a human whenever a login or captcha appears; login cookies are never committed", "Next: text features for delay sensitivity, then fitting hyperbolic vs. exponential discounting models"],
        th: ["เก็บเฉพาะร้านค้าในไทยและรีวิวปี 2026 รันต่อจากจุดเดิมได้และตัดข้อมูลซ้ำอัตโนมัติ", "ดักจับ network response ที่หน้าเว็บเรียกเองตามปกติ แทนการยิง API ส่วนตัวโดยตรง", "หยุดรอให้คนจัดการเมื่อเจอหน้าล็อกอินหรือ captcha และไม่เคย commit คุกกี้ล็อกอิน", "ขั้นต่อไป: สกัดฟีเจอร์จากข้อความที่สะท้อนความอ่อนไหวต่อการรอ แล้วเปรียบเทียบโมเดลการลดค่าแบบไฮเปอร์โบลิกกับเอ็กซ์โพเนนเชียล"]
      },
      code: GH + "neuroeconomic-temporal-discounting-2026",
      bibtex: "@misc{pholphirul2026discounting,\n  author       = {Pholphirul, Pangya},\n  title        = {Neuroeconomics of Temporal Discounting in Thai E-Commerce},\n  year         = {2026},\n  howpublished = {\\url{https://github.com/Pangya12345/neuroeconomic-temporal-discounting-2026}},\n  note         = {Work in progress}\n}"
    },
    {
      id: "eigenface",
      status: "report",
      year: "2026",
      thumb: "pca",
      title: { en: "Eigenfaces: Low-Dimensional Face Representation with PCA",
               th: "Eigenfaces: การแทนภาพใบหน้าในมิติต่ำด้วย PCA" },
      venue: { en: "Technical report · CMKL MAT-208 Vector Spaces (team of 4)", th: "รายงานทางเทคนิค · วิชา MAT-208 Vector Spaces, CMKL (ทีม 4 คน)" },
      tags: ["PCA", "Linear algebra", "Computer vision", "Python"],
      abstract: {
        en: "A 100×100 grayscale face lives in a 10,000-dimensional space, yet real faces cluster on a much smaller subspace, much as the visual cortex is thought to encode faces efficiently. Following Sirovich & Kirby (1987) and Turk & Pentland (1991), we derive eigenfaces from the empirical covariance matrix, project faces onto the leading components, and recognise identities by distance in this compact feature space.",
        th: "ภาพใบหน้าขาวดำขนาด 100×100 พิกเซลอยู่ในปริภูมิ 10,000 มิติ แต่ใบหน้าจริงกลับกระจุกตัวอยู่บนปริภูมิย่อยที่เล็กกว่ามาก คล้ายกับแนวคิดที่ว่าเปลือกสมองส่วนการมองเห็นเข้ารหัสใบหน้าอย่างประหยัด งานนี้อ้างอิง Sirovich & Kirby (1987) และ Turk & Pentland (1991) โดยหา eigenfaces จากเมทริกซ์ความแปรปรวนร่วมเชิงประจักษ์ ฉายภาพใบหน้าลงบนองค์ประกอบหลัก แล้วจำแนกตัวบุคคลด้วยระยะทางในปริภูมิฟีเจอร์ขนาดกะทัดรัดนี้"
      },
      highlights: {
        en: ["Covariance → eigen-decomposition → top-k eigenfaces", "Reconstruction error vs. number of components", "Nearest-neighbour recognition in eigenface space"],
        th: ["เมทริกซ์ความแปรปรวนร่วม → การแยกค่าเฉพาะ → eigenfaces k ตัวแรก", "ความคลาดเคลื่อนในการสร้างภาพคืนเทียบกับจำนวนองค์ประกอบ", "การจำแนกใบหน้าด้วยเพื่อนบ้านใกล้สุดในปริภูมิ eigenface"]
      },
      code: GH + "AICE-MAT208-Vector-Spaces",
      bibtex: "@techreport{chaivorapongsa2026eigenface,\n  author      = {Chaivorapongsa, Thipok and Sombhongchaiyakul, Punnawat and Pholphirul, Pangya and Chomkoh, Phatadon},\n  title       = {Eigenface and Facial Recognition},\n  institution = {CMKL University},\n  type        = {MAT-208 Vector Spaces Report},\n  year        = {2026}\n}"
    },
    {
      id: "snn-agenda",
      status: "planned",
      year: "2027+",
      thumb: "snn",
      title: { en: "Toward Whole-Brain State Models: Spiking Networks Across Conditions",
               th: "สู่แบบจำลองสภาวะสมองทั้งระบบ: โครงข่ายประสาทแบบสไปก์ภายใต้สภาวะต่าง ๆ" },
      venue: { en: "Research direction · next chapter", th: "ทิศทางการวิจัย · บทต่อไป" },
      tags: ["Spiking neural networks", "Neural coding", "Brain states", "Neuromorphic"],
      abstract: {
        en: "Where the Living Brain project is heading: scaling the 3D simulation from illustrative regions to anatomically grounded connectomes, and asking how the same circuits produce different brain states (wakefulness, sleep, anaesthesia, seizure) as conditions change. Along the way: how information is encoded in spike timing, and which of those principles can make AI systems more efficient and brain-like.",
        th: "ทิศทางต่อไปของโปรเจกต์ Living Brain คือการขยายการจำลองสามมิติจากบริเวณสมองเชิงสาธิต ไปสู่คอนเนกโทมที่อิงกายวิภาคจริง และตั้งคำถามว่าวงจรเดียวกันสร้างสภาวะสมองที่ต่างกัน (ตื่น หลับ ภายใต้ยาสลบ หรือชัก) ได้อย่างไรเมื่อเงื่อนไขเปลี่ยนไป ระหว่างทางยังรวมถึงการศึกษาว่าข้อมูลถูกเข้ารหัสในจังหวะเวลาของสไปก์อย่างไร และหลักการใดบ้างที่ช่วยให้ระบบ AI มีประสิทธิภาพและใกล้เคียงสมองมากขึ้น"
      },
      highlights: {
        en: ["Anatomical connectivity from open tractography atlases", "Mean-field vs. spiking descriptions of brain-state transitions", "Temporal and population codes; links to neuromorphic hardware"],
        th: ["การเชื่อมต่อเชิงกายวิภาคจาก tractography atlas แบบเปิด", "เปรียบเทียบคำอธิบายแบบ mean-field กับแบบสไปก์ในการเปลี่ยนสภาวะสมอง", "รหัสเชิงเวลาและรหัสเชิงประชากร และการเชื่อมโยงกับฮาร์ดแวร์ neuromorphic"]
      },
      code: "",
      bibtex: ""
    }
  ],

  /* ---------- Projects & GitHub archive ----------
     cat: "neuro" | "ai" | "software" | "creative"
     repo: full URL, or "#github-repo-url" placeholder, or "" for none      */
  projects: [
    { id: "brain-sim", cat: "neuro", year: "2026", image: "", motif: "brain",
      title: { en: "Living Brain: 3D Tractography & Neural Simulation", th: "Living Brain: แผนที่เส้นใยประสาทสามมิติและการจำลองนิวรอน" },
      summary: { en: "Interactive 3D brain with DTI-style fibre tracts and a live LIF spiking network: conduction delays, Hebbian plasticity, raster, LFP and spectrum.", th: "สมองสามมิติแบบโต้ตอบได้ พร้อมเส้นใยประสาทสไตล์ DTI และโครงข่ายนิวรอน LIF แบบเรียลไทม์ มีความหน่วงการนำสัญญาณ Hebbian plasticity, raster, LFP และสเปกตรัม" },
      details: { en: ["Single-file WebGL app built on Three.js with custom shaders and bloom.", "Brain-state presets and physics sliders, each tied to one number in the equations.", "A plain-language guide explains the physics for non-specialists."], th: ["เว็บแอป WebGL ไฟล์เดียว สร้างด้วย Three.js พร้อม shader ที่เขียนเองและเอฟเฟกต์ bloom", "มีสภาวะสมองสำเร็จรูปและแถบปรับค่าฟิสิกส์ โดยแต่ละแถบผูกกับตัวเลขหนึ่งตัวในสมการ", "มีคำอธิบายภาษาง่ายสำหรับผู้ที่ไม่ใช่ผู้เชี่ยวชาญ"] },
      tags: ["Three.js", "WebGL", "LIF", "JavaScript"], repo: GH + "3D-Brain-Tractography-Biophysical-Neural-Simulation", demo: "" },

    { id: "neuroecon", cat: "research", year: "2026", image: "", motif: "econ",
      title: { en: "Temporal Discounting Data Pipeline", th: "ไปป์ไลน์ข้อมูลสำหรับศึกษา Temporal Discounting" },
      summary: { en: "Resumable Playwright scrapers collecting ~30k 2026 reviews from Thai Shopee and Lazada shops for a neuroeconomics study.", th: "ตัวเก็บข้อมูลด้วย Playwright ที่รันต่อได้ เก็บรีวิวปี 2026 ราว 3 หมื่นรายการจากร้านค้าไทยบน Shopee และ Lazada สำหรับงานวิจัยประสาทเศรษฐศาสตร์" },
      details: { en: ["Intercepts the page's own network responses, with an HTML fallback.", "De-duplicates reviews, skips products already collected, and writes CSV after every page.", "Waits for a human whenever a captcha or login appears."], th: ["ดักจับ network response ของหน้าเว็บเอง และอ่านจาก HTML เป็นแผนสำรอง", "ตัดรีวิวซ้ำ ข้ามสินค้าที่เก็บแล้ว และบันทึก CSV ทุกหน้า", "หยุดรอให้คนจัดการเมื่อเจอ captcha หรือหน้าล็อกอิน"] },
      tags: ["Python", "Playwright", "Data"], repo: GH + "neuroeconomic-temporal-discounting-2026", demo: "" },

    { id: "eigenface", cat: "aice", year: "2026", image: "", motif: "pca",
      title: { en: "Eigenface Facial Recognition", th: "ระบบจดจำใบหน้าด้วย Eigenface" },
      summary: { en: "PCA-based face recognition: eigen-decomposition of the face covariance matrix and nearest-neighbour matching in eigenface space.", th: "การจดจำใบหน้าด้วย PCA: แยกค่าเฉพาะของเมทริกซ์ความแปรปรวนร่วมของใบหน้า แล้วจับคู่ด้วยเพื่อนบ้านใกล้สุดในปริภูมิ eigenface" },
      details: { en: ["Team project for MAT-208 Vector Spaces, with a written report and presentation.", "Studies how many components are needed to reconstruct and recognise a face."], th: ["โปรเจกต์ทีมในวิชา MAT-208 Vector Spaces พร้อมรายงานและการนำเสนอ", "ศึกษาว่าต้องใช้องค์ประกอบหลักกี่ตัวจึงจะสร้างภาพคืนและจดจำใบหน้าได้"] },
      tags: ["Python", "NumPy", "PCA"], repo: GH + "AICE-MAT208-Vector-Spaces", demo: "" },

    { id: "kmeans", cat: "aice", year: "2026", image: "", motif: "cluster",
      title: { en: "Customer Segmentation with K-Means", th: "การแบ่งกลุ่มลูกค้าด้วย K-Means" },
      summary: { en: "Three clustering experiments on mall-customer data: income vs. spending, then adding age and gender, with the elbow method and PCA projections.", th: "การทดลองจัดกลุ่ม 3 ชุดกับข้อมูลลูกค้าห้าง: รายได้กับการใช้จ่าย แล้วเพิ่มอายุและเพศ พร้อมใช้ elbow method และการฉายภาพด้วย PCA" },
      details: { en: ["Feature scaling and searching for the best k.", "2D PCA visualisations of multi-feature clusters.", "Written interpretation of each segment."], th: ["ปรับสเกลฟีเจอร์และค้นหาค่า k ที่เหมาะสม", "แสดงผลกลุ่มหลายฟีเจอร์ด้วย PCA สองมิติ", "ตีความลักษณะของแต่ละกลุ่มเป็นลายลักษณ์อักษร"] },
      tags: ["scikit-learn", "pandas", "Clustering"], repo: GH + "AICE-AIC201-Supervised-Learning-and-Unsupervised-Learning", demo: "" },

    { id: "classic-ml", cat: "aice", year: "2026", image: "", motif: "tree",
      title: { en: "KNN Income Model & Iris Decision Tree", th: "โมเดลทำนายรายได้ด้วย KNN และต้นไม้ตัดสินใจสำหรับ Iris" },
      summary: { en: "Supervised learning work: reading confusion matrices for a KNN income classifier and building an interpretable decision tree on Iris.", th: "งานการเรียนรู้แบบมีผู้สอน: ตีความ confusion matrix ของตัวจำแนกรายได้ด้วย KNN และสร้างต้นไม้ตัดสินใจที่อธิบายได้สำหรับชุดข้อมูล Iris" },
      details: { en: ["Precision, recall and the cost of each error type.", "Concept mind map linking supervised and unsupervised methods."], th: ["Precision, recall และต้นทุนของความผิดพลาดแต่ละแบบ", "แผนผังความคิดเชื่อมโยงวิธีแบบมีผู้สอนและไม่มีผู้สอน"] },
      tags: ["KNN", "Decision Tree", "Evaluation"], repo: GH + "AICE-AIC201-Supervised-Learning-and-Unsupervised-Learning", demo: "" },

    { id: "svd", cat: "aice", year: "2026", image: "", motif: "matrix",
      title: { en: "Image Compression with SVD", th: "การบีบอัดภาพด้วย SVD" },
      summary: { en: "Splits a photo into rank-1 layers per colour channel and keeps only the top k, trading file size against visual quality.", th: "แยกภาพถ่ายออกเป็นชั้น rank-1 ในแต่ละช่องสี แล้วเก็บไว้เพียง k ชั้นแรก เพื่อแลกขนาดไฟล์กับคุณภาพของภาพ" },
      details: { en: ["Beginner-friendly notebook explaining pixels → matrices → singular values.", "Compression ratio vs. reconstruction quality curves.", "Compared hand derivations with AI-generated solutions."], th: ["โน้ตบุ๊กที่อธิบายเข้าใจง่าย ตั้งแต่พิกเซล → เมทริกซ์ → ค่าเอกฐาน", "กราฟอัตราการบีบอัดเทียบกับคุณภาพการสร้างภาพคืน", "เปรียบเทียบการพิสูจน์ด้วยมือกับคำตอบที่สร้างโดย AI"] },
      tags: ["NumPy", "Linear algebra", "Jupyter"], repo: GH + "AICE-MAT209-Matrices", demo: "" },

    { id: "ridge", cat: "aice", year: "2026", image: "", motif: "curve",
      title: { en: "The Zen Master: Polynomial Least Squares & Ridge", th: "The Zen Master: กำลังสองน้อยสุดแบบพหุนามและ Ridge" },
      summary: { en: "Fits noisy samples of a hidden sine path, showing overfitting with high-degree polynomials and how ridge regularisation tames it.", th: "ฟิตข้อมูลที่มีสัญญาณรบกวนจากเส้นทางไซน์ที่ซ่อนอยู่ แสดงการ overfit ของพหุนามดีกรีสูง และวิธีที่ ridge regularization ช่วยควบคุม" },
      details: { en: ["Reproducible experiment with personal parameters and a fixed seed.", "Normal equations, bias–variance trade-off and λ sweeps."], th: ["การทดลองที่ทำซ้ำได้ ด้วยพารามิเตอร์เฉพาะตัวและ seed คงที่", "สมการปกติ (normal equations) การแลกเปลี่ยน bias–variance และการไล่ค่า λ"] },
      tags: ["NumPy", "Regression", "Regularisation"], repo: GH + "AICE-MAT210-Linear-Systems", demo: "" },

    { id: "haggle", cat: "code", year: "2026", image: "", motif: "chat",
      title: { en: "Haggle Market (ตลาดต่อราคา)", th: "ตลาดต่อราคา (Haggle Market)" },
      summary: { en: "A 2D pixel-art bargaining game: haggle over mangoes with Mae Kha Somsri, an AI market vendor who replies to what you actually say, in English or Thai, by text or voice.", th: "เกมต่อราคาแนว 2D pixel art: ต่อราคามะม่วงกับแม่ค้าสมศรี แม่ค้า AI ปากร้ายใจดีที่ตอบตามสิ่งที่ผู้เล่นพูดจริง ๆ เล่นได้ทั้งภาษาไทยและอังกฤษ ทั้งพิมพ์และพูด" },
      details: { en: ["Node.js backend calling the Gemini or Claude API, with a parallel fallback model when replies are slow.", "Rule engine with a secret floor price, plus an offline scripted mode so the game never stalls.", "Canvas-rendered 320×180 market scene, scaled pixel-perfect and mobile-friendly; edge-case test suite."], th: ["Backend ด้วย Node.js เรียก Gemini หรือ Claude API พร้อมโมเดลสำรองที่ถามคู่ขนานเมื่อตอบช้า", "ระบบกติกาที่มีราคาต่ำสุดแบบลับ และโหมดออฟไลน์แบบสคริปต์เพื่อไม่ให้เกมค้าง", "ฉากตลาดวาดด้วย canvas ความละเอียด 320×180 ขยายแบบพิกเซลคม รองรับมือถือ และมีชุดทดสอบกรณีขอบ"] },
      tags: ["Node.js", "LLM", "Canvas", "Vercel"], repo: GH + "Haggle-Market", demo: "https://haggle-market.vercel.app" },

    { id: "furious-fuel", cat: "code", year: "2026", image: "images/projects/furious-fuel.jpg", motif: "hand",
      title: { en: "FURIOUS FUEL", th: "FURIOUS FUEL" },
      summary: { en: "A 3D slingshot game played with your bare hands in front of a webcam: aim with an open hand, make a fist to lock, pull back for power, release to fire.", th: "เกมหนังสติ๊กสามมิติที่เล่นด้วยมือเปล่าหน้าเว็บแคม: แบมือเพื่อเล็ง กำมือเพื่อล็อกเป้า ดึงกลับเพื่อเพิ่มแรง แล้วปล่อยมือเพื่อยิง" },
      details: { en: ["Unity 6 (URP) with a generated scene; four levels and five birds with unique powers.", "MediaPipe hand tracking runs entirely in the browser, so no video leaves the device.", "16 languages; WebGL build deployed to GitHub Pages by GitHub Actions."], th: ["Unity 6 (URP) พร้อมฉากที่สร้างด้วยโค้ด มี 4 ด่าน และนก 5 ตัวที่มีพลังต่างกัน", "การติดตามมือด้วย MediaPipe ทำงานในเบราว์เซอร์ทั้งหมด วิดีโอไม่ถูกส่งออกจากเครื่อง", "รองรับ 16 ภาษา และ deploy เวอร์ชัน WebGL ขึ้น GitHub Pages ผ่าน GitHub Actions"] },
      tags: ["Unity", "C#", "MediaPipe", "Computer vision"], repo: GH + "FURIOUS-FUEL", demo: "https://pangya12345.github.io/FURIOUS-FUEL/" },

    { id: "chibi-clash", cat: "urd", year: "2026", image: "images/projects/chibi-clash-menu.jpg",
      title: { en: "Chibi Clash", th: "Chibi Clash" },
      summary: { en: "A PvP fighting game where ultimate moves are triggered by sitting upright and gesturing at a webcam, turning good posture into a game mechanic.", th: "เกมต่อสู้ PvP ที่ท่าไม้ตายจะทำงานเมื่อผู้เล่นนั่งหลังตรงและทำท่าทางหน้าเว็บแคม เปลี่ยนการนั่งให้ถูกท่าเป็นกลไกของเกม" },
      details: { en: ["Team studio project at CMKL (URD), built in Unity with online multiplayer.", "Keyboard alternative for players without a webcam keeps matches fair; all video is processed locally.", "Also the venture behind my New Venture Design and Fundraising & Pitching work: market segmentation, TAM and pitches."], th: ["โปรเจกต์สตูดิโอแบบทีมที่ CMKL (URD) สร้างด้วย Unity พร้อมโหมดผู้เล่นหลายคนออนไลน์", "มีปุ่มคีย์บอร์ดทดแทนสำหรับผู้ที่ไม่มีเว็บแคมเพื่อความยุติธรรม และประมวลผลวิดีโอในเครื่องทั้งหมด", "ยังเป็นธุรกิจตั้งต้นในงานวิชา New Venture Design และ Fundraising & Pitching: การแบ่งตลาด TAM และการพิตช์"] },
      tags: ["Unity", "Networking", "Pose tracking", "Team"], repo: "https://github.com/EurekaorWhatever/ChibiSmashUnity", demo: "" },

    { id: "chart-ends", cat: "code", year: "2026", image: "images/projects/where-the-chart-ends.jpg",
      title: { en: "Where the Chart Ends", th: "Where the Chart Ends" },
      summary: { en: "A Lovecraftian bullet-hell roguelike from Necronomi Game Jam 2026. You are a cartographer whose paintbrush summons the horrors you must fight.", th: "เกม bullet-hell roguelike แนวสยองขวัญจักรวาลแบบ Lovecraft จาก Necronomi Game Jam 2026 คุณคือนักทำแผนที่ที่พู่กันของตัวเองเรียกสัตว์ประหลาดที่ต้องต่อสู้ออกมา" },
      details: { en: ["\"Your weapon is the thing that's killing you\": painting is both weapon and curse.", "Built with Phaser 4 and Vite."], th: ["\"อาวุธของคุณคือสิ่งที่กำลังฆ่าคุณ\": การวาดภาพเป็นทั้งอาวุธและคำสาป", "สร้างด้วย Phaser 4 และ Vite"] },
      tags: ["Phaser 4", "Vite", "Game jam"], repo: GH + "Where-the-Chart-Ends", demo: "" },

    { id: "door-house", cat: "code", year: "2026", image: "images/projects/door-house.jpg",
      title: { en: "Door House Escape", th: "Door House Escape" },
      summary: { en: "A pixel-art horror escape game: find the key on each floor before the 30-second timer runs out, while dodging ghosts and a laser-firing boss.", th: "เกมหนีออกจากบ้านผีสไตล์พิกเซลอาร์ต: หากุญแจในแต่ละชั้นให้ได้ก่อนเวลา 30 วินาทีหมด พร้อมหลบผีและบอสที่ยิงเลเซอร์" },
      details: { en: ["Vanilla JavaScript and Canvas 2D, with tile maps and hitbox collision.", "On-screen D-pad for mobile play."], th: ["JavaScript ล้วนกับ Canvas 2D ใช้ tile map และการชนแบบ hitbox", "มีปุ่ม D-pad บนจอสำหรับเล่นบนมือถือ"] },
      tags: ["JavaScript", "Canvas", "Game"], repo: GH + "Doll-House", demo: "" },

    { id: "phaser-falling", cat: "code", year: "2026", image: "", motif: "game",
      title: { en: "Phaser 4 Falling Objects Game", th: "เกมรับของตกด้วย Phaser 4" },
      summary: { en: "An arcade catch-the-falling-objects game built on the Phaser 4 RC engine, with scenes, a sprite sheet and a deployment bundle script.", th: "เกมอาร์เคดรับของที่ตกลงมา สร้างด้วยเอนจิน Phaser 4 RC มีการแบ่งฉาก ใช้ sprite sheet และมีสคริปต์รวมไฟล์สำหรับ deploy" },
      details: { en: ["Scene-based architecture in modern JavaScript, with no build tools needed."], th: ["สถาปัตยกรรมแบบแบ่งฉากด้วย JavaScript สมัยใหม่ โดยไม่ต้องใช้ build tool"] },
      tags: ["Phaser 4", "JavaScript"], repo: GH + "Phazer-4-falling-objects-game", demo: "" },

    { id: "winsight", cat: "camp", year: "2026", image: "", motif: "tennis",
      title: { en: "Winsight: AI Coach for Tennis Players", th: "Winsight: โค้ช AI สำหรับนักเทนนิส" },
      summary: { en: "AI Unicorn Launchpad camp venture: personalised warm-up, nutrition and readiness guidance for competitive juniors, amateurs and academies.", th: "ไอเดียธุรกิจจากค่าย AI Unicorn Launchpad: คำแนะนำการวอร์มอัป โภชนาการ และความพร้อมก่อนแข่งแบบเฉพาะตัว สำหรับนักกีฬาเยาวชน มือสมัครเล่น และอะคาเดมี" },
      details: { en: ["\"We use insight to make you win.\" Born from my own years as a competitive junior.", "Problem: not enough knowledge, personalisation, motivation or monitoring."], th: ["\"We use insight to make you win\" เกิดจากประสบการณ์หลายปีในฐานะนักกีฬาเยาวชน", "ปัญหาที่พบ: ขาดความรู้ ขาดความเฉพาะตัว ขาดแรงจูงใจ และขาดการติดตามผล"] },
      tags: ["Venture", "Sports tech", "Pitch"], repo: "", demo: "" },

    { id: "brainogic", cat: "camp", year: "2026", image: "", motif: "brain",
      title: { en: "Brainogic", th: "Brainogic" },
      summary: { en: "AICE Warp 2026 camp project helping 16–18-year-olds (and their parents) learn to use fast-changing AI tools the right way.", th: "โปรเจกต์จากค่าย AICE Warp 2026 ที่ช่วยให้วัยรุ่นอายุ 16–18 ปี (และผู้ปกครอง) เรียนรู้การใช้เครื่องมือ AI ที่เปลี่ยนแปลงเร็วอย่างถูกวิธี" },
      details: { en: ["Problem framing, target users and solution pitch."], th: ["การกำหนดปัญหา กลุ่มผู้ใช้เป้าหมาย และการพิตช์แนวทางแก้ปัญหา"] },
      tags: ["Camp", "EdTech", "Pitch"], repo: "", demo: "" },

    { id: "animation", cat: "camp", year: "2026", image: "", motif: "film",
      title: { en: "The Last Thing I Give You (AI Animation)", th: "The Last Thing I Give You (แอนิเมชันด้วย AI)" },
      summary: { en: "AI Animation Challenge short film about a robot spending its last moments with the boy it raised, made in three art styles: anime, rubber-hose and vintage.", th: "หนังสั้นจาก AI Animation Challenge เรื่องหุ่นยนต์ที่ใช้ช่วงเวลาสุดท้ายกับเด็กชายที่มันเลี้ยงดูมา ทำออกมา 3 สไตล์: อนิเมะ รับเบอร์โฮส และวินเทจ" },
      details: { en: ["Theme: running out of time.", "Multi-agent AI workflow for script, prompts, styles and edit (team of 3)."], th: ["ธีม: เวลาที่กำลังหมดลง", "ใช้ AI หลายเอเจนต์ทำงานร่วมกัน ตั้งแต่บท พรอมต์ สไตล์ภาพ ไปจนถึงการตัดต่อ (ทีม 3 คน)"] },
      tags: ["Generative AI", "Animation", "Storytelling"], repo: "", demo: "" },

    { id: "a11y", cat: "aice", year: "2026", image: "", motif: "a11y",
      title: { en: "YouTube Shorts Accessibility Audit", th: "การตรวจสอบการเข้าถึงได้ของ YouTube Shorts" },
      summary: { en: "WCAG audit with keyboard-only testing, the NVDA screen reader, captions and 200% zoom, followed by a ranked plan of seven universal-design interventions.", th: "ตรวจสอบตามมาตรฐาน WCAG ด้วยการใช้คีย์บอร์ดอย่างเดียว โปรแกรมอ่านหน้าจอ NVDA คำบรรยาย และการซูม 200% แล้วจัดทำแผนปรับปรุงด้วยหลัก Universal Design 7 ข้อ เรียงตามลำดับความสำคัญ" },
      details: { en: ["Claims only what was actually tested; untested items are flagged, not assumed.", "Each intervention has resources, a timeline and a justification."], th: ["ระบุเฉพาะสิ่งที่ทดสอบจริง สิ่งที่ยังไม่ได้ทดสอบจะถูกระบุไว้ ไม่ใช่สันนิษฐานเอาเอง", "ทุกข้อเสนอมีการประเมินทรัพยากร ระยะเวลา และเหตุผลประกอบ"] },
      tags: ["WCAG", "UX", "Accessibility"], repo: "", demo: "" },

    { id: "sec101", cat: "aice", year: "2026", image: "", motif: "data",
      title: { en: "Customer Transaction Data Integration", th: "การบูรณาการข้อมูลธุรกรรมลูกค้า" },
      summary: { en: "Merges two customer-transaction sources with pandas: finding common keys, choosing join types and resolving integration conflicts, with a decision log.", th: "รวมข้อมูลธุรกรรมลูกค้าจากสองแหล่งด้วย pandas: หาคีย์ร่วม เลือกประเภทการ join และแก้ข้อขัดแย้งในการรวมข้อมูล พร้อมบันทึกการตัดสินใจ" },
      details: { en: ["Sanity checks, outer joins, missing-value strategy and conflict resolution.", "Recorded walkthrough video as evidence."], th: ["ตรวจความสมบูรณ์ของข้อมูล ใช้ outer join วางแผนจัดการค่าที่หายไป และแก้ข้อขัดแย้ง", "มีวิดีโอบันทึกการอธิบายเป็นหลักฐาน"] },
      tags: ["pandas", "Data cleaning", "Jupyter"], repo: GH + "AIC-SEC101-Data-and-Information-Fundamentals", demo: "" },

    { id: "cs50p", cat: "code", year: "2026", image: "", motif: "terminal",
      title: { en: "CS50P: Harvard's Python Course & CityWeather", th: "CS50P: คอร์ส Python ของ Harvard และ CityWeather" },
      summary: { en: "All nine CS50P problem sets plus CityWeather, a tested CLI that pulls live weather for any city from the OpenWeatherMap API. Certificate earned.", th: "ทำโจทย์ CS50P ครบทั้ง 9 ชุด พร้อมโปรเจกต์จบ CityWeather โปรแกรมบรรทัดคำสั่งที่มีชุดทดสอบ ดึงข้อมูลสภาพอากาศสดของทุกเมืองจาก OpenWeatherMap API และได้รับใบประกาศนียบัตร" },
      details: { en: ["Unit tests with pytest; regular expressions, file I/O, OOP and libraries.", "Video demo of the final project."], th: ["ทดสอบด้วย pytest รวมถึง regular expressions, การจัดการไฟล์, OOP และการใช้ไลบรารี", "มีวิดีโอสาธิตโปรเจกต์จบ"] },
      tags: ["Python", "pytest", "REST API"], repo: GH + "CS50-Python", demo: "https://youtu.be/Dl2Vm-LoVLI" },

    { id: "udemy100", cat: "code", year: "2026", image: "", motif: "terminal",
      title: { en: "100 Days of Code (Python)", th: "100 Days of Code (Python)" },
      summary: { en: "Daily Python builds: physics and energy-system calculators, Blackjack, a quiz engine, a coffee machine, OOP drills, turtle graphics and more.", th: "ฝึกเขียน Python ทุกวัน: เครื่องคำนวณฟิสิกส์และระบบพลังงาน เกม Blackjack ระบบควิซ เครื่องชงกาแฟ แบบฝึก OOP กราฟิกด้วย turtle และอีกมากมาย" },
      details: { en: ["A steady habit of shipping something small every day."], th: ["สร้างนิสัยส่งมอบผลงานเล็ก ๆ ทุกวันอย่างสม่ำเสมอ"] },
      tags: ["Python", "OOP"], repo: GH + "Udemy-100-Days-of-Code", demo: "" },

    { id: "coding-practice", cat: "code", year: "2026", image: "", motif: "terminal",
      title: { en: "Coding Practice (C)", th: "ฝึกเขียนโปรแกรมภาษา C" },
      summary: { en: "A sandbox for low-level C fundamentals: compiling, memory and the basics underneath higher-level languages.", th: "พื้นที่ทดลองพื้นฐานภาษา C ระดับล่าง: การคอมไพล์ หน่วยความจำ และพื้นฐานที่อยู่เบื้องหลังภาษาระดับสูง" },
      details: { en: ["Where systems thinking starts."], th: ["จุดเริ่มต้นของการคิดเชิงระบบ"] },
      tags: ["C"], repo: GH + "Coding-Practice", demo: "" }
  ],

  /* ---------- CMKL competencies ----------
     cat: "math" | "ai" | "comm" | "hcd" | "studio" | "camp"
     repos: [{ label, url }]; use "#github-repo-url" until the repo is public */
  competencies: [
    { id: "mat208", cat: "y1s1", code: "MAT-208", title: { en: "Vector Spaces", th: "ปริภูมิเวกเตอร์" },
      project: { en: "Eigenface & Facial Recognition (report and presentation)", th: "Eigenface และการจดจำใบหน้า (รายงานและการนำเสนอ)" },
      evidence: { en: "Applied basis, span, projection and eigen-decomposition to build a PCA face-recognition pipeline.", th: "ประยุกต์ใช้ฐานหลัก การแผ่ทั่ว การฉาย และการแยกค่าเฉพาะ เพื่อสร้างระบบจดจำใบหน้าด้วย PCA" },
      skills: ["Eigenvectors", "PCA", "Projection"], repos: [{ label: "AICE-MAT208-Vector-Spaces", url: GH + "AICE-MAT208-Vector-Spaces" }] },
    { id: "mat209", cat: "y1s1", code: "MAT-209", title: { en: "Matrices", th: "เมทริกซ์" },
      project: { en: "Matrix Compression with SVD + assessments", th: "การบีบอัดเมทริกซ์ด้วย SVD และงานประเมินผล" },
      evidence: { en: "Low-rank approximation of real photos, plus assessments comparing hand derivations with AI solutions.", th: "ประมาณค่าภาพถ่ายจริงด้วยเมทริกซ์แรงก์ต่ำ และงานประเมินที่เปรียบเทียบการพิสูจน์ด้วยมือกับคำตอบจาก AI" },
      skills: ["SVD", "Low-rank", "NumPy"], repos: [{ label: "AICE-MAT209-Matrices", url: GH + "AICE-MAT209-Matrices" }] },
    { id: "mat210", cat: "y1s1", code: "MAT-210", title: { en: "Linear Systems", th: "ระบบเชิงเส้น" },
      project: { en: "The Zen Master: Polynomial Least Squares & Ridge", th: "The Zen Master: กำลังสองน้อยสุดแบบพหุนามและ Ridge" },
      evidence: { en: "Solved overdetermined systems with the normal equations and regularised them with ridge.", th: "แก้ระบบสมการที่มีสมการมากกว่าตัวแปรด้วยสมการปกติ และควบคุมด้วย ridge regularization" },
      skills: ["Least squares", "Ridge", "Conditioning"], repos: [{ label: "AICE-MAT210-Linear-Systems", url: GH + "AICE-MAT210-Linear-Systems" }] },
    { id: "mat100", cat: "y1s1", code: "MAT-100", title: { en: "Differential Calculus", th: "แคลคูลัสเชิงอนุพันธ์" },
      project: { en: "Course assessments", th: "งานประเมินผลประจำวิชา" },
      evidence: { en: "Limits, derivatives and rates of change, the language behind neuron membrane dynamics.", th: "ลิมิต อนุพันธ์ และอัตราการเปลี่ยนแปลง ซึ่งเป็นภาษาเบื้องหลังพลวัตของเยื่อหุ้มเซลล์ประสาท" },
      skills: ["Derivatives", "Limits"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },
    { id: "mat103", cat: "y1s1", code: "MAT-103", title: { en: "Integral Calculus", th: "แคลคูลัสเชิงปริพันธ์" },
      project: { en: "Course assessments", th: "งานประเมินผลประจำวิชา" },
      evidence: { en: "Integration techniques and accumulation, the basis for integrate-and-fire models.", th: "เทคนิคการอินทิเกรตและการสะสม ซึ่งเป็นพื้นฐานของแบบจำลอง integrate-and-fire" },
      skills: ["Integration", "Accumulation"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },
    { id: "mat104", cat: "y1s1", code: "MAT-104", title: { en: "Introduction to Optimization", th: "การหาค่าเหมาะที่สุดเบื้องต้น" },
      project: { en: "Course assessments", th: "งานประเมินผลประจำวิชา" },
      evidence: { en: "Cost surfaces, gradients and descent, the engine of machine learning.", th: "พื้นผิวฟังก์ชันต้นทุน เกรเดียนต์ และการลดเกรเดียนต์ ซึ่งเป็นกลไกหลักของแมชชีนเลิร์นนิง" },
      skills: ["Gradient descent", "Convexity"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },

    { id: "aic201", cat: "y1s1", code: "AIC-201", title: { en: "Supervised & Unsupervised Learning", th: "การเรียนรู้แบบมีผู้สอนและไม่มีผู้สอน" },
      project: { en: "K-Means Customer Segmentation · KNN Income Model · Iris Decision Tree", th: "การแบ่งกลุ่มลูกค้าด้วย K-Means · โมเดลรายได้ด้วย KNN · ต้นไม้ตัดสินใจ Iris" },
      evidence: { en: "Built, evaluated and interpreted clustering and classification models end to end.", th: "สร้าง ประเมิน และตีความโมเดลการจัดกลุ่มและการจำแนกประเภทครบทั้งกระบวนการ" },
      skills: ["K-Means", "KNN", "Decision Trees", "Confusion matrix"], repos: [{ label: "AICE-AIC201", url: GH + "AICE-AIC201-Supervised-Learning-and-Unsupervised-Learning" }] },
    { id: "sec101", cat: "y1s1", code: "AIC-SEC101", title: { en: "Data & Information Fundamentals", th: "พื้นฐานข้อมูลและสารสนเทศ" },
      project: { en: "Customer Transaction Data Integration + Decision Log", th: "การบูรณาการข้อมูลธุรกรรมลูกค้า พร้อมบันทึกการตัดสินใจ" },
      evidence: { en: "Integrated messy multi-source data and justified every cleaning decision.", th: "รวมข้อมูลจากหลายแหล่งที่ไม่เรียบร้อย พร้อมให้เหตุผลประกอบทุกการตัดสินใจในการทำความสะอาดข้อมูล" },
      skills: ["pandas", "Joins", "Data quality"], repos: [{ label: "AIC-SEC101-Data-and-Information-Fundamentals", url: GH + "AIC-SEC101-Data-and-Information-Fundamentals" }] },
    { id: "aic101", cat: "y1s1", code: "AIC-101", title: { en: "Introduction to Artificial Intelligence", th: "ปัญญาประดิษฐ์เบื้องต้น" },
      project: { en: "Applying Knowledge of AI Systems and Concepts (essays)", th: "การประยุกต์ความรู้ด้านระบบและแนวคิดของ AI (เรียงความ)" },
      evidence: { en: "Explained how AI systems work and where their limits lie.", th: "อธิบายการทำงานของระบบ AI และข้อจำกัดของระบบเหล่านั้น" },
      skills: ["AI concepts", "Technical writing"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },

    { id: "com104", cat: "y1s1", code: "COM-104", title: { en: "Fundraising & Pitching", th: "การระดมทุนและการพิตช์" },
      project: { en: "Chibi Clash: executive summary, first pitch and impromptu pitch", th: "Chibi Clash: บทสรุปผู้บริหาร การพิตช์ครั้งแรก และการพิตช์แบบฉับพลัน" },
      evidence: { en: "Pitched a game venture live and on video, adapting delivery to the audience.", th: "พิตช์ธุรกิจเกมทั้งแบบสดและแบบวิดีโอ พร้อมปรับวิธีนำเสนอให้เหมาะกับผู้ฟัง" },
      skills: ["Pitching", "Storytelling"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },
    { id: "eni100", cat: "y1s1", code: "ENI-100", title: { en: "New Venture Design", th: "การออกแบบธุรกิจใหม่" },
      project: { en: "Chibi Clash venture: beachhead, TAM, DMU, MVBP and customer validation", th: "ธุรกิจ Chibi Clash: ตลาดหัวหาด TAM, DMU, MVBP และการยืนยันกับลูกค้า" },
      evidence: { en: "Took a product from frustration audit to unit economics using disciplined entrepreneurship.", th: "พาผลิตภัณฑ์ตั้งแต่การสำรวจปัญหาไปจนถึงเศรษฐศาสตร์ต่อหน่วย ด้วยกรอบ disciplined entrepreneurship" },
      skills: ["TAM", "Segmentation", "Validation"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },
    { id: "com100", cat: "y1s1", code: "COM-100", title: { en: "Writing Foundation", th: "พื้นฐานการเขียน" },
      project: { en: "Problem statement, deliverable outline and URD work breakdown", th: "การเขียนประโยคปัญหา โครงร่างงาน และการแตกงานของโปรเจกต์ URD" },
      evidence: { en: "Structured technical writing for real project deliverables.", th: "การเขียนเชิงเทคนิคอย่างเป็นระบบสำหรับงานส่งมอบในโปรเจกต์จริง" },
      skills: ["Technical writing", "Planning"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },

    { id: "hcd501", cat: "y1s1", code: "HCD-501", title: { en: "Accessibility & Universal Design", th: "การเข้าถึงได้และการออกแบบเพื่อทุกคน" },
      project: { en: "YouTube Shorts accessibility audit, intervention plan and value pitch", th: "การตรวจสอบการเข้าถึงได้ของ YouTube Shorts แผนการปรับปรุง และการนำเสนอคุณค่า" },
      evidence: { en: "Tested with keyboard and NVDA against WCAG, then ranked fixes by impact and effort.", th: "ทดสอบด้วยคีย์บอร์ดและ NVDA ตามมาตรฐาน WCAG แล้วจัดลำดับการแก้ไขตามผลกระทบและความพยายาม" },
      skills: ["WCAG", "Screen readers", "Universal design"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },

    { id: "urd", cat: "urd", code: "URD", title: { en: "Studio Project: Chibi Clash", th: "โปรเจกต์สตูดิโอ: Chibi Clash" },
      project: { en: "Chibi Clash: network engineering, character design and game build", th: "Chibi Clash: วิศวกรรมเครือข่าย การออกแบบตัวละคร และการพัฒนาเกม" },
      evidence: { en: "Shipped a multiplayer Unity game as a team, with network-engineering documentation.", th: "พัฒนาเกม Unity แบบผู้เล่นหลายคนร่วมกับทีมจนสำเร็จ พร้อมเอกสารวิศวกรรมเครือข่าย" },
      skills: ["Unity", "Networking", "Teamwork"], repos: [{ label: "ChibiSmashUnity", url: "https://github.com/EurekaorWhatever/ChibiSmashUnity" }] },

    { id: "gamejam", cat: "camp", code: "Game Jam 2026", title: { en: "Necronomi Game Jam 2026", th: "Necronomi Game Jam 2026" },
      project: { en: "Where the Chart Ends: Lovecraftian bullet-hell roguelike", th: "Where the Chart Ends: เกม bullet-hell roguelike แนว Lovecraft" },
      evidence: { en: "Designed and built a complete game under jam time pressure. Certificate earned.", th: "ออกแบบและสร้างเกมที่สมบูรณ์ภายใต้เวลาจำกัดของเกมแจม และได้รับใบประกาศนียบัตร" },
      skills: ["Phaser 4", "Game design", "Rapid prototyping"], repos: [{ label: "Where-the-Chart-Ends", url: GH + "Where-the-Chart-Ends" }] },
    { id: "warp", cat: "camp", code: "AICE Warp 2026", title: { en: "AICE Warp 2026", th: "AICE Warp 2026" },
      project: { en: "Brainogic: helping teens use AI well", th: "Brainogic: ช่วยวัยรุ่นใช้ AI อย่างถูกวิธี" },
      evidence: { en: "Problem discovery and solution pitch. Certificate earned.", th: "ค้นหาปัญหาและพิตช์แนวทางแก้ไข และได้รับใบประกาศนียบัตร" },
      skills: ["Ideation", "Pitching"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },
    { id: "unicorn", cat: "camp", code: "AI Unicorn Launchpad", title: { en: "AI Unicorn Launchpad", th: "AI Unicorn Launchpad" },
      project: { en: "Winsight: AI coach for tennis players", th: "Winsight: โค้ช AI สำหรับนักเทนนิส" },
      evidence: { en: "Turned lived athletic experience into an AI product concept. Certificate earned.", th: "เปลี่ยนประสบการณ์จริงในฐานะนักกีฬาให้เป็นแนวคิดผลิตภัณฑ์ AI และได้รับใบประกาศนียบัตร" },
      skills: ["Product", "Sports tech"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] },
    { id: "animation", cat: "camp", code: "AI Animation", title: { en: "AI Animation Challenge", th: "AI Animation Challenge" },
      project: { en: "The Last Thing I Give You: short film in three styles", th: "The Last Thing I Give You: หนังสั้นใน 3 สไตล์" },
      evidence: { en: "Coordinated several AI tools into one storytelling pipeline. Certificate earned.", th: "ประสานเครื่องมือ AI หลายตัวให้เป็นกระบวนการเล่าเรื่องเดียวกัน และได้รับใบประกาศนียบัตร" },
      skills: ["Generative AI", "Storyboarding"], repos: [{ label: "GitHub Repo", url: "#github-repo-url" }] }
  ],

  /* ---------- Athletics ---------- */
  athletics: {
    story: {
      en: [
        "I spent my childhood and early teens on the court, training and competing as a member of Thailand's national junior tennis team. The LTAT once described me as a player with \"the heart of a fighter\", and that is still the part of tennis I carry with me.",
        "Tennis is a lonely, honest sport: nobody can play the point for you. It taught me to prepare obsessively, stay calm when a match turns, and come back the next morning to do it again. Those are the same habits research asks for."
      ],
      th: [
        "ผมใช้ช่วงวัยเด็กจนถึงวัยรุ่นตอนต้นอยู่บนคอร์ต ฝึกซ้อมและแข่งขันในฐานะนักเทนนิสเยาวชนทีมชาติไทย สมาคมลอนเทนนิสแห่งประเทศไทยเคยเขียนถึงผมว่าเป็นนักหวดผู้มี \"หัวใจนักสู้\" และนั่นคือสิ่งที่ผมยังพกติดตัวมาจากเทนนิสจนถึงทุกวันนี้",
        "เทนนิสเป็นกีฬาที่โดดเดี่ยวและซื่อตรง ไม่มีใครเล่นแต้มนั้นแทนเราได้ มันสอนให้ผมเตรียมตัวอย่างละเอียด ใจเย็นเมื่อเกมพลิก และกลับมาซ้อมใหม่ในเช้าวันถัดไป ซึ่งเป็นนิสัยเดียวกับที่งานวิจัยต้องการ"
      ]
    },
    achievements: [
      { icon: "trophy", title: { en: "Boys' Doubles U14 Champion, Royal Trophy", th: "แชมป์ประเภทชายคู่ อายุไม่เกิน 14 ปี (ถ้วยพระราชทาน)" },
        detail: { en: "60th Thailand Junior Tennis Championships", th: "การแข่งขันเทนนิสเยาวชนชิงแชมป์ประเทศไทย ครั้งที่ 60" } },
      { icon: "medal", title: { en: "Thailand Junior National Champion", th: "แชมป์เยาวชนประเทศไทย" },
        detail: { en: "National junior title", th: "ตำแหน่งแชมป์ระดับประเทศรุ่นเยาวชน" } },
      { icon: "flag", title: { en: "Former Thailand National Junior Tennis Player", th: "อดีตนักเทนนิสเยาวชนทีมชาติไทย" },
        detail: { en: "Represented Thailand at junior level", th: "เป็นตัวแทนประเทศไทยในระดับเยาวชน" } }
    ],
    media: [
      { type: "article", icon: "newspaper", source: { en: "LTAT · Lawn Tennis Association of Thailand", th: "สมาคมกีฬาลอนเทนนิสแห่งประเทศไทย" },
        title: { en: "ปังยะ ผลพิรุฬห์ นักหวดผู้มี 'หัวใจนักสู้'", th: "ปังยะ ผลพิรุฬห์ นักหวดผู้มี 'หัวใจนักสู้'" },
        blurb: { en: "Feature article: Pangya Pholphirul, the player with a fighter's heart.", th: "บทความพิเศษเกี่ยวกับเส้นทางนักเทนนิสผู้มีหัวใจนักสู้" },
        image: "images/IMG_5136.JPG", url: "https://share.google/QXnc06FEPEyi9Gvie" },
      { type: "video", icon: "play", source: { en: "YouTube · Match highlight", th: "YouTube · ไฮไลต์การแข่งขัน" },
        title: { en: "ชายคู่ รอบชิงฯ อายุไม่เกิน 14 ปี (แชมป์ประเทศไทย ครั้งที่ 60)", th: "ชายคู่ รอบชิงฯ อายุไม่เกิน 14 ปี (แชมป์ประเทศไทย ครั้งที่ 60)" },
        blurb: { en: "Boys' Doubles U14 final, 60th Thailand Junior National Championships.", th: "รอบชิงชนะเลิศประเภทชายคู่ อายุไม่เกิน 14 ปี ชิงแชมป์ประเทศไทย ครั้งที่ 60" },
        image: "https://img.youtube.com/vi/S6K87kpeGjs/hqdefault.jpg", fallback: "images/IMG_5129.JPG", url: "https://youtu.be/S6K87kpeGjs?si=ZO2KQLwoeXCwKF8W" },
      { type: "tv", icon: "tv", source: { en: "TV · Sustainable Life EP.26 (คิดเพื่อชีวิตยั่งยืน)", th: "รายการ คิดเพื่อชีวิตยั่งยืน EP.26" },
        title: { en: "ฝันใหญ่ ของคนตัวเล็ก", th: "ฝันใหญ่ ของคนตัวเล็ก" },
        blurb: { en: "\"Big dreams of a small person\": a TV feature on my journey.", th: "สารคดีโทรทัศน์เล่าเรื่องราวความฝันและเส้นทางของผม" },
        image: "https://img.youtube.com/vi/uoF6pkFiF1o/hqdefault.jpg", fallback: "images/IMG_5128.JPG", url: "https://youtu.be/uoF6pkFiF1o?si=t8wNz87B-wtEWXxS" },
      { type: "social", icon: "image", source: { en: "Facebook · Athletic highlight", th: "Facebook · ไฮไลต์นักกีฬา" },
        title: { en: "เส้นทางนักเทนนิสเยาวชนทีมชาติไทย — ปังยะ ผลพิรุฬห์", th: "เส้นทางนักเทนนิสเยาวชนทีมชาติไทย — ปังยะ ผลพิรุฬห์" },
        blurb: { en: "The road of a Thailand national junior tennis player.", th: "เรื่องราวเส้นทางสู่การเป็นนักเทนนิสเยาวชนทีมชาติไทย" },
        image: "images/IMG_5130.JPG", url: "https://www.facebook.com/share/p/1AQjihnNMq/" }
    ]
  },

  /* ---------- Hobbies (found across my files and photos) ---------- */
  hobbies: [
    { icon: "circle-dot", title: { en: "Tennis", th: "เทนนิส" }, text: { en: "Still my favourite way to think clearly.", th: "ยังคงเป็นวิธีที่ผมชอบที่สุดในการทำให้หัวโล่ง" } },
    { icon: "gamepad-2", title: { en: "Game Jams & Game Dev", th: "เกมแจมและการสร้างเกม" }, text: { en: "Phaser, Unity, pixel art and webcam-controlled games.", th: "Phaser, Unity, พิกเซลอาร์ต และเกมที่ควบคุมด้วยเว็บแคม" } },
    { icon: "map", title: { en: "Travel & Culture", th: "ท่องเที่ยวและวัฒนธรรม" }, text: { en: "Bangkok's temples, Xi'an's pagodas, mountain lakes.", th: "วัดในกรุงเทพฯ เจดีย์ในซีอาน และทะเลสาบบนภูเขา" } },
    { icon: "clapperboard", title: { en: "AI Storytelling", th: "เล่าเรื่องด้วย AI" }, text: { en: "Short films and animation made with generative tools.", th: "หนังสั้นและแอนิเมชันที่สร้างด้วยเครื่องมือ AI" } }
  ],

  /* ---------- Gallery: every photo in images/ ----------
     cat: "tennis" | "cmkl" | "travel" | "life"                              */
  gallery: [
    { src: "images/IMG_5134.JPG", cat: "tennis", w: 1566, h: 1044, cap: { en: "Forehand under pressure", th: "โฟร์แฮนด์ในจังหวะกดดัน" } },
    { src: "images/IMG_5128.JPG", cat: "tennis", w: 1566, h: 1044, cap: { en: "Ready position, junior tournament", th: "ท่าเตรียมพร้อมในการแข่งขันรุ่นเยาวชน" } },
    { src: "images/IMG_5129.JPG", cat: "tennis", w: 1567, h: 1045, cap: { en: "Running forehand on the hard court", th: "โฟร์แฮนด์ขณะวิ่งบนคอร์ตฮาร์ด" } },
    { src: "images/IMG_5130.JPG", cat: "tennis", w: 1566, h: 1044, cap: { en: "Two-handed backhand", th: "แบ็กแฮนด์สองมือ" } },
    { src: "images/IMG_5131.JPG", cat: "tennis", w: 1567, h: 1045, cap: { en: "Loading the backhand", th: "เตรียมตีแบ็กแฮนด์" } },
    { src: "images/IMG_5136.JPG", cat: "tennis", w: 1566, h: 1044, cap: { en: "Low forehand, eyes on the ball", th: "โฟร์แฮนด์ลูกต่ำ สายตาจับที่ลูก" } },
    { src: "images/IMG_5135.JPG", cat: "tennis", w: 1108, h: 1477, cap: { en: "After the match", th: "หลังจบการแข่งขัน" } },
    { src: "images/IMG_5115.JPG", cat: "cmkl", w: 1284, h: 1274, cap: { en: "At CMKL University (Carnegie Mellon University · CMKL Thailand)", th: "ที่ CMKL University (Carnegie Mellon University · CMKL Thailand)" } },
    { src: "images/IMG_5127.JPG", cat: "cmkl", w: 1108, h: 1477, cap: { en: "AICE shirt by the koi pond", th: "เสื้อ AICE ริมบ่อปลาคาร์ป" } },
    { src: "images/IMG_5133.JPG", cat: "cmkl", w: 1149, h: 1425, cap: { en: "Dressed for a formal day", th: "แต่งกายเต็มยศสำหรับวันสำคัญ" } },
    { src: "images/IMG_5132.JPG", cat: "cmkl", w: 1108, h: 1477, cap: { en: "Suit, tie and a rainy morning", th: "สูท เนกไท กับเช้าวันฝนตก" } },
    { src: "images/IMG_5120.JPG", cat: "travel", w: 1477, h: 1108, cap: { en: "Reclining Buddha, Wat Pho, Bangkok", th: "พระพุทธไสยาส วัดโพธิ์ กรุงเทพฯ" } },
    { src: "images/IMG_5126.JPG", cat: "travel", w: 1108, h: 1477, cap: { en: "Beneath the Reclining Buddha", th: "ใต้องค์พระพุทธไสยาส" } },
    { src: "images/IMG_5122.JPG", cat: "travel", w: 1108, h: 1477, cap: { en: "Stone guardians and chedis, Wat Pho", th: "ตุ๊กตาศิลาจีนและพระมหาเจดีย์ วัดโพธิ์" } },
    { src: "images/IMG_5123.JPG", cat: "travel", w: 1108, h: 1477, cap: { en: "Among the chedis", th: "ท่ามกลางพระเจดีย์" } },
    { src: "images/IMG_5121.JPG", cat: "travel", w: 1108, h: 1477, cap: { en: "Temple guardian, Bangkok", th: "ทวารบาลหน้าวัด กรุงเทพฯ" } },
    { src: "images/IMG_5124.JPG", cat: "travel", w: 1477, h: 1108, cap: { en: "Porcelain-mosaic temple walls", th: "ผนังวัดประดับกระเบื้องเคลือบ" } },
    { src: "images/IMG_5125.JPG", cat: "travel", w: 1108, h: 1477, cap: { en: "Resting by a stone guardian", th: "พักข้างตุ๊กตาศิลาจีน" } },
    { src: "images/IMG_5119.JPG", cat: "travel", w: 1108, h: 1477, cap: { en: "Giant Wild Goose Pagoda, Xi'an", th: "เจดีย์ห่านป่าใหญ่ ซีอาน" } },
    { src: "images/IMG_5118.JPG", cat: "travel", w: 1108, h: 1477, cap: { en: "Ancient temple colonnade, China", th: "ระเบียงเสาโบราณ ประเทศจีน" } },
    { src: "images/IMG_5137.JPG", cat: "travel", w: 1108, h: 1477, cap: { en: "Old street in Xi'an, Shaanxi", th: "ถนนเก่าในซีอาน มณฑลส่านซี" } },
    { src: "images/IMG_5114.JPG", cat: "travel", w: 1108, h: 1477, cap: { en: "Mountain lake reflections", th: "เงาสะท้อนทะเลสาบกลางหุบเขา" } },
    { src: "images/IMG_5116.JPG", cat: "life", w: 1108, h: 1477, cap: { en: "Riverside afternoon", th: "บ่ายริมแม่น้ำ" } },
    { src: "images/IMG_5117.JPG", cat: "life", w: 1108, h: 1477, cap: { en: "By the river", th: "ริมสายน้ำ" } },
    { src: "images/IMG_5113.JPG", cat: "life", w: 741, h: 836, cap: { en: "Everyday smiles", th: "รอยยิ้มในวันธรรมดา" } }
  ],


  /* ---------- "Now": what I'm doing at the moment ---------- */
  now: [
    { en: "Building <strong>Living Brain</strong>, a 3D brain simulation, toward whole-brain state models.", th: "กำลังพัฒนา <strong>Living Brain</strong> แบบจำลองสมองสามมิติ มุ่งสู่แบบจำลองสภาวะสมองทั้งระบบ" },
    { en: "Collecting data for a <strong>neuroeconomics</strong> study of temporal discounting.", th: "กำลังเก็บข้อมูลสำหรับงานวิจัย<strong>ประสาทเศรษฐศาสตร์</strong>เรื่องการลดค่าตามเวลา" },
    { en: "Year 1 at <strong>CMKL University</strong> (AICE), proving one competency at a time.", th: "นักศึกษาปี 1 ที่ <strong>CMKL University</strong> (AICE) พิสูจน์สมรรถนะทีละด้าน" }
  ],

  /* ---------- Recognition: honours, certificates, talks, films ----------
     Add an item to any group: { year, title:{en,th}, org:{en,th}, url? }      */
  recognition: [
    { id: "honours", icon: "trophy", title: { en: "Honours & Titles", th: "เกียรติประวัติและตำแหน่ง" }, items: [
      { year: "Junior", yearTh: "เยาวชน", title: { en: "Boys' Doubles U14 Champion, Royal Trophy", th: "แชมป์ชายคู่ อายุไม่เกิน 14 ปี ถ้วยพระราชทาน" }, org: { en: "60th Thailand Junior Tennis Championships", th: "การแข่งขันเทนนิสเยาวชนชิงแชมป์ประเทศไทย ครั้งที่ 60" }, url: "https://youtu.be/S6K87kpeGjs?si=ZO2KQLwoeXCwKF8W" },
      { year: "Junior", yearTh: "เยาวชน", title: { en: "Thailand Junior National Champion", th: "แชมป์เยาวชนประเทศไทย" }, org: { en: "Tennis", th: "เทนนิส" } },
      { year: "Junior", yearTh: "เยาวชน", title: { en: "Thailand National Junior Tennis Team", th: "นักเทนนิสเยาวชนทีมชาติไทย" }, org: { en: "Lawn Tennis Association of Thailand", th: "สมาคมกีฬาลอนเทนนิสแห่งประเทศไทย" }, url: "https://share.google/QXnc06FEPEyi9Gvie" }
    ]},
    { id: "certs", icon: "award", title: { en: "Certificates", th: "ใบประกาศนียบัตร" }, items: [
      { year: "2026", title: { en: "CS50's Introduction to Programming with Python", th: "CS50's Introduction to Programming with Python" }, org: { en: "CS50, Harvard · 9 problem sets + final project", th: "CS50, Harvard · โจทย์ 9 ชุด และโปรเจกต์จบ" }, url: "https://github.com/Pangya12345/CS50-Python" },
      { year: "2026", title: { en: "AICE Warp 2026", th: "AICE Warp 2026" }, org: { en: "CMKL University camp · Brainogic", th: "ค่ายของ CMKL University · Brainogic" } },
      { year: "2026", title: { en: "AI Unicorn Launchpad", th: "AI Unicorn Launchpad" }, org: { en: "Startup camp · Winsight", th: "ค่ายสตาร์ทอัป · Winsight" } },
      { year: "2026", title: { en: "AI Animation Challenge", th: "AI Animation Challenge" }, org: { en: "Short film · The Last Thing I Give You", th: "หนังสั้น · The Last Thing I Give You" } },
      { year: "2026", title: { en: "Necronomi Game Jam 2026", th: "Necronomi Game Jam 2026" }, org: { en: "Game jam · Where the Chart Ends", th: "เกมแจม · Where the Chart Ends" }, url: "https://github.com/Pangya12345/Where-the-Chart-Ends" }
    ]},
    { id: "talks", icon: "mic", title: { en: "Talks, Pitches & Presentations", th: "การบรรยาย การพิตช์ และการนำเสนอ" }, items: [
      { year: "2026", title: { en: "Chibi Clash: First Pitch & Impromptu Pitch", th: "Chibi Clash: การพิตช์ครั้งแรกและการพิตช์แบบฉับพลัน" }, org: { en: "COM-104 Fundraising & Pitching, CMKL", th: "วิชา COM-104 Fundraising & Pitching, CMKL" } },
      { year: "2026", title: { en: "Chibi Clash: Network Engineering", th: "Chibi Clash: วิศวกรรมเครือข่าย" }, org: { en: "URD studio presentation, CMKL", th: "การนำเสนอโปรเจกต์สตูดิโอ URD, CMKL" } },
      { year: "2026", title: { en: "Eigenface & Facial Recognition", th: "Eigenface และการจดจำใบหน้า" }, org: { en: "MAT-208 Vector Spaces, CMKL", th: "วิชา MAT-208 Vector Spaces, CMKL" } },
      { year: "2026", title: { en: "The Value of Universal Design", th: "คุณค่าของการออกแบบเพื่อทุกคน" }, org: { en: "HCD-501 Accessibility & Universal Design, CMKL", th: "วิชา HCD-501 Accessibility & Universal Design, CMKL" } },
      { year: "2026", title: { en: "Brainogic", th: "Brainogic" }, org: { en: "AICE Warp 2026 demo pitch", th: "การพิตช์ในค่าย AICE Warp 2026" } },
      { year: "2026", title: { en: "Winsight: We Use Insight to Make You Win", th: "Winsight: We Use Insight to Make You Win" }, org: { en: "AI Unicorn Launchpad pitch", th: "การพิตช์ในค่าย AI Unicorn Launchpad" } },
      { year: "2026", title: { en: "Where the Chart Ends", th: "Where the Chart Ends" }, org: { en: "Necronomi Game Jam 2026 showcase", th: "การนำเสนอผลงานใน Necronomi Game Jam 2026" } }
    ]},
    { id: "films", icon: "clapperboard", title: { en: "Films & Media Made", th: "ภาพยนตร์และสื่อที่สร้าง" }, items: [
      { year: "2026", title: { en: "The Last Thing I Give You (anime, rubber-hose & vintage cuts)", th: "The Last Thing I Give You (เวอร์ชันอนิเมะ รับเบอร์โฮส และวินเทจ)" }, org: { en: "AI Animation Challenge · team of 3", th: "AI Animation Challenge · ทีม 3 คน" } },
      { year: "2026", title: { en: "CityWeather: video demo", th: "CityWeather: วิดีโอสาธิต" }, org: { en: "CS50P final project", th: "โปรเจกต์จบ CS50P" }, url: "https://youtu.be/Dl2Vm-LoVLI" },
      { year: "2026", title: { en: "Chibi Clash gameplay reel", th: "คลิปรวมการเล่นเกม Chibi Clash" }, org: { en: "18 stages and ultimates captured", th: "บันทึกด่านและท่าไม้ตาย 18 คลิป" } }
    ]}
  ],

  /* ---------- Education ---------- */
  education: [
    { when: "2026 —", school: { en: "CMKL University, Bangkok", th: "CMKL University กรุงเทพฯ" },
      degree: { en: "Interdisciplinary AI & Computer Engineering (AICE), competency-based", th: "ปัญญาประดิษฐ์และวิศวกรรมคอมพิวเตอร์แบบสหวิทยาการ (AICE) หลักสูตรอิงสมรรถนะ" },
      terms: [
        { label: { en: "Year 1 · Semester 1", th: "ปี 1 · ภาคการศึกษาที่ 1" },
          courses: ["AIC-101 Introduction to AI", "AIC-201 Supervised & Unsupervised Learning", "AIC-SEC101 Data & Information Fundamentals", "MAT-100 Differential Calculus", "MAT-103 Integral Calculus", "MAT-104 Introduction to Optimization", "MAT-208 Vector Spaces", "MAT-209 Matrices", "MAT-210 Linear Systems", "COM-100 Writing Foundation", "COM-104 Fundraising & Pitching", "ENI-100 New Venture Design", "HCD-501 Accessibility & Universal Design"] }
      ] },
    { when: "2026", school: { en: "Online learning", th: "การเรียนออนไลน์" },
      degree: { en: "CS50P (Harvard) · 100 Days of Code: Python (Udemy)", th: "CS50P (Harvard) · 100 Days of Code: Python (Udemy)" }, terms: [] }
  ],

  /* ---------- CV timeline ---------- */
  timeline: [
    { when: "2026 —", icon: "graduation-cap", title: { en: "CMKL University", th: "CMKL University" },
      text: { en: "Interdisciplinary AI & Computer Engineering (AICE), competency-based curriculum.", th: "หลักสูตรปัญญาประดิษฐ์และวิศวกรรมคอมพิวเตอร์แบบสหวิทยาการ (AICE) แบบอิงสมรรถนะ" } },
    { when: "2026", icon: "brain", title: { en: "Independent research in computational neuroscience", th: "งานวิจัยอิสระด้านประสาทวิทยาศาสตร์เชิงคำนวณ" },
      text: { en: "Living Brain 3D simulation; neuroeconomics of temporal discounting.", th: "การจำลองสมองสามมิติ Living Brain และงานประสาทเศรษฐศาสตร์เรื่องการลดค่าตามเวลา" } },
    { when: "2026", icon: "award", title: { en: "Camps, workshops & certificates", th: "ค่าย เวิร์กช็อป และใบประกาศนียบัตร" },
      text: { en: "AICE Warp 2026 · AI Unicorn Launchpad · AI Animation Challenge · Necronomi Game Jam 2026 · Harvard CS50P.", th: "AICE Warp 2026 · AI Unicorn Launchpad · AI Animation Challenge · Necronomi Game Jam 2026 · Harvard CS50P" } },
    { when: "Junior years", whenTh: "ช่วงเยาวชน", icon: "trophy", title: { en: "Thailand National Junior Tennis Team", th: "นักเทนนิสเยาวชนทีมชาติไทย" },
      text: { en: "Boys' Doubles U14 Champion (Royal Trophy), 60th Thailand Junior Tennis Championships.", th: "แชมป์ชายคู่ อายุไม่เกิน 14 ปี (ถ้วยพระราชทาน) การแข่งขันเทนนิสเยาวชนชิงแชมป์ประเทศไทย ครั้งที่ 60" } }
  ]
};

/* =====================================================================
   UI STRINGS (EN / TH)
   ===================================================================== */
/* ---------- Real documents (files/ + js/docs.js). The actual work is shown first, GitHub underneath. ---------- */
const DOC_META = {
  "nb-sec101": ["Notebook: data integration","โน้ตบุ๊ก: การรวมข้อมูล","notebook"],
  "nb-kmeans": ["Notebook: K-means segmentation","โน้ตบุ๊ก: การแบ่งกลุ่มด้วย K-means","notebook"],
  "nb-svd": ["Notebook: SVD image compression","โน้ตบุ๊ก: บีบอัดภาพด้วย SVD","notebook"],
  "code-brain-sim": ["Source code: Living Brain","ซอร์สโค้ด: Living Brain","code"],
  "code-neuroecon": ["Source code: scrapers","ซอร์สโค้ด: ตัวเก็บข้อมูล","code"],
  "code-cs50p": ["Source code: all problem sets","ซอร์สโค้ด: โจทย์ทุกชุด","code"],
  "code-udemy100": ["Source code: daily exercises","ซอร์สโค้ด: แบบฝึกรายวัน","code"],
  "code-c": ["Source code: C practice","ซอร์สโค้ด: ฝึกภาษา C","code"],
  "code-door-house": ["Source code: Door House","ซอร์สโค้ด: Door House","code"],
  "code-furious-fuel": ["Source code: game scripts","ซอร์สโค้ด: สคริปต์เกม","code"],
  "code-haggle": ["Source code: Haggle Market","ซอร์สโค้ด: Haggle Market","code"],
  "code-phaser": ["Source code: Phaser game","ซอร์สโค้ด: เกม Phaser","code"],
  "code-chart-ends": ["Source code: Where the Chart Ends","ซอร์สโค้ด: Where the Chart Ends","code"],
  "code-chibi": ["Source code: core game systems","ซอร์สโค้ด: ระบบหลักของเกม","code"],
  "chibi-movesets": ["Character movesets: all 5 fighters","ท่าต่อสู้ของตัวละครทั้ง 5","design"],
  "chibi-stages": ["Stage design: all 5 stages","ออกแบบด่านทั้ง 5","design"],
  "chibi-netcode": ["Netcode architecture & online play","สถาปัตยกรรมเน็ตโค้ดและการเล่นออนไลน์","design"],
  "chibi-character-sheets": ["Character sheets: costumes & movesets","ชีตตัวละคร: ชุดและท่า","design"],
  "chibi-stage-art": ["Stage art & map previews","อาร์ตฉากและภาพแผนที่","design"],
  "chibi-qa-evidence": ["QA evidence: test screenshots","หลักฐาน QA: ภาพการทดสอบ","design"],
  "chibi-qa-audits": ["QA audits: faces & smoothness","ตรวจคุณภาพ: ใบหน้าและความลื่นไหล","design"],
  "chibi-art-reviews": ["Art direction reviews","รีวิวทิศทางงานอาร์ต","design"],
  "chibi-web-docs": ["Web build, onboarding & localization","เว็บบิลด์ การเริ่มใช้งาน และการแปลภาษา","design"],
  "code-chibi-full-1": ["Source code: remaining game code (1/9)","ซอร์สโค้ด: โค้ดเกมส่วนที่เหลือ (1/9)","code"],
  "code-chibi-full-2": ["Source code: remaining game code (2/9)","ซอร์สโค้ด: โค้ดเกมส่วนที่เหลือ (2/9)","code"],
  "code-chibi-full-3": ["Source code: remaining game code (3/9)","ซอร์สโค้ด: โค้ดเกมส่วนที่เหลือ (3/9)","code"],
  "code-chibi-full-4": ["Source code: remaining game code (4/9)","ซอร์สโค้ด: โค้ดเกมส่วนที่เหลือ (4/9)","code"],
  "code-chibi-full-5": ["Source code: remaining game code (5/9)","ซอร์สโค้ด: โค้ดเกมส่วนที่เหลือ (5/9)","code"],
  "code-chibi-full-6": ["Source code: remaining game code (6/9)","ซอร์สโค้ด: โค้ดเกมส่วนที่เหลือ (6/9)","code"],
  "code-chibi-full-7": ["Source code: remaining game code (7/9)","ซอร์สโค้ด: โค้ดเกมส่วนที่เหลือ (7/9)","code"],
  "code-chibi-full-8": ["Source code: remaining game code (8/9)","ซอร์สโค้ด: โค้ดเกมส่วนที่เหลือ (8/9)","code"],
  "code-chibi-full-9": ["Source code: remaining game code (9/9)","ซอร์สโค้ด: โค้ดเกมส่วนที่เหลือ (9/9)","code"],
  "code-chibi-tools": ["Source code: art, audio & build tools","ซอร์สโค้ด: เครื่องมืออาร์ต เสียง และบิลด์","code"],
  "code-weapon-brawl": ["Source code: Weapon Brawl prototype","ซอร์สโค้ด: ต้นแบบ Weapon Brawl","code"],
  "code-furious-extra": ["Source code: editor tools, tracker & languages","ซอร์สโค้ด: เครื่องมือเอดิเตอร์ ระบบติดตามมือ และภาษา","code"],
  "chibi-map-sheet": ["Map design sheet: 5 stages","ชีตออกแบบฉาก: 5 ด่าน","design"],
  "chibi-gdd-knockback": ["Game design: damage & knockback","ออกแบบเกม: ดาเมจและการกระเด็น","design"],
  "chibi-adr-1": ["Architecture decision: stocks","การตัดสินใจเชิงสถาปัตยกรรม: สต็อก","design"],
  "chibi-adr-2": ["Architecture decision: stages","การตัดสินใจเชิงสถาปัตยกรรม: ฉาก","design"],
  "chibi-net-summary": ["Network engineering summary","สรุปวิศวกรรมเครือข่าย","design"],
  "chibi-skill-flow": ["Skill flow diagrams","แผนภาพลำดับสกิล","design"],
  "chibi-sfx-spec": ["Audio: sound-effects spec","เสียง: สเปกเอฟเฟกต์เสียง","design"],
  "chibi-sfx-events": ["Audio: sound-effect events","เสียง: อีเวนต์เอฟเฟกต์เสียง","design"],
  "chibi-localization": ["Localization","การแปลหลายภาษา","design"],
  "chibi-perf-audit": ["Performance: smoothness audit","ประสิทธิภาพ: ตรวจความลื่นไหล","design"],
  "chibi-web-loading": ["Web loading performance","ประสิทธิภาพการโหลดบนเว็บ","design"],
  "eigenface-report": ["Eigenface report", "รายงาน Eigenface", "report"],
  "eigenface-slides": ["Eigenface presentation", "สไลด์ Eigenface", "slides"],
  "mat208-assessment": ["MAT-208 assessment", "งานประเมิน MAT-208", "assessment"],
  "mat208-hw1": ["Homework 1", "การบ้านชุดที่ 1", "homework"],
  "mat209-assessment1": ["Assessment 1", "งานประเมินที่ 1", "assessment"],
  "mat209-assessment1-ai": ["Assessment 1: me vs. AI", "งานที่ 1: เปรียบเทียบกับ AI", "assessment"],
  "mat209-assessment2": ["Assessment 2", "งานประเมินที่ 2", "assessment"],
  "mat209-assessment2-ai": ["Assessment 2: me vs. AI", "งานที่ 2: เปรียบเทียบกับ AI", "assessment"],
  "mat209-hw2": ["Homework 2", "การบ้านชุดที่ 2", "homework"],
  "mat209-hw3": ["Homework 3", "การบ้านชุดที่ 3", "homework"],
  "mat209-hw4": ["Homework 4", "การบ้านชุดที่ 4", "homework"],
  "zen-master": ["The Zen Master: least squares & ridge", "The Zen Master: กำลังสองน้อยสุดและ ridge", "report"],
  "mat210-assessment1": ["Assessment 1", "งานประเมินที่ 1", "assessment"],
  "sec101-decision-log": ["Decision log & reflection", "บันทึกการตัดสินใจและสะท้อนคิด", "report"],
  "aic101-essays": ["Essay: AGI & national security", "เรียงความ: AGI กับความมั่นคง", "essay"],
  "kmeans-report": ["Customer segmentation (K-means)", "การแบ่งกลุ่มลูกค้า (K-means)", "report"],
  "knn-income": ["KNN income model: metrics", "โมเดลรายได้ KNN: ตัวชี้วัด", "report"],
  "iris-tree": ["Iris decision tree", "ต้นไม้ตัดสินใจ Iris", "report"],
  "aic201-mindmap": ["Course mind map", "แผนผังความคิดรายวิชา", "design"],
  "com100-exercise1": ["Exercise: geographic computing", "แบบฝึก: Geographic computing", "exercise"],
  "com100-outline": ["Outline: AI and education", "โครงร่าง: AI กับการศึกษา", "exercise"],
  "com100-problem-statement": ["Problem statement paragraph", "ประโยคปัญหา", "exercise"],
  "com100-work-breakdown": ["URD work breakdown", "การแตกงานโปรเจกต์ URD", "sheet"],
  "chibi-executive-summary": ["Executive summary: Chibi Clash", "บทสรุปผู้บริหาร: Chibi Clash", "report"],
  "eni100-frustration-audit": ["Frustration & opportunity audit", "สำรวจปัญหาและโอกาส", "report"],
  "eni100-end-user-profile": ["End-user profile & bottom-up TAM", "โปรไฟล์ผู้ใช้และ TAM", "report"],
  "eni100-journey": ["Persona & customer journey", "เพอร์โซนาและเส้นทางลูกค้า", "report"],
  "eni100-tam": ["TAM calculation", "การคำนวณ TAM", "sheet"],
  "eni100-spec": ["High-level spec & quantified value", "สเปกและคุณค่าเชิงตัวเลข", "report"],
  "eni100-competition": ["Competitive landscape & DMU", "ภาพรวมคู่แข่งและ DMU", "report"],
  "eni100-coca": ["CoCA, key assumptions & testing", "CoCA สมมติฐานและการทดสอบ", "report"],
  "eni100-business-model": ["Business model & unit economics", "โมเดลธุรกิจและเศรษฐศาสตร์ต่อหน่วย", "report"],
  "hcd501-audit": ["Accessibility audit: YouTube Shorts", "ตรวจสอบการเข้าถึง: YouTube Shorts", "report"],
  "hcd501-interventions": ["Universal-design intervention plan", "แผนปรับปรุงเพื่อทุกคน", "report"],
  "hcd501-ud-pitch": ["Pitch: universal design value", "พิตช์: คุณค่าของการออกแบบเพื่อทุกคน", "slides"],
  "urd-final-report": ["Final report", "รายงานฉบับสมบูรณ์", "report"],
  "urd-proposal": ["Project proposal", "ข้อเสนอโครงการ", "report"],
  "urd-midterm": ["Mid-semester progress report", "รายงานความก้าวหน้า", "report"],
  "urd-game-slides": ["Chibi Clash: the game", "Chibi Clash: ตัวเกม", "slides"],
  "urd-pitch": ["Pitch presentation", "สไลด์พิตช์", "slides"],
  "urd-poster": ["Poster", "โปสเตอร์", "poster"],
  "urd-game-doc": ["Game overview", "ภาพรวมเกม", "report"],
  "urd-technical": ["Technical document", "เอกสารทางเทคนิค", "report"],
  "urd-network-slides": ["Network engineering slides", "สไลด์วิศวกรรมเครือข่าย", "slides"],
  "urd-network-info": ["Network engineering notes", "บันทึกวิศวกรรมเครือข่าย", "report"],
  "urd-network-doc": ["Network engineering document", "เอกสารวิศวกรรมเครือข่าย", "report"],
  "urd-map-design": ["Map design sheet", "แผ่นออกแบบฉาก", "design"],
  "urd-character-profiles": ["Character profiles", "โปรไฟล์ตัวละคร", "design"],
  "urd-character-movesets": ["Character movesets", "ท่าต่อสู้ของตัวละคร", "design"],
  "urd-backup-slides": ["Backup slides", "สไลด์สำรอง", "slides"],
  "cert-cs50p": ["CS50's Introduction to Programming with Python", "CS50's Introduction to Programming with Python", "certificate"],
  "cert-aice-warp": ["AICE Warp 2026", "AICE Warp 2026", "certificate"],
  "cert-unicorn": ["AI Unicorn Launchpad Camp", "ค่าย AI Unicorn Launchpad", "certificate"],
  "cert-animation": ["AI Animation Challenge", "AI Animation Challenge", "certificate"],
  "cert-gamejam": ["Necronomi Game Jam 2026", "Necronomi Game Jam 2026", "certificate"],
  "brainogic-slides": ["Brainogic presentation", "สไลด์ Brainogic", "slides"],
  "winsight-slides": ["Winsight presentation", "สไลด์ Winsight", "slides"],
  "animation-slides": ["Animation presentation", "สไลด์แอนิเมชัน", "slides"],
  "chart-ends-slides": ["Where the Chart Ends presentation", "สไลด์ Where the Chart Ends", "slides"]
};

const DOC_LINKS_EXTRA = {"projects":{"brain-sim":["code-brain-sim"],"neuroecon":["code-neuroecon"],"kmeans":["nb-kmeans"],"svd":["nb-svd"],"sec101":["nb-sec101"],"chibi-clash":["chibi-map-sheet","chibi-movesets","chibi-stages","chibi-character-sheets","chibi-stage-art","chibi-netcode","chibi-qa-evidence","chibi-qa-audits","chibi-art-reviews","chibi-web-docs","chibi-gdd-knockback","chibi-adr-1","chibi-adr-2","chibi-net-summary","chibi-skill-flow","chibi-sfx-spec","chibi-sfx-events","chibi-localization","chibi-perf-audit","chibi-web-loading","code-chibi","code-chibi-full-1","code-chibi-full-2","code-chibi-full-3","code-chibi-full-4","code-chibi-full-5","code-chibi-full-6","code-chibi-full-7","code-chibi-full-8","code-chibi-full-9","code-chibi-tools","code-weapon-brawl"],"cs50p":["code-cs50p"],"udemy100":["code-udemy100"],"coding-practice":["code-c"],"door-house":["code-door-house"],"furious-fuel":["code-furious-fuel","code-furious-extra"],"haggle":["code-haggle"],"phaser-falling":["code-phaser"],"chart-ends":["code-chart-ends"]},"research":{"brain-sim":["code-brain-sim"],"neuroecon":["code-neuroecon"]},"competencies":{"sec101":["nb-sec101"],"aic201":["nb-kmeans"],"mat209":["nb-svd"],"urd":["chibi-map-sheet","chibi-movesets","chibi-stages","chibi-character-sheets","chibi-stage-art","chibi-netcode","chibi-qa-evidence","chibi-qa-audits","chibi-art-reviews","chibi-web-docs","chibi-gdd-knockback","chibi-adr-1","chibi-adr-2","chibi-net-summary","chibi-skill-flow","chibi-sfx-spec","chibi-sfx-events","chibi-localization","chibi-perf-audit","chibi-web-loading","code-chibi","code-chibi-full-1","code-chibi-full-2","code-chibi-full-3","code-chibi-full-4","code-chibi-full-5","code-chibi-full-6","code-chibi-full-7","code-chibi-full-8","code-chibi-full-9","code-chibi-tools","code-weapon-brawl"],"gamejam":["code-chart-ends"]}};
const DOC_LINKS = {
  research: { "eigenface": ["eigenface-report", "eigenface-slides"] },
  projects: {
    "eigenface": ["eigenface-report", "eigenface-slides"],
    "kmeans": ["kmeans-report"],
    "classic-ml": ["knn-income", "iris-tree"],
    "ridge": ["zen-master"],
    "sec101": ["sec101-decision-log"],
    "chibi-clash": ["urd-final-report", "urd-pitch", "urd-game-slides", "urd-poster", "urd-character-profiles", "urd-map-design", "urd-network-slides", "chibi-executive-summary"],
    "chart-ends": ["chart-ends-slides", "cert-gamejam"],
    "winsight": ["winsight-slides", "cert-unicorn"],
    "brainogic": ["brainogic-slides", "cert-aice-warp"],
    "animation": ["animation-slides", "cert-animation"],
    "a11y": ["hcd501-audit", "hcd501-interventions", "hcd501-ud-pitch"],
    "cs50p": ["cert-cs50p"]
  },
  competencies: {
    "mat208": ["eigenface-report", "eigenface-slides", "mat208-assessment", "mat208-hw1"],
    "mat209": ["mat209-assessment1", "mat209-assessment1-ai", "mat209-assessment2", "mat209-assessment2-ai", "mat209-hw2", "mat209-hw3", "mat209-hw4"],
    "mat210": ["zen-master", "mat210-assessment1"],
    "aic201": ["kmeans-report", "knn-income", "iris-tree", "aic201-mindmap"],
    "sec101": ["sec101-decision-log"],
    "aic101": ["aic101-essays"],
    "com100": ["com100-exercise1", "com100-outline", "com100-problem-statement", "com100-work-breakdown"],
    "com104": ["chibi-executive-summary", "urd-pitch"],
    "eni100": ["eni100-frustration-audit", "eni100-end-user-profile", "eni100-journey", "eni100-competition", "eni100-tam", "eni100-spec", "eni100-coca", "eni100-business-model"],
    "hcd501": ["hcd501-audit", "hcd501-interventions", "hcd501-ud-pitch"],
    "urd": ["urd-final-report", "urd-proposal", "urd-midterm", "urd-pitch", "urd-game-slides", "urd-poster", "urd-game-doc", "urd-technical", "urd-network-slides", "urd-network-info", "urd-network-doc", "urd-map-design", "urd-character-profiles", "urd-character-movesets", "urd-backup-slides"],
    "gamejam": ["chart-ends-slides", "cert-gamejam"],
    "warp": ["brainogic-slides", "cert-aice-warp"],
    "unicorn": ["winsight-slides", "cert-unicorn"],
    "animation": ["animation-slides", "cert-animation"]
  },
  // Recognition items, matched by their English title
  recognition: {
    "CS50's Introduction to Programming with Python": "cert-cs50p",
    "AICE Warp 2026": "cert-aice-warp",
    "AI Unicorn Launchpad": "cert-unicorn",
    "AI Animation Challenge": "cert-animation",
    "Necronomi Game Jam 2026": "cert-gamejam",
    "Chibi Clash: First Pitch & Impromptu Pitch": "urd-pitch",
    "Chibi Clash: Network Engineering": "urd-network-slides",
    "Eigenface & Facial Recognition": "eigenface-slides",
    "The Value of Universal Design": "hcd501-ud-pitch",
    "Brainogic": "brainogic-slides",
    "Winsight: We Use Insight to Make You Win": "winsight-slides",
    "Where the Chart Ends": "chart-ends-slides"
  }
};

const I18N = {
  en: {
    "name": "Pangya Pholphirul", "altName": "ปังยะ ผลพิรุฬห์",
    "nav.about": "About", "nav.research": "Research", "nav.projects": "Projects", "nav.competencies": "CMKL Competencies", "nav.athletics": "Athletics & Life", "nav.cv": "CV", "nav.recognition": "Recognition",
    "now.title": "Now", "rec.title": "Recognition, Talks & Films", "rec.subtitle": "Honours, certificates, pitches, presentations and films: the full record, on and off the court.", "cv.experience": "Journey", "cv.education": "Education",
    "hero.kicker": "Personal Digital Home", "hero.role": "Engineer & Researcher in Computational Neuroscience", "hero.badge": "Former Thailand National Junior Tennis Player", "hero.explore": "See my work", "hero.about": "About", "quote.by": "Lawn Tennis Association of Thailand, feature article", "quote.read": "Read the article", "affiliation": "· Interdisciplinary AI & Computer Engineering (Competency-based)",
    "cvButton": "CV / Resume", "focus.title": "Areas of Focus",
    "research.title": "Research & Explorations",
    "research.subtitle": "Computational neuroscience, neural computing and brain-inspired AI: the questions I keep coming back to, and the models I build to explore them.",
    "abstract": "Abstract", "code": "Code", "bibtex": "BibTeX", "details": "Details", "copy": "Copy", "copied": "Copied",
    "status.progress": "In Progress", "status.preprint": "Preprint", "status.published": "Published", "status.report": "Technical Report", "status.planned": "Planned",
    "projects.title": "Everything I've Built",
    "projects.subtitle": "Projects & GitHub archive: simulations, machine learning, software, games and creative builds, all in one searchable place.",
    "projects.search": "Search projects, tools, topics…", "search.label": "Search",
    "cat.all": "All", "cat.research": "Research", "cat.aice": "CMKL AICE Coursework", "cat.urd": "URD CMKL", "cat.camp": "CMKL Camps & Workshops", "cat.code": "Code & AI", "cat.neuro": "NeuralAI & Computational Neuroscience", "cat.ai": "AI & Machine Learning", "cat.software": "Software & Tools", "cat.creative": "CMKL & Creative Builds", "cat.games": "Games & Interactive", "cat.venture": "Ventures & Pitches", "cat.design": "Design & Film",
    "count": "Showing {n} of {t}", "loadMore": "Load more", "showAll": "Show all", "empty": "Nothing matches that search yet.",
    "viewGithub": "View on GitHub", "liveDemo": "Live demo", "noRepo": "Not on GitHub", "pendingRepo": "Repo link coming soon", "highlights": "Highlights", "stack": "Tools & topics",
    "comp.title": "CMKL Competencies & Evidence-Based Mastery",
    "comp.subtitle": "CMKL University teaches through competencies: each skill is earned by showing real work. Every card below names the project that proves it and links to the repository behind it.",
    "comp.search": "Search competencies, course codes, skills…",
    "ccat.y1s1": "CMKL AICE · Academic Year 1 · Semester 1", "ccat.urd": "URD CMKL · Studio Project", "ccat.camp": "CMKL Camps & Workshops", "ccat.math": "Mathematics & Modeling", "ccat.ai": "AI & Data", "ccat.comm": "Communication", "ccat.venture": "Entrepreneurship", "ccat.hcd": "Human-Centered Design", "ccat.studio": "Studio Projects", "ccat.camp": "Camps & Workshops",
    "comp.proof": "Proof of mastery", "ghRepo": "GitHub Repo",
    "theWork": "The actual work", "ghCode": "View this code on GitHub", "media.gameplay": "Gameplay clips", "media.tap": "Tap a clip to play it.", "media.figures": "Results & figures", "media.videos": "Videos", "docsN": "{n} documents", "docs1": "1 document", "viewAllDocs": "View all {n} documents", "viewAll": "View all", "openPdf": "Open PDF", "pages": "{n} pages", "page1": "1 page", "noDocs": "Documents coming soon",
    "type.report": "Report", "type.slides": "Slides", "type.assessment": "Assessment", "type.homework": "Homework", "type.essay": "Essay", "type.exercise": "Exercise", "type.sheet": "Sheet", "type.design": "Design", "type.poster": "Poster", "type.certificate": "Certificate", "type.code": "Code", "type.notebook": "Notebook", "dgroup.work": "Reports, slides & assessments", "dgroup.design": "Design & engineering docs", "dgroup.code": "Code & notebooks",
    "ath.title": "Beyond the Lab: Athletics, Media & Life", "ath.subtitle": "Before neurons and code, there was the tennis court.",
    "ath.badge": "Former Thailand National Junior Tennis Player", "ath.storyTitle": "A competitor's heart",
    "ath.media": "Media & Press Features", "ath.hobbies": "Things I Love Doing", "ath.gallery": "Photo Gallery",
    "gcat.all": "All", "gcat.tennis": "Tennis", "gcat.cmkl": "CMKL & Campus", "gcat.travel": "Travel & Culture", "gcat.life": "Life",
    "open": "Open", "watch": "Watch", "read": "Read",
    "cv.title": "CV / Resume", "cv.subtitle": "The short version. The full CV is a click away.", "cv.download": "Download CV (PDF)",
    "updated": "Last updated: December 2026"
  },
  th: {
    "name": "ปังยะ ผลพิรุฬห์", "altName": "Pangya Pholphirul",
    "nav.about": "เกี่ยวกับผม", "nav.research": "งานวิจัย", "nav.projects": "ผลงาน", "nav.competencies": "สมรรถนะ CMKL", "nav.athletics": "กีฬาและชีวิต", "nav.cv": "ประวัติย่อ", "nav.recognition": "เกียรติประวัติ",
    "now.title": "ตอนนี้", "rec.title": "เกียรติประวัติ การบรรยาย และภาพยนตร์", "rec.subtitle": "รางวัล ใบประกาศนียบัตร การพิตช์ การนำเสนอ และภาพยนตร์ บันทึกครบทุกด้าน ทั้งในและนอกคอร์ต", "cv.experience": "เส้นทาง", "cv.education": "การศึกษา",
    "hero.kicker": "บ้านดิจิทัลส่วนตัว", "hero.role": "วิศวกรและนักวิจัยด้านประสาทวิทยาศาสตร์เชิงคำนวณ", "hero.badge": "อดีตนักเทนนิสเยาวชนทีมชาติไทย", "hero.explore": "ดูผลงานของผม", "hero.about": "เกี่ยวกับผม", "quote.by": "สมาคมกีฬาลอนเทนนิสแห่งประเทศไทย, บทความพิเศษ", "quote.read": "อ่านบทความ", "affiliation": "· ปัญญาประดิษฐ์และวิศวกรรมคอมพิวเตอร์แบบสหวิทยาการ (หลักสูตรอิงสมรรถนะ)",
    "cvButton": "ประวัติย่อ / CV", "focus.title": "สาขาที่สนใจ",
    "research.title": "งานวิจัยและการสำรวจ",
    "research.subtitle": "ประสาทวิทยาศาสตร์เชิงคำนวณ การคำนวณเชิงประสาท และ AI ที่ได้แรงบันดาลใจจากสมอง: คำถามที่ผมวนกลับมาคิดอยู่เสมอ และแบบจำลองที่ผมสร้างขึ้นเพื่อหาคำตอบ",
    "abstract": "บทคัดย่อ", "code": "โค้ด", "bibtex": "BibTeX", "details": "รายละเอียด", "copy": "คัดลอก", "copied": "คัดลอกแล้ว",
    "status.progress": "กำลังดำเนินการ", "status.preprint": "ฉบับก่อนตีพิมพ์", "status.published": "ตีพิมพ์แล้ว", "status.report": "รายงานทางเทคนิค", "status.planned": "แผนในอนาคต",
    "projects.title": "ทุกสิ่งที่ผมสร้าง",
    "projects.subtitle": "คลังผลงานและ GitHub: การจำลอง แมชชีนเลิร์นนิง ซอฟต์แวร์ เกม และงานสร้างสรรค์ ค้นหาได้ในที่เดียว",
    "projects.search": "ค้นหาผลงาน เครื่องมือ หรือหัวข้อ…", "search.label": "ค้นหา",
    "cat.all": "ทั้งหมด", "cat.research": "งานวิจัย", "cat.aice": "รายวิชา CMKL AICE", "cat.urd": "URD CMKL", "cat.camp": "ค่ายและเวิร์กช็อปของ CMKL", "cat.code": "โค้ดและ AI", "cat.neuro": "NeuralAI และประสาทวิทยาศาสตร์เชิงคำนวณ", "cat.ai": "AI และแมชชีนเลิร์นนิง", "cat.software": "ซอฟต์แวร์และเครื่องมือ", "cat.creative": "CMKL และงานสร้างสรรค์", "cat.games": "เกมและสื่อโต้ตอบ", "cat.venture": "ธุรกิจและการพิตช์", "cat.design": "การออกแบบและภาพยนตร์",
    "count": "แสดง {n} จาก {t} รายการ", "loadMore": "ดูเพิ่มเติม", "showAll": "แสดงทั้งหมด", "empty": "ยังไม่พบรายการที่ตรงกับคำค้นหา",
    "viewGithub": "ดูบน GitHub", "liveDemo": "ทดลองใช้งาน", "noRepo": "ไม่มีบน GitHub", "pendingRepo": "ลิงก์ repo เร็ว ๆ นี้", "highlights": "จุดเด่น", "stack": "เครื่องมือและหัวข้อ",
    "comp.title": "สมรรถนะ CMKL และหลักฐานความเชี่ยวชาญ",
    "comp.subtitle": "CMKL University สอนแบบอิงสมรรถนะ ทุกทักษะต้องได้มาด้วยการแสดงผลงานจริง การ์ดแต่ละใบด้านล่างจึงระบุโปรเจกต์ที่เป็นหลักฐาน พร้อมลิงก์ไปยัง repository ที่อยู่เบื้องหลัง",
    "comp.search": "ค้นหาสมรรถนะ รหัสวิชา หรือทักษะ…",
    "ccat.y1s1": "CMKL AICE · ปี 1 · ภาคการศึกษาที่ 1", "ccat.urd": "URD CMKL · โปรเจกต์สตูดิโอ", "ccat.camp": "ค่ายและเวิร์กช็อปของ CMKL", "ccat.math": "คณิตศาสตร์และการสร้างแบบจำลอง", "ccat.ai": "AI และข้อมูล", "ccat.comm": "การสื่อสาร", "ccat.venture": "การเป็นผู้ประกอบการ", "ccat.hcd": "การออกแบบที่ยึดมนุษย์เป็นศูนย์กลาง", "ccat.studio": "โปรเจกต์สตูดิโอ", "ccat.camp": "ค่ายและเวิร์กช็อป",
    "comp.proof": "หลักฐานความเชี่ยวชาญ", "ghRepo": "GitHub Repo",
    "theWork": "ผลงานจริง", "ghCode": "ดูโค้ดนี้บน GitHub", "media.gameplay": "คลิปการเล่นเกม", "media.tap": "แตะที่คลิปเพื่อเล่น", "media.figures": "ผลลัพธ์และภาพประกอบ", "media.videos": "วิดีโอ", "docsN": "เอกสาร {n} ชิ้น", "docs1": "เอกสาร 1 ชิ้น", "viewAllDocs": "ดูเอกสารทั้งหมด {n} ชิ้น", "viewAll": "ดูทั้งหมด", "openPdf": "เปิด PDF", "pages": "{n} หน้า", "page1": "1 หน้า", "noDocs": "เอกสารจะเพิ่มเร็ว ๆ นี้",
    "type.report": "รายงาน", "type.slides": "สไลด์", "type.assessment": "งานประเมิน", "type.homework": "การบ้าน", "type.essay": "เรียงความ", "type.exercise": "แบบฝึก", "type.sheet": "ตาราง", "type.design": "งานออกแบบ", "type.poster": "โปสเตอร์", "type.certificate": "ใบประกาศ", "type.code": "โค้ด", "type.notebook": "โน้ตบุ๊ก", "dgroup.work": "รายงาน สไลด์ และงานประเมิน", "dgroup.design": "เอกสารออกแบบและวิศวกรรม", "dgroup.code": "โค้ดและโน้ตบุ๊ก",
    "ath.title": "นอกห้องแล็บ: กีฬา สื่อ และชีวิต", "ath.subtitle": "ก่อนจะมีนิวรอนและโค้ด ผมเติบโตมาบนคอร์ตเทนนิส",
    "ath.badge": "อดีตนักเทนนิสเยาวชนทีมชาติไทย", "ath.storyTitle": "หัวใจนักสู้",
    "ath.media": "สื่อและบทความที่กล่าวถึง", "ath.hobbies": "สิ่งที่ผมรักที่จะทำ", "ath.gallery": "แกลเลอรีภาพ",
    "gcat.all": "ทั้งหมด", "gcat.tennis": "เทนนิส", "gcat.cmkl": "CMKL และมหาวิทยาลัย", "gcat.travel": "ท่องเที่ยวและวัฒนธรรม", "gcat.life": "ชีวิตประจำวัน",
    "open": "เปิด", "watch": "รับชม", "read": "อ่าน",
    "cv.title": "ประวัติย่อ / CV", "cv.subtitle": "ฉบับย่อ และดาวน์โหลดฉบับเต็มได้ในคลิกเดียว", "cv.download": "ดาวน์โหลด CV (PDF)",
    "updated": "อัปเดตล่าสุด: ธันวาคม 2026"
  }
};

/* =====================================================================
   APP
   ===================================================================== */
const PAGE_SIZE = { projects: 6, competencies: 6 };
const state = {
  lang: (() => {
    const q = new URLSearchParams(location.search).get("lang");      // shareable: ?lang=th
    if (q === "th" || q === "en") return q;
    try { return localStorage.getItem("lang") === "th" ? "th" : "en"; } catch { return "en"; }
  })(),
  projects: { q: "", cat: "all", shown: PAGE_SIZE.projects },
  comps:    { q: "", cat: "all", shown: PAGE_SIZE.competencies },
  gallery:  { cat: "all", list: [], index: 0 }
};

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const t = k => (I18N[state.lang] && I18N[state.lang][k]) ?? I18N.en[k] ?? k;
const L = o => (o && typeof o === "object" && !Array.isArray(o)) ? (o[state.lang] ?? o.en) : o;
/* These GitHub repos are PRIVATE (visitors would get a 404), so their links are hidden.
   After you make one public on GitHub, delete its name from this list and the link appears everywhere. */
const PRIVATE_REPOS = [
  "AIC-SEC101-Data-and-Information-Fundamentals", "AICE-AIC201-Supervised-Learning-and-Unsupervised-Learning",
  "AICE-MAT208-Vector-Spaces", "AICE-MAT209-Matrices", "AICE-MAT210-Linear-Systems",
  "CS50-Python", "Coding-Practice", "Doll-House", "Haggle-Market", "Phazer-4-falling-objects-game", "Udemy-100-Days-of-Code"
];
const isPlaceholder = url => !url || url.startsWith("#") || PRIVATE_REPOS.some(n => url.replace(/\/+$/, "").endsWith("/" + n));
/* Only allow https:, mailto: and same-site links. Anything else (javascript:, data:, http:) becomes "#". */
const safeUrl = u => {
  const s = String(u ?? "").trim();
  if (!s) return "#";
  if (s.startsWith("#")) return s;
  if (/^mailto:[^\s"'<>]+$/i.test(s)) return s;
  if (/^https:\/\/[^\s"'<>]+$/i.test(s)) return s;
  if (/^(?![a-z][a-z0-9+.-]*:)(?!\/\/)[\w\-./%?=&]+$/i.test(s)) return s; // relative path, e.g. images/x.jpg, cv.pdf
  return "#";
};
const U = u => esc(safeUrl(u));
/* Bio paragraphs may use <strong>, <em> and <br> only; everything else is escaped. */
const richText = s => esc(s).replace(/&lt;(\/?)(strong|em)&gt;/g, "<$1$2>").replace(/&lt;br\s*\/?&gt;/g, "<br>");
const iconName = n => String(n).replace(/[^a-z0-9-]/g, "");
const icons = () => { if (window.lucide) lucide.createIcons(); };

/* ---------- brand icons (inline: Lucide no longer ships brand logos) ---------- */
const BRAND = {
  email: '<svg viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  github: '<svg viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.27 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="currentColor"><path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm0-24L0 9.5l4.84 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.16 4.44L24 9.5 12 0Z"/></svg>'
};

/* ---------- sci-fi cover theme (shared by every generated cover) ---------- */
const NEON = { "#0F4C81": "#38BDF8", "#94B8D9": "#A78BFA", "#5B8DB8": "#818CF8", "#F59E0B": "#F472B6", "#10B981": "#34D399",
  "#fff": "#0B1E3A", "#64748B": "#3B5A85", "#94A3B8": "#5B7BA6", "#1E293B": "#020617", "#94B8D9\"": "#A78BFA\"" };
const neon = s => s.replace(/#(?:0F4C81|94B8D9|5B8DB8|F59E0B|10B981|fff|64748B|94A3B8|1E293B)\b/g, m => NEON[m] || m);
let sceneN = 0;
function scene(W, H) {
  const id = "sf" + (++sceneN), hz = Math.round(H * 0.62);
  let stars = ""; for (let i = 0; i < 26; i++) { const x = (i * 97 + 13) % W, y = (i * 53 + 7) % hz, r = i % 5 ? 0.7 : 1.3;
    stars += `<circle cx="${x}" cy="${y}" r="${r}" fill="#E0F2FE" opacity="${(0.25 + (i % 4) * 0.15).toFixed(2)}"/>`; }
  let grid = ""; for (let i = -8; i <= 8; i++) grid += `<line x1="${W / 2 + i * W * 0.06}" y1="${hz}" x2="${W / 2 + i * W * 0.32}" y2="${H}"/>`;
  [0.08, 0.2, 0.38, 0.62, 1].forEach(f => { const y = hz + (H - hz) * f; grid += `<line x1="0" y1="${y.toFixed(1)}" x2="${W}" y2="${y.toFixed(1)}"/>`; });
  const c = Math.min(W, H) * 0.09, m = 7;
  const hud = `<g stroke="#67E8F9" stroke-width="1.6" fill="none" opacity=".85"><path d="M${m} ${m + c}V${m}H${m + c}"/><path d="M${W - m - c} ${m}H${W - m}V${m + c}"/><path d="M${m} ${H - m - c}V${H - m}H${m + c}"/><path d="M${W - m - c} ${H - m}H${W - m}V${H - m - c}"/></g>`;
  return { id, filter: `url(#${id}-glow)`,
    back: `<defs><radialGradient id="${id}-bg" cx="50%" cy="38%" r="75%"><stop offset="0" stop-color="#12306B"/><stop offset=".55" stop-color="#071433"/><stop offset="1" stop-color="#020617"/></radialGradient>
      <linearGradient id="${id}-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22D3EE" stop-opacity="0"/><stop offset="1" stop-color="#22D3EE" stop-opacity=".45"/></linearGradient>
      <filter id="${id}-glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
      <rect width="${W}" height="${H}" fill="url(#${id}-bg)"/>${stars}
      <ellipse cx="${W / 2}" cy="${hz}" rx="${W * 0.45}" ry="${H * 0.12}" fill="#38BDF8" opacity=".10"/>
      <g stroke="url(#${id}-fl)" stroke-width="1">${grid}</g><line x1="0" y1="${hz}" x2="${W}" y2="${hz}" stroke="#67E8F9" stroke-width="1" opacity=".5"/>`,
    front: hud };
}

/* ---------- generated SVG thumbnails ---------- */
function motifSVG(kind, w = 320, h = 200) {
  const N = "#0F4C81", S = "#94B8D9";
  const wrap = inner => { const sc = scene(320, 200); return `<svg viewBox="0 0 320 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sc.back}<g filter="${sc.filter}">${neon(inner)}</g>${sc.front}</svg>`; };
  const net = (pts, edges) => edges.map(([a, b]) => `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="${S}" stroke-width="1.4"/>`).join("") + pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 4 : 6}" fill="${N}"/>`).join("");
  switch (kind) {
    case "brain": return wrap(`<path d="M80 110c-10-30 10-62 42-70 18-16 52-18 72-6 28-4 52 14 56 40 14 16 8 44-12 52-6 22-32 30-50 22-14 12-40 12-54 0-24 6-48-10-54-38Z" fill="none" stroke="${N}" stroke-width="2"/>` + net([[110,90],[150,70],[190,85],[220,110],[180,130],[140,125],[165,100]], [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[6,0],[6,2],[6,4],[1,6]]) + `<circle cx="165" cy="100" r="12" fill="none" stroke="#F59E0B" stroke-width="2"/>`);
    case "econ": return wrap(`<path d="M40 50 C80 140 160 165 290 172" fill="none" stroke="${N}" stroke-width="2.5"/><path d="M40 50 C100 95 180 130 290 150" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="5 5"/><line x1="40" y1="176" x2="295" y2="176" stroke="#64748B"/><line x1="40" y1="176" x2="40" y2="35" stroke="#64748B"/><text x="250" y="166" font-size="11" fill="${N}" font-family="monospace">V = A/(1+kD)</text>`);
    case "pca": { let d=""; for (let i=0;i<46;i++){const tt=(i/46)*6.28, r=Math.random()*1; const x=160+Math.cos(.5)*(Math.cos(tt)*90*r)-Math.sin(.5)*(Math.sin(tt)*30*r), y=100+Math.sin(.5)*(Math.cos(tt)*90*r)+Math.cos(.5)*(Math.sin(tt)*30*r); d+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${S}"/>`;} return wrap(d+`<line x1="70" y1="57" x2="250" y2="143" stroke="${N}" stroke-width="2.5"/><line x1="175" y1="72" x2="145" y2="128" stroke="${N}" stroke-width="1.8"/>`); }
    case "snn": { let r=""; for(let row=0;row<8;row++){for(let k=0;k<14;k++){if(((row*7+k*13)%5)===0||((row+k)%7)===0){const x=40+k*18+(row%3)*4; r+=`<line x1="${x}" y1="${36+row*17}" x2="${x}" y2="${48+row*17}" stroke="${N}" stroke-width="2"/>`;}}} return wrap(r+`<line x1="30" y1="182" x2="295" y2="182" stroke="#64748B"/>`); }
    case "cluster": { const c=[[100,80,"#0F4C81"],[210,70,"#5B8DB8"],[160,145,"#94B8D9"]]; let d=""; c.forEach(([cx,cy,col],j)=>{for(let i=0;i<14;i++){const a=i*2.4+j, rr=8+(i*7)%26; d+=`<circle cx="${(cx+Math.cos(a)*rr).toFixed(1)}" cy="${(cy+Math.sin(a)*rr).toFixed(1)}" r="3.5" fill="${col}"/>`;} d+=`<path d="M${cx-6} ${cy}h12M${cx} ${cy-6}v12" stroke="#F59E0B" stroke-width="2.5"/>`;}); return wrap(d); }
    case "tree": return wrap(net([[160,40],[100,95],[220,95],[70,150],[130,150],[190,150],[250,150]], [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]]));
    case "matrix": { let d=""; for(let i=0;i<6;i++){for(let j=0;j<6;j++){const o=Math.max(.08,1-(i+j)/9); d+=`<rect x="${70+j*30}" y="${15+i*29}" width="26" height="25" rx="3" fill="${N}" opacity="${o.toFixed(2)}"/>`;}} return wrap(d); }
    case "curve": { let p="", pts=""; for(let i=0;i<=60;i++){const x=30+i*4.4, y=100-Math.sin(i/60*6.28)*55; p+=(i?"L":"M")+x.toFixed(1)+" "+y.toFixed(1);} for(let i=0;i<14;i++){const x=30+i*20, y=100-Math.sin(i/13*6.28)*55+((i*37)%30-15); pts+=`<circle cx="${x}" cy="${y.toFixed(1)}" r="3.5" fill="${S}"/>`;} return wrap(pts+`<path d="${p}" fill="none" stroke="${N}" stroke-width="2.5"/>`); }
    case "chat": return wrap(`<rect x="50" y="45" width="140" height="44" rx="12" fill="#fff" stroke="${S}"/><rect x="130" y="105" width="140" height="44" rx="12" fill="${N}"/><text x="66" y="72" font-size="13" fill="${N}" font-family="monospace">฿120? ไม่ได้!</text><text x="146" y="132" font-size="13" fill="#fff" font-family="monospace">฿80 please 🙏</text>`);
    case "hand": return wrap(`<circle cx="160" cy="100" r="58" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="6 6"/>` + net([[160,140],[130,110],[118,75],[145,68],[160,60],[178,66],[196,80]], [[0,1],[1,2],[0,3],[0,4],[0,5],[0,6]]));
    case "game": return wrap(`<rect x="95" y="70" width="130" height="64" rx="30" fill="${N}"/><circle cx="125" cy="102" r="9" fill="#fff"/><circle cx="195" cy="95" r="6" fill="#fff"/><circle cx="208" cy="108" r="6" fill="#fff"/><circle cx="90" cy="40" r="7" fill="${S}"/><circle cx="160" cy="25" r="7" fill="${S}"/><circle cx="235" cy="45" r="7" fill="${S}"/>`);
    case "tennis": return wrap(`<rect x="50" y="40" width="220" height="120" fill="none" stroke="${N}" stroke-width="2"/><line x1="160" y1="40" x2="160" y2="160" stroke="${N}" stroke-width="2"/><line x1="50" y1="100" x2="270" y2="100" stroke="${S}" stroke-width="1.5"/><circle cx="215" cy="70" r="10" fill="#D4E157" stroke="${N}"/>`);
    case "film": return wrap(`<rect x="70" y="50" width="180" height="100" rx="10" fill="${N}"/>${[0,1,2,3,4,5].map(i=>`<rect x="${82+i*28}" y="58" width="14" height="10" rx="2" fill="#fff" opacity=".7"/><rect x="${82+i*28}" y="132" width="14" height="10" rx="2" fill="#fff" opacity=".7"/>`).join("")}<path d="M148 82v36l30-18Z" fill="#fff"/>`);
    case "a11y": return wrap(`<circle cx="160" cy="100" r="62" fill="none" stroke="${N}" stroke-width="2.5"/><circle cx="160" cy="62" r="9" fill="${N}"/><path d="M118 82h84M160 82v34l-20 34M160 116l20 34" stroke="${N}" stroke-width="5" stroke-linecap="round" fill="none"/>`);
    case "data": { let d=""; for(let i=0;i<5;i++){d+=`<rect x="45" y="${40+i*25}" width="90" height="18" rx="3" fill="${i%2?S:N}" opacity=".85"/><rect x="185" y="${40+i*25}" width="90" height="18" rx="3" fill="${i%2?N:S}" opacity=".85"/>`;} return wrap(d+`<path d="M140 100h40M170 90l10 10-10 10" stroke="#F59E0B" stroke-width="3" fill="none"/>`); }
    case "terminal": default: return wrap(`<rect x="60" y="40" width="200" height="120" rx="10" fill="#1E293B"/><circle cx="76" cy="54" r="4" fill="#F87171"/><circle cx="90" cy="54" r="4" fill="#FBBF24"/><circle cx="104" cy="54" r="4" fill="#34D399"/><text x="76" y="90" font-size="13" fill="#94B8D9" font-family="monospace">$ python main.py</text><text x="76" y="112" font-size="13" fill="#E2E8F0" font-family="monospace">&gt; hello, world_</text>`);
  }
}

/* ---------- static i18n ---------- */
function applyStatic() {
  document.documentElement.lang = state.lang;
  document.title = state.lang === "th" ? "ปังยะ ผลพิรุฬห์ · Pangya Pholphirul" : "Pangya Pholphirul";
  document.querySelectorAll("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll(".lang-btn").forEach(b => {
    const on = b.dataset.lang === state.lang;
    b.setAttribute("aria-pressed", on);
    b.className = "lang-btn px-2.5 py-1 rounded-full transition " + (on ? "bg-accent text-white" : "text-muted hover:text-accent");
  });
}

/* ---------- hero ---------- */
function renderHero() {
  const p = PORTFOLIO_DATA.profile;
  $("#socialLinks").innerHTML = p.links.filter(l => !isPlaceholder(l.url)).map(l => {
    const ph = isPlaceholder(l.url);
    const ext = !ph && safeUrl(l.url).startsWith("https:");
    return `${ph ? `<!-- TODO: add your ${esc(l.label)} URL in PORTFOLIO_DATA.profile.links -->` : ""}<a href="${U(l.url)}" ${ext ? 'target="_blank" rel="noopener noreferrer"' : ""} title="${esc(l.label)}" aria-label="${esc(l.label)}"
      class="w-9 h-9 grid place-items-center rounded-full border border-line text-muted hover:text-accent hover:border-accent transition ${ph ? "opacity-60" : ""}">${BRAND[l.id] || ""}</a>`;
  }).join("");
  $("#cvButton").href = "#cv";
  const cv = $("#cvDownload");
  if (isPlaceholder(p.cvUrl)) cv.classList.add("hidden");
  else { cv.classList.remove("hidden"); cv.href = safeUrl(p.cvUrl); }
  $("#bio").innerHTML = L(p.bio).map(par => `<p>${richText(par)}</p>`).join("");
  $("#focusList").innerHTML = p.focus.map(f => `<li class="flex items-center gap-2.5"><i data-lucide="${iconName(f.icon)}" class="w-4 h-4 text-accent shrink-0"></i><span>${esc(f[state.lang] || f.en)}</span></li>`).join("");
}

/* ---------- research ---------- */
const STATUS_STYLE = {
  progress: "bg-amber-50 text-amber-700 ring-amber-200",
  preprint: "bg-sky-50 text-sky-700 ring-sky-200",
  published: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  report: "bg-slate-100 text-slate-700 ring-slate-200",
  planned: "bg-violet-50 text-violet-700 ring-violet-200"
};
const statusBadge = s => `<span class="inline-flex items-center text-[11.5px] font-mono px-2 py-0.5 rounded-md ring-1 ${STATUS_STYLE[s] || STATUS_STYLE.report}">${esc(t("status." + s))}</span>`;
const thumb = (src, motif, cls) => src
  ? `<div class="${cls} scifi"><img src="${U(src)}" loading="lazy" alt="" class="w-full h-full object-cover"></div>`
  : `<div class="${cls} overflow-hidden">${motifSVG(motif)}</div>`;

function renderResearch() {
  $("#researchList").innerHTML = PORTFOLIO_DATA.research.map(r => {
    const img = r.thumb && r.thumb.includes("/") ? r.thumb : "";
    return `
    <article class="group grid sm:grid-cols-[160px_1fr] gap-5 p-4 -mx-4 rounded-2xl hover:bg-card transition" data-research="${esc(r.id)}">
      <button type="button" class="block w-[160px] h-[100px] rounded-lg overflow-hidden border border-line shrink-0" data-open-research="${esc(r.id)}" aria-label="${esc(t("details"))}: ${esc(L(r.title))}">
        ${thumb(img, r.thumb, "w-[160px] h-[100px]")}
      </button>
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-2">${statusBadge(r.status)}<span class="text-[12.5px] font-mono text-muted">${esc(r.year)}</span></div>
        <h3 class="mt-1.5 text-[17px] font-semibold leading-snug">
          <button type="button" class="text-left hover:text-accent" data-open-research="${esc(r.id)}">${esc(L(r.title))}</button>
        </h3>
        <p class="mt-1 text-[14px] text-muted italic">${esc(L(r.venue))}</p>
          ${docsFor("research", r.id).length ? `<div class="mt-3 max-w-md">${docGrid(docsFor("research", r.id), "grid-cols-3")}</div>` : ""}
        <div class="mt-3 flex flex-wrap gap-2">
          <button type="button" class="btn-outline" data-drawer="abs-${esc(r.id)}" aria-expanded="false">${esc(t("abstract"))}</button>
          ${r.code && !isPlaceholder(r.code) ? `<a class="btn-outline" href="${U(r.code)}" target="_blank" rel="noopener noreferrer"><i data-lucide="code" class="w-3.5 h-3.5"></i>${esc(t("code"))}</a>` : ""}
          ${r.bibtex ? `<button type="button" class="btn-outline" data-drawer="bib-${esc(r.id)}" aria-expanded="false">${esc(t("bibtex"))}</button>` : ""}
          <button type="button" class="btn-outline" data-open-research="${esc(r.id)}"><i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>${esc(t("details"))}</button>
        </div>
        <div id="abs-${esc(r.id)}" class="drawer mt-3 text-[14.5px] leading-relaxed text-ink/85 border-l-2 border-accent/40 pl-4">${esc(L(r.abstract))}</div>
        ${r.bibtex ? `<div id="bib-${esc(r.id)}" class="drawer mt-3 relative">
          <pre class="bib bg-card border border-line rounded-lg p-4 pr-20 text-ink/80">${esc(r.bibtex)}</pre>
          <button type="button" class="btn-outline absolute top-2 right-2" data-copy="${esc(r.id)}"><i data-lucide="copy" class="w-3.5 h-3.5"></i><span>${esc(t("copy"))}</span></button>
        </div>` : ""}
      </div>
    </article>`;
  }).join("");
}

/* ---------- generic filter/search helpers ---------- */
function haystack(obj) {
  const parts = [];
  (function walk(v) {
    if (v == null) return;
    if (typeof v === "string") parts.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (typeof v === "object") Object.values(v).forEach(walk);
  })(obj);
  return parts.join(" ").toLowerCase();
}
const matches = (item, q, kind) => !q || q.toLowerCase().split(/\s+/).filter(Boolean).every(w => (haystack(item) + " " + docWords(kind, item.id).toLowerCase()).includes(w));

function renderTabs(el, cats, current, prefix, counts) {
  el.innerHTML = cats.map(c => `<button type="button" class="tab" data-cat="${c}" aria-pressed="${c === current}">${esc(t(prefix + c))}${counts ? ` <span class="opacity-60 font-mono text-[11.5px]">${counts[c] ?? 0}</span>` : ""}</button>`).join("");
}

function repoButton(url, label) {
  if (!url) return "";
  if (isPlaceholder(url)) {
    return `<!-- #github-repo-url: paste the real GitHub URL for this item in PORTFOLIO_DATA to show its button -->`;
  }
  return `<a href="${U(url)}" target="_blank" rel="noopener noreferrer" class="btn-outline" data-stop>${BRAND.github.replace('w-[18px] h-[18px]', 'w-3.5 h-3.5')}${esc(label || t("viewGithub"))}</a>`;
}

/* ---------- documents ---------- */
for (const [kind, map] of Object.entries(DOC_LINKS_EXTRA)) for (const [id, ids] of Object.entries(map)) {
  DOC_LINKS[kind][id] = [...(DOC_LINKS[kind][id] || []), ...ids.filter(x => !(DOC_LINKS[kind][id] || []).includes(x))];
}
const DOCS = (typeof DOC_FILES !== "undefined") ? DOC_FILES : {};
const docOk = id => !!DOCS[id];
const docTitle = id => { const m = DOC_META[id]; return m ? (state.lang === "th" ? m[1] : m[0]) : id; };
const docType = id => (DOC_META[id] || [])[2] || "report";
const docsFor = (kind, id) => ((DOC_LINKS[kind] || {})[id] || []).filter(docOk);
const docCount = n => n === 1 ? t("docs1") : t("docsN").replace("{n}", n);
function docTile(id) {
  const d = DOCS[id]; if (!d) return "";
  const pages = d.pages === 1 ? t("page1") : t("pages").replace("{n}", d.pages);
  return `<a class="doc" href="${U(d.file)}" target="_blank" rel="noopener noreferrer" data-stop title="${esc(t("openPdf"))}: ${esc(docTitle(id))}">
    <div class="doc-thumb"><img src="${U(d.thumb)}" loading="lazy" decoding="async" alt=""><span class="doc-type t-${docType(id)}">${esc(t("type." + docType(id)))}</span></div>
    <div class="doc-meta"><p class="line-clamp-2">${esc(docTitle(id))}</p><span>PDF · ${esc(pages)}</span></div>
  </a>`;
}
const DOC_GROUP = t2 => t2 === "code" || t2 === "notebook" ? "code" : t2 === "design" ? "design" : "work";
function docGroups(ids, repo) {
  const gh = repo && !isPlaceholder(repo) ? `<a href="${U(repo)}" target="_blank" rel="noopener noreferrer" class="mt-2.5 btn-outline">${BRAND.github.replace('w-[18px] h-[18px]', 'w-3.5 h-3.5')}${esc(t("ghCode"))}</a>` : "";
  const groups = ["work", "design", "code"].map(g => [g, ids.filter(id => DOC_GROUP(docType(id)) === g)]).filter(([, l]) => l.length);
  if (groups.length < 2) return docGrid(ids) + (ids.some(id => DOC_GROUP(docType(id)) === "code") ? gh : "");
  return groups.map(([g, l]) => `<p class="mt-4 mb-2 text-[12.5px] font-semibold text-ink flex items-center gap-1.5"><i data-lucide="${g === "code" ? "code-2" : g === "design" ? "pen-tool" : "file-text"}" class="w-3.5 h-3.5 text-accent"></i>${esc(t("dgroup." + g))} <span class="font-mono font-normal text-muted">${l.length}</span></p>${docGrid(l)}${g === "code" ? gh : ""}`).join("");
}
const docGrid = (ids, cls = "grid-cols-3 sm:grid-cols-4") => ids.length ? `<div class="grid ${cls} gap-2.5">${ids.map(docTile).join("")}</div>` : "";
// Searching also matches document titles
const docWords = (kind, id) => ((DOC_LINKS[kind] || {})[id] || []).map(d => (DOC_META[d] || []).slice(0, 2).join(" ")).join(" ");

/* ---------- videos (compressed copies of the originals in Documents) ---------- */
const VIDEOS = {
  "sec101-walkthrough": { en: "Assessment walkthrough", th: "อธิบายงานประเมิน", min: "11:21" },
  "com104-first-pitch": { en: "First pitch: Chibi Clash", th: "พิตช์ครั้งแรก: Chibi Clash" },
  "com104-impromptu-pitch": { en: "Impromptu pitch", th: "พิตช์แบบฉับพลัน", min: "1:20" },
  "anim-anime": { en: "The Last Thing I Give You · Anime", th: "The Last Thing I Give You · อนิเมะ", min: "2:10" },
  "anim-robby-hose": { en: "The Last Thing I Give You · Rubber hose", th: "The Last Thing I Give You · การ์ตูนยุคเก่า", min: "2:13" },
  "anim-vintage": { en: "The Last Thing I Give You · Vintage", th: "The Last Thing I Give You · วินเทจ", min: "2:10" },
  "cs50p-cityweather": { en: "CityWeather demo", th: "สาธิต CityWeather", min: "2:32" }
};
const VIDEO_LINKS = {
  projects: { "sec101": ["sec101-walkthrough"], "chibi-clash": ["com104-first-pitch", "com104-impromptu-pitch"], "animation": ["anim-anime", "anim-robby-hose", "anim-vintage"], "cs50p": ["cs50p-cityweather"] },
  competencies: { "sec101": ["sec101-walkthrough"], "com104": ["com104-first-pitch", "com104-impromptu-pitch"], "animation": ["anim-anime", "anim-robby-hose", "anim-vintage"] }
};
const videosFor = (kind, id) => (VIDEO_LINKS[kind] || {})[id] || [];
function videoSection(ids) {
  if (!ids || !ids.length) return "";
  return `<h4 class="mt-6 section-label flex items-center gap-1.5"><i data-lucide="video" class="w-3.5 h-3.5"></i>${esc(t("media.videos"))} · ${ids.length}</h4>
    <div class="mt-3 grid ${ids.length > 1 ? "sm:grid-cols-2" : ""} gap-3">${ids.map(v => `<figure class="m-0">
      <video class="w-full rounded-lg border border-line bg-black aspect-video" controls preload="none" playsinline poster="${U("files/videos/" + v + ".jpg")}"><source src="${U("files/videos/" + v + ".mp4")}" type="video/mp4"></video>
      <figcaption class="mt-1.5 text-[12.5px] text-muted">${esc(L(VIDEOS[v] || { en: v }))}${VIDEOS[v] && VIDEOS[v].min ? ` · <span class="font-mono">${VIDEOS[v].min}</span>` : ""}</figcaption></figure>`).join("")}</div>`;
}

/* ---------- media galleries (gameplay clips, figures) ---------- */
const MEDIA_SET = (typeof MEDIA !== "undefined") ? MEDIA : {};
const MEDIA_LINKS = { projects: { "chibi-clash": "chibi", "svd": "svd" }, competencies: { "urd": "chibi", "mat209": "svd", "hcd501": "hcd" } };
const mediaFor = (kind, id) => MEDIA_SET[(MEDIA_LINKS[kind] || {})[id]] ? (MEDIA_LINKS[kind] || {})[id] : "";
const clipName = id => id.replace(/^\d+b?-/, "").replace(/-/g, " ").replace(/^./, c => c.toUpperCase());
function mediaSection(set) {
  if (!set) return "";
  const items = MEDIA_SET[set];
  if (set === "chibi") return `<h4 class="mt-7 section-label flex items-center gap-1.5"><i data-lucide="clapperboard" class="w-3.5 h-3.5"></i>${esc(t("media.gameplay"))} · ${items.length}</h4>
    <p class="mt-1 text-[12.5px] text-muted">${esc(t("media.tap"))}</p>
    <div class="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-2.5">${items.map(m => `<button type="button" class="clip" data-anim="${U(m.anim)}" aria-label="${esc(clipName(m.id))}">
      <img src="${U(m.poster)}" loading="lazy" decoding="async" width="${m.w}" height="${m.h}" alt="${esc(clipName(m.id))}">
      <span class="clip-play"><i data-lucide="play" class="w-4 h-4"></i></span><span class="clip-cap">${esc(clipName(m.id))}</span></button>`).join("")}</div>`;
  return `<h4 class="mt-7 section-label flex items-center gap-1.5"><i data-lucide="image" class="w-3.5 h-3.5"></i>${esc(t("media.figures"))} · ${items.length}</h4>
    <div class="mt-3 grid sm:grid-cols-2 gap-3">${items.map(m => `<a href="${U(m.src)}" target="_blank" rel="noopener noreferrer" class="block rounded-lg overflow-hidden border border-line bg-white hover:border-accent transition">
      <img src="${U(m.src)}" loading="lazy" decoding="async" width="${m.w}" height="${m.h}" alt="${esc(clipName(m.id))}" class="w-full h-auto"></a>`).join("")}</div>`;
}

/* ---------- projects ---------- */
const PROJECT_CATS = ["all", "neuro", "research", "aice", "urd", "camp", "code"];
function renderProjects() {
  const S = state.projects, all = PORTFOLIO_DATA.projects;
  const searched = all.filter(p => matches(p, S.q, "projects"));
  const counts = { all: searched.length }; PROJECT_CATS.slice(1).forEach(c => counts[c] = searched.filter(p => p.cat === c).length);
  renderTabs($("#projectTabs"), PROJECT_CATS, S.cat, "cat.", counts);
  const list = searched.filter(p => S.cat === "all" || p.cat === S.cat);
  const visible = list.slice(0, S.shown);
  visible.forEach(p => { const vv = videosFor("projects", p.id); if (!p.image && vv.length && p.id !== "sec101") p.image = "files/videos/" + vv[0] + ".jpg"; const m = mediaFor("projects", p.id); if (!p.image && m) { const it = MEDIA_SET[m][m === "svd" ? 2 : 0]; p.image = it.poster || it.src; } });
  $("#projectCount").textContent = t("count").replace("{n}", visible.length).replace("{t}", list.length);
  $("#projectEmpty").classList.toggle("hidden", list.length > 0);
  $("#projectMoreWrap").classList.toggle("hidden", visible.length >= list.length);
  $("#projectGrid").innerHTML = visible.map(p => `
    <article class="card card-click flex flex-col overflow-hidden" tabindex="0" role="button" data-open-project="${esc(p.id)}" aria-label="${esc(L(p.title))}">
      ${thumb(p.image, p.motif, "w-full h-36 border-b border-line/70")}
      <div class="p-4 flex flex-col flex-1">
        <div class="flex items-center justify-between gap-2 text-[11.5px] font-mono text-muted">
          <span class="text-accent truncate">${esc(t("cat." + p.cat))}</span><span>${esc(p.year)}</span>
        </div>
        <h3 class="mt-1.5 font-semibold leading-snug">${esc(L(p.title))}</h3>
        <p class="mt-1.5 text-[14px] text-muted line-clamp-3">${esc(L(p.summary))}</p>
        <div class="mt-3 flex flex-wrap gap-1.5">${p.tags.slice(0, 3).map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>
        ${(() => { const ds = docsFor("projects", p.id); return ds.length ? `<div class="mt-3 flex items-center gap-2"><div class="flex -space-x-2">${ds.slice(0, 3).map(d => `<img src="${U(DOCS[d].thumb)}" loading="lazy" alt="" class="w-8 h-10 object-cover object-top rounded border border-line bg-white">`).join("")}</div><span class="text-[12.5px] font-medium text-accent">${esc(docCount(ds.length))}</span></div>` : ""; })()}
        <div class="mt-auto pt-4 flex flex-wrap gap-2">
          ${p.repo ? repoButton(p.repo, t("viewGithub")) : `<span class="text-[12px] font-mono text-slate-400">${esc(t("noRepo"))}</span>`}
          ${p.demo ? `<a href="${U(p.demo)}" target="_blank" rel="noopener noreferrer" class="btn-outline" data-stop><i data-lucide="external-link" class="w-3.5 h-3.5"></i>${esc(t("liveDemo"))}</a>` : ""}
        </div>
      </div>
    </article>`).join("");
  icons();
}

/* ---------- course cover art (original illustrations, one per course) ---------- */
function courseArt(kind, hue) {
  const N = "#0F4C81", S2 = "#94B8D9", A = hue || "#0F4C81";
  const bg = `<defs><linearGradient id="cg-${kind}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAF2FA"/><stop offset="1" stop-color="#F8FAFC"/></linearGradient>
    <pattern id="grid-${kind}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#DCE7F2" stroke-width="1"/></pattern></defs>
    <rect width="400" height="140" fill="url(#cg-${kind})"/><rect width="400" height="140" fill="url(#grid-${kind})" opacity=".7"/>`;
  const art = {
    deriv: `<path d="M20 118 C110 118 150 20 230 30 S340 110 390 60" fill="none" stroke="${N}" stroke-width="2.5"/><line x1="150" y1="98" x2="300" y2="8" stroke="#F59E0B" stroke-width="2"/><circle cx="222" cy="54" r="5" fill="#F59E0B"/><text x="300" y="128" font-family="monospace" font-size="12" fill="${N}">f′(x) = lim Δy/Δx</text>`,
    integral: `<path d="M60 120 L60 92 C120 40 180 30 240 50 S320 100 350 90 L350 120 Z" fill="${S2}" opacity=".55"/><path d="M30 110 C120 40 180 30 240 50 S330 100 380 80" fill="none" stroke="${N}" stroke-width="2.5"/>${[80,110,140,170,200,230,260,290,320].map(x => `<line x1="${x}" y1="120" x2="${x}" y2="${Math.round(118 - 70*Math.sin((x-40)/110))}" stroke="${N}" stroke-width="1" opacity=".35"/>`).join("")}<text x="22" y="34" font-family="serif" font-size="30" fill="${N}" font-style="italic">∫</text><line x1="30" y1="120" x2="390" y2="120" stroke="#64748B"/>`,
    opt: `${[70,52,36,22,10].map((r,i) => `<ellipse cx="270" cy="72" rx="${r*2.2}" ry="${r}" fill="none" stroke="${N}" stroke-width="1.2" opacity="${0.25 + i*0.15}"/>`).join("")}<polyline points="90,24 150,40 196,58 232,66 254,70 266,72" fill="none" stroke="#F59E0B" stroke-width="2" stroke-dasharray="4 3"/>${[[90,24],[150,40],[196,58],[232,66],[254,70]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#F59E0B"/>`).join("")}<circle cx="270" cy="72" r="5" fill="${N}"/><text x="20" y="128" font-family="monospace" font-size="12" fill="${N}">θ ← θ − η∇J(θ)</text>`,
    vectors: `<line x1="60" y1="115" x2="380" y2="115" stroke="#64748B"/><line x1="60" y1="115" x2="60" y2="12" stroke="#64748B"/><line x1="60" y1="115" x2="250" y2="40" stroke="${N}" stroke-width="3"/><polygon points="250,40 238,40 244,50" fill="${N}"/><line x1="60" y1="115" x2="180" y2="105" stroke="#F59E0B" stroke-width="3"/><line x1="250" y1="40" x2="245" y2="100" stroke="${S2}" stroke-dasharray="4 4"/><text x="270" y="40" font-family="monospace" font-size="13" fill="${N}">Av = λv</text>`,
    matrix: `${Array.from({length: 4}, (_, i) => Array.from({length: 10}, (_, j) => `<rect x="${50 + j*30}" y="${14 + i*28}" width="25" height="23" rx="3" fill="${N}" opacity="${Math.max(.08, 1 - (i + j) / 11).toFixed(2)}"/>`).join("")).join("")}<text x="50" y="134" font-family="monospace" font-size="12" fill="${N}">A = UΣVᵀ</text>`,
    linear: `${[[40,100],[80,82],[120,90],[160,62],[200,66],[240,44],[280,52],[320,30],[360,34]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${S2}"/>`).join("")}<line x1="25" y1="104" x2="380" y2="26" stroke="${N}" stroke-width="2.5"/><text x="250" y="128" font-family="monospace" font-size="12" fill="${N}">min ‖Ax − b‖²</text>`,
    data: `${[0,1,2].map(r => `<rect x="40" y="${22 + r*34}" width="120" height="24" rx="4" fill="#fff" stroke="${S2}"/><rect x="240" y="${22 + r*34}" width="120" height="24" rx="4" fill="#fff" stroke="${S2}"/><path d="M160 ${34 + r*34} C200 ${34 + r*34} 200 ${34 + (2-r)*34} 240 ${34 + (2-r)*34}" fill="none" stroke="${N}" stroke-width="1.6"/>`).join("")}<text x="168" y="132" font-family="monospace" font-size="12" fill="${N}">JOIN</text>`,
    brain: `<path d="M150 90 C130 60 150 30 185 26 C200 12 235 12 250 26 C285 24 300 56 285 80 C292 104 262 120 240 112 C225 124 195 124 182 112 C160 118 140 108 150 90 Z" fill="none" stroke="${N}" stroke-width="2"/>${[[175,60],[205,44],[235,58],[262,72],[220,90],[190,92]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${N}"/>`).join("")}<path d="M175 60 L205 44 L235 58 L262 72 L220 90 L190 92 Z M205 44 L220 90 M175 60 L235 58" fill="none" stroke="${S2}"/>`,
    cluster: `${[[90,50],[110,70],[80,80],[120,45],[100,95]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${N}"/>`).join("")}${[[220,40],[240,60],[205,62],[230,30]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#F59E0B"/>`).join("")}${[[320,90],[340,100],[305,105],[330,75]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#10B981"/>`).join("")}<g fill="none" stroke="#94A3B8" stroke-dasharray="3 3"><circle cx="100" cy="68" r="38"/><circle cx="224" cy="48" r="30"/><circle cx="324" cy="92" r="30"/></g>`,
    write: `${[30,50,70,90,110].map((y,i) => `<rect x="60" y="${y}" width="${[260,230,250,180,120][i]}" height="7" rx="3.5" fill="${i ? S2 : N}"/>`).join("")}<path d="M330 104 L362 40 L372 46 L340 110 Z" fill="#F59E0B"/>`,
    pitch: `<rect x="110" y="20" width="180" height="90" rx="8" fill="#fff" stroke="${S2}"/><polyline points="130,90 170,70 205,78 240,48 270,36" fill="none" stroke="${N}" stroke-width="2.5"/><circle cx="270" cy="36" r="4" fill="#F59E0B"/><line x1="200" y1="110" x2="200" y2="130" stroke="#94A3B8" stroke-width="2"/>`,
    venture: `<path d="M200 18 C230 40 236 76 226 104 L174 104 C164 76 170 40 200 18 Z" fill="${N}"/><circle cx="200" cy="58" r="9" fill="#fff"/><path d="M174 92 L156 112 L176 108 Z M226 92 L244 112 L224 108 Z" fill="${S2}"/><path d="M188 108 Q200 132 212 108" fill="#F59E0B"/>`,
    a11y: `<circle cx="200" cy="30" r="10" fill="${N}"/><path d="M160 50 L240 50 M200 50 L200 85 L182 120 M200 85 L218 120" stroke="${N}" stroke-width="7" stroke-linecap="round" fill="none"/><text x="270" y="128" font-family="monospace" font-size="12" fill="${N}">WCAG 2.2</text>`
  };
  const sc = scene(400, 140);
  return `<svg viewBox="0 0 400 140" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sc.back}<g filter="${sc.filter}" transform="translate(30 10) scale(.85)">${neon(art[kind] || art.brain)}</g>${sc.front}</svg>`;
}
const COMP_COVER = {
  mat100: { art: "deriv" }, mat103: { art: "integral" }, mat104: { art: "opt" }, mat208: { art: "vectors" }, mat209: { art: "matrix" }, mat210: { art: "linear" },
  sec101: { art: "data" }, aic101: { art: "brain" }, aic201: { art: "cluster" }, com100: { art: "write" }, com104: { art: "pitch" }, eni100: { art: "venture" }, hcd501: { art: "a11y" },
  urd: { img: "images/projects/chibi-clash-menu.jpg" }, gamejam: { img: "images/projects/where-the-chart-ends.jpg" },
  warp: { doc: "brainogic-slides" }, unicorn: { doc: "winsight-slides" }, animation: { doc: "animation-slides" }
};
function compCover(c) {
  const k = COMP_COVER[c.id] || { art: "brain" };
  const src = k.img || (k.doc && DOCS[k.doc] ? DOCS[k.doc].thumb : "");
  return `<div class="comp-cover${src ? " scifi" : ""}">${src ? `<img src="${U(src)}" loading="lazy" alt="" class="w-full h-full object-cover">` : courseArt(k.art)}</div>`;
}

/* ---------- competencies ---------- */
const COMP_ICON = { y1s1: "folder-open", urd: "folder-open", camp: "folder-open" };
const COMP_CATS = ["all", "y1s1", "urd", "camp"];
// Same order as the course folders in CMKL - Aice/Academic Year 1/Semester 1
const COMP_ORDER = ["sec101", "aic101", "aic201", "com100", "com104", "eni100", "hcd501", "mat100", "mat103", "mat104", "mat208", "mat209", "mat210", "urd", "warp", "unicorn", "animation", "gamejam"];
function renderComps() {
  const S = state.comps, all = PORTFOLIO_DATA.competencies;
  const searched = all.filter(c => matches(c, S.q, "competencies")).sort((a, b) => COMP_ORDER.indexOf(a.id) - COMP_ORDER.indexOf(b.id));
  const counts = { all: searched.length }; COMP_CATS.slice(1).forEach(c => counts[c] = searched.filter(x => x.cat === c).length);
  renderTabs($("#compTabs"), COMP_CATS, S.cat, "ccat.", counts);
  // "all" label reuses the projects key
  const allTab = $('#compTabs [data-cat="all"]'); if (allTab) allTab.firstChild.textContent = t("cat.all") + " ";
  const list = searched.filter(c => S.cat === "all" || c.cat === S.cat);
  const grouped = S.cat === "all";
  const visible = grouped ? COMP_CATS.slice(1).flatMap(g => list.filter(c => c.cat === g)) : list.slice(0, S.shown);
  $("#compCount").textContent = t("count").replace("{n}", visible.length).replace("{t}", list.length);
  $("#compEmpty").classList.toggle("hidden", list.length > 0);
  $("#compMoreWrap").classList.toggle("hidden", visible.length >= list.length);
  $("#compGrid").innerHTML = visible.map((c, i) => (grouped && (i === 0 || visible[i - 1].cat !== c.cat) ? `<h3 class="md:col-span-2 ${i ? "mt-8" : "mt-2"} sub-title"><span class="w-8 h-8 rounded-lg bg-accent-soft text-accent grid place-items-center"><i data-lucide="${COMP_ICON[c.cat]}" class="w-4 h-4"></i></span>${esc(t("ccat." + c.cat))}<span class="font-mono text-[12px] text-muted font-normal">${list.filter(x => x.cat === c.cat).length}</span></h3>` : "") + `
    <article class="card p-5 bg-white flex flex-col">
      ${compCover(c)}
      ${(() => { const ds = docsFor("competencies", c.id); const show = ds.slice(0, ds.length > 4 ? 3 : 4); const more = ds.length - show.length;
      return `<div class="flex items-start justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[11.5px] font-mono text-accent">${esc(c.code)}${grouped ? "" : " · " + esc(t("ccat." + c.cat))}</p>
          <h3 class="mt-1 font-semibold leading-snug"><button type="button" data-open-comp="${esc(c.id)}" class="text-left hover:text-accent transition">${esc(L(c.title))}</button></h3>
        </div>
        <div class="shrink-0 flex gap-1.5">${videosFor("competencies", c.id).length ? `<button type="button" data-open-comp="${esc(c.id)}" aria-label="${esc(t("media.videos"))}" class="inline-flex items-center gap-1 text-[11.5px] font-mono text-white bg-accent px-2 py-0.5 rounded-md hover:opacity-85 transition"><i data-lucide="play" class="w-3 h-3"></i>${videosFor("competencies", c.id).length}</button>` : ""}${mediaFor("competencies", c.id) ? `<button type="button" data-open-comp="${esc(c.id)}" class="inline-flex items-center gap-1 text-[11.5px] font-mono text-accent bg-accent-soft px-2 py-0.5 rounded-md hover:bg-accent hover:text-white transition"><i data-lucide="${mediaFor("competencies", c.id) === "chibi" ? "clapperboard" : "image"}" class="w-3 h-3"></i>${MEDIA_SET[mediaFor("competencies", c.id)].length}</button>` : ""}${ds.length ? `<span class="inline-flex items-center gap-1 text-[11.5px] font-mono text-accent bg-accent-soft px-2 py-0.5 rounded-md"><i data-lucide="file-text" class="w-3 h-3"></i>${ds.length}</span>` : ""}</div>
      </div>
      <p class="mt-2 text-[14px] text-muted leading-relaxed">${esc(L(c.evidence))}</p>
      ${ds.length ? `<div class="mt-4 grid grid-cols-4 gap-2.5">${show.map(docTile).join("")}
        ${more > 0 ? `<button type="button" class="doc doc-more" data-open-comp="${esc(c.id)}" aria-label="${esc(t("viewAllDocs").replace("{n}", ds.length))}"><span class="text-[20px] font-semibold text-accent">+${more}</span><span class="text-[11px] text-muted">${esc(t("viewAll"))}</span></button>` : ""}</div>`
        : `<p class="mt-4 text-[12.5px] text-slate-400 flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>${esc(t("noDocs"))}</p>`}`; })()}
      <div class="mt-auto pt-4 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5">${c.skills.slice(0, 3).map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>
        <div class="flex flex-wrap gap-2">${c.repos.filter(r => !isPlaceholder(r.url)).map(r => `<a href="${U(r.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 text-[12.5px] text-muted hover:text-accent">${BRAND.github.replace('w-[18px] h-[18px]', 'w-3.5 h-3.5')}GitHub</a>`).join("")}</div>
      </div>
    </article>`).join("");
  icons();
}

/* ---------- athletics ---------- */
function renderAthletics() {
  const A = PORTFOLIO_DATA.athletics;
  $("#tennisStory").innerHTML = L(A.story).map(p => `<p>${esc(p)}</p>`).join("");
  $("#achievements").innerHTML = A.achievements.map(a => `
    <li class="flex gap-3 items-start">
      <span class="w-9 h-9 rounded-lg bg-accent-soft text-accent grid place-items-center shrink-0"><i data-lucide="${iconName(a.icon)}" class="w-[18px] h-[18px]"></i></span>
      <div><p class="font-medium text-[15px] leading-snug">${esc(L(a.title))}</p><p class="text-[13.5px] text-muted">${esc(L(a.detail))}</p></div>
    </li>`).join("");
  $("#mediaGrid").innerHTML = A.media.map(m => `
    <a href="${U(m.url)}" target="_blank" rel="noopener noreferrer" class="card card-click overflow-hidden flex flex-col bg-white">
      <div class="relative h-36 bg-slate-100">
        <img src="${U(m.image)}" ${m.fallback ? `data-fallback="${U(m.fallback)}"` : ""} loading="lazy" alt="" class="w-full h-full object-cover">
        <span class="absolute left-2 top-2 inline-flex items-center gap-1 text-[11px] font-mono bg-white/90 text-ink px-2 py-0.5 rounded-md"><i data-lucide="${iconName(m.icon)}" class="w-3 h-3"></i>${esc(m.type === "article" ? t("read") : m.type === "social" ? t("open") : t("watch"))}</span>
        ${m.type === "video" || m.type === "tv" ? `<span class="absolute inset-0 grid place-items-center"><span class="w-11 h-11 rounded-full bg-white/90 grid place-items-center shadow"><i data-lucide="play" class="w-5 h-5 text-accent ml-0.5"></i></span></span>` : ""}
      </div>
      <div class="p-4 flex flex-col flex-1">
        <p class="text-[11.5px] font-mono text-accent">${esc(L(m.source))}</p>
        <h4 class="mt-1 font-semibold text-[14.5px] leading-snug line-clamp-2" lang="th">${esc(L(m.title))}</h4>
        <p class="mt-1 text-[13px] text-muted line-clamp-2">${esc(L(m.blurb))}</p>
        <span class="mt-auto pt-3 inline-flex items-center gap-1 text-[12.5px] text-accent">${esc(t("open"))} <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></span>
      </div>
    </a>`).join("");
  $("#hobbyGrid").innerHTML = PORTFOLIO_DATA.hobbies.map(h => `
    <div class="card p-4">
      <i data-lucide="${iconName(h.icon)}" class="w-5 h-5 text-accent"></i>
      <p class="mt-2 font-medium">${esc(L(h.title))}</p>
      <p class="mt-0.5 text-[13.5px] text-muted">${esc(L(h.text))}</p>
    </div>`).join("");
}

/* ---------- gallery ---------- */
const GALLERY_CATS = ["all", "tennis", "cmkl", "travel", "life"];
function renderGallery() {
  const G = state.gallery;
  renderTabs($("#galleryTabs"), GALLERY_CATS, G.cat, "gcat.");
  G.list = PORTFOLIO_DATA.gallery.filter(g => G.cat === "all" || g.cat === G.cat);
  $("#galleryGrid").innerHTML = G.list.map((g, i) => `
    <button type="button" class="gallery-item block w-full overflow-hidden rounded-xl bg-slate-100 break-inside-avoid" data-lb-open="${i}" aria-label="${esc(L(g.cap))}">
      <img src="${U(g.src)}" loading="lazy" decoding="async" width="${g.w}" height="${g.h}" alt="${esc(L(g.cap))}" class="w-full h-auto">
    </button>`).join("");
}

/* ---------- timeline ---------- */
function renderTimeline() {
  $("#timeline").innerHTML = PORTFOLIO_DATA.timeline.map(e => `
    <li class="pl-7 relative">
      <span class="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-white border border-line grid place-items-center"><i data-lucide="${iconName(e.icon)}" class="w-3.5 h-3.5 text-accent"></i></span>
      <p class="text-[12.5px] font-mono text-muted">${esc(state.lang === "th" && e.whenTh ? e.whenTh : e.when)}</p>
      <p class="font-semibold mt-0.5">${esc(L(e.title))}</p>
      <p class="text-[14px] text-muted mt-0.5">${esc(L(e.text))}</p>
    </li>`).join("");
}


/* ---------- now / recognition / education ---------- */
function renderNow() {
  $("#nowList").innerHTML = PORTFOLIO_DATA.now.map(n => `<li class="flex gap-2"><span class="text-accent">→</span><span>${richText(L(n))}</span></li>`).join("");
}
function renderRecognition() {
  $("#recGroups").innerHTML = PORTFOLIO_DATA.recognition.map(g => `
    <div>
      <h3 class="sub-title !text-[17px]"><i data-lucide="${iconName(g.icon)}" class="w-[18px] h-[18px] text-accent"></i>${esc(L(g.title))}<span class="font-mono text-[12px] text-muted font-normal">${g.items.length}</span></h3>
      <ul class="mt-4 divide-y divide-line/80">${g.items.map(i => {
        const doc = DOC_LINKS.recognition[i.title.en]; const d = doc && DOCS[doc];
        if (d) return `<li class="py-3"><a href="${U(d.file)}" target="_blank" rel="noopener noreferrer" class="grid grid-cols-[64px_1fr_auto] gap-3 items-center group">
          <span class="font-mono text-[12.5px] text-muted">${esc(state.lang === "th" && i.yearTh ? i.yearTh : i.year)}</span>
          <div class="min-w-0"><p class="text-[14.5px] font-medium leading-snug group-hover:text-accent">${esc(L(i.title))}</p><p class="text-[13px] text-muted mt-0.5">${esc(L(i.org))}</p><p class="mt-1 inline-flex items-center gap-1 text-[11.5px] font-mono text-accent"><i data-lucide="file-text" class="w-3 h-3"></i>${esc(t("type." + docType(doc)))} · PDF</p></div>
          <img src="${U(d.thumb)}" loading="lazy" alt="${esc(docTitle(doc))}" class="${d.landscape ? "w-20 h-14" : "w-12 h-16"} object-cover object-top rounded-md border border-line bg-white shadow-sm group-hover:border-accent transition">
        </a></li>`;
        const title = i.url ? `<a href="${U(i.url)}" target="_blank" rel="noopener noreferrer" class="link-u hover:text-accent">${esc(L(i.title))}</a>` : esc(L(i.title));
        return `<li class="py-3 grid grid-cols-[64px_1fr] gap-3">
          <span class="font-mono text-[12.5px] text-muted pt-0.5">${esc(state.lang === "th" && i.yearTh ? i.yearTh : i.year)}</span>
          <div><p class="text-[14.5px] font-medium leading-snug">${title}${i.url ? ` <i data-lucide="arrow-up-right" class="inline w-3.5 h-3.5 text-muted"></i>` : ""}</p><p class="text-[13px] text-muted mt-0.5">${esc(L(i.org))}</p></div>
        </li>`; }).join("")}</ul>
    </div>`).join("");
}
function renderEducation() {
  $("#education").innerHTML = PORTFOLIO_DATA.education.map(e => `
    <div class="mb-8">
      <p class="text-[12.5px] font-mono text-muted">${esc(e.when)}</p>
      <p class="font-semibold mt-0.5">${esc(L(e.school))}</p>
      <p class="text-[14px] text-muted mt-0.5">${esc(L(e.degree))}</p>
      ${e.terms.map(tm => `<details class="mt-3 group">
        <summary class="cursor-pointer text-[13.5px] text-accent select-none">${esc(L(tm.label))} · ${tm.courses.length}</summary>
        <ul class="mt-2 grid gap-1 text-[13px] text-ink/80 font-mono">${tm.courses.map(c => `<li>${esc(c)}</li>`).join("")}</ul>
      </details>`).join("")}
    </div>`).join("");
}

/* ---------- modal ---------- */
let lastFocus = null;
function openModal(html) {
  lastFocus = document.activeElement;
  $("#modalBody").innerHTML = html;
  $("#modal").classList.remove("hidden");
  document.body.classList.add("no-scroll");
  icons();
  $("#modal [data-close]:not(.modal-backdrop)").focus();
}
function closeModal() {
  $("#modal").classList.add("hidden");
  document.body.classList.remove("no-scroll");
  if (lastFocus) lastFocus.focus();
}
function modalShell({ media, kicker, title, sub, body, list, tags, actions, docs, gallery, repo, vids }) {
  docs = docs || [];
  return `
    ${media ? `<div class="h-48 sm:h-56 border-b border-line overflow-hidden rounded-t-2xl">${media}</div>` : ""}
    <div class="p-6 sm:p-8">
      <div class="flex flex-wrap items-center gap-2 text-[12.5px] font-mono text-muted">${kicker}</div>
      <h3 id="modalTitle" class="mt-2 text-xl sm:text-2xl font-bold leading-snug pr-8">${title}</h3>
      ${sub ? `<p class="mt-1 text-[14px] text-muted italic">${sub}</p>` : ""}
      ${body ? `<p class="mt-5 text-[15px] leading-relaxed text-ink/90">${body}</p>` : ""}
      ${docs.length ? `<h4 class="mt-6 section-label flex items-center gap-1.5"><i data-lucide="file-text" class="w-3.5 h-3.5"></i>${esc(t("theWork"))} · ${docs.length}</h4><div class="mt-1">${docGroups(docs, repo)}</div>` : ""}
      ${videoSection(vids)}
      ${mediaSection(gallery)}
      ${list && list.length ? `<h4 class="mt-6 section-label">${esc(t("highlights"))}</h4><ul class="mt-2 space-y-2 text-[14.5px]">${list.map(x => `<li class="flex gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-accent mt-1 shrink-0"></i><span>${esc(x)}</span></li>`).join("")}</ul>` : ""}
      ${tags && tags.length ? `<h4 class="mt-6 section-label">${esc(t("stack"))}</h4><div class="mt-2 flex flex-wrap gap-1.5">${tags.map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>` : ""}
      ${actions ? `<div class="mt-7 flex flex-wrap gap-2">${actions}</div>` : ""}
    </div>`;
}
function openResearch(id) {
  const r = PORTFOLIO_DATA.research.find(x => x.id === id); if (!r) return;
  const img = r.thumb && r.thumb.includes("/") ? r.thumb : "";
  openModal(modalShell({
    media: img ? `<img src="${U(img)}" class="w-full h-full object-cover" alt="">` : motifSVG(r.thumb),
    kicker: `${statusBadge(r.status)}<span>${esc(r.year)}</span>`,
    title: esc(L(r.title)), sub: esc(L(r.venue)), body: esc(L(r.abstract)), docs: docsFor("research", r.id), repo: r.code,
    list: L(r.highlights), tags: r.tags,
    actions: (r.code ? repoButton(r.code, t("viewGithub")) : "") +
      (r.bibtex ? `<button type="button" class="btn-outline" data-copy="${esc(r.id)}"><i data-lucide="quote" class="w-3.5 h-3.5"></i><span>${esc(t("copy"))} BibTeX</span></button>` : "")
  }));
}
function openProject(id) {
  const p = PORTFOLIO_DATA.projects.find(x => x.id === id); if (!p) return;
  openModal(modalShell({
    media: p.image ? `<div class="scifi w-full h-full"><img src="${U(p.image)}" class="w-full h-full object-cover" alt=""></div>` : motifSVG(p.motif),
    kicker: `<span class="text-accent">${esc(t("cat." + p.cat))}</span><span>· ${esc(p.year)}</span>`,
    title: esc(L(p.title)), body: esc(L(p.summary)), list: L(p.details), tags: p.tags, docs: docsFor("projects", p.id), gallery: mediaFor("projects", p.id), vids: videosFor("projects", p.id), repo: p.repo,
    actions: (p.repo ? repoButton(p.repo, t("viewGithub")) : `<span class="text-[12.5px] font-mono text-slate-400">${esc(t("noRepo"))}</span>`) +
      (p.demo ? `<a href="${U(p.demo)}" target="_blank" rel="noopener noreferrer" class="btn-outline"><i data-lucide="external-link" class="w-3.5 h-3.5"></i>${esc(t("liveDemo"))}</a>` : "")
  }));
}

function openComp(id) {
  const c = PORTFOLIO_DATA.competencies.find(x => x.id === id); if (!c) return;
  openModal(modalShell({
    kicker: `<span class="text-accent">${esc(c.code)}</span><span>· ${esc(t("ccat." + c.cat))}</span>`,
    title: esc(L(c.title)), sub: esc(L(c.project)), body: esc(L(c.evidence)), tags: c.skills, docs: docsFor("competencies", c.id), gallery: mediaFor("competencies", c.id), vids: videosFor("competencies", c.id), repo: (c.repos.find(r => !isPlaceholder(r.url)) || {}).url,
    actions: c.repos.map(r => repoButton(r.url, r.label)).join("")
  }));
}

/* ---------- lightbox ---------- */
function lbShow(i) {
  const G = state.gallery; if (!G.list.length) return;
  G.index = (i + G.list.length) % G.list.length;
  const g = G.list[G.index];
  $("#lbImg").src = safeUrl(g.src); $("#lbImg").alt = L(g.cap);
  $("#lbCap").textContent = `${L(g.cap)}  ·  ${G.index + 1} / ${G.list.length}`;
}
function lbOpen(i) { lastFocus = document.activeElement; lbShow(i); $("#lightbox").classList.remove("hidden"); document.body.classList.add("no-scroll"); $('#lightbox [data-lb="close"]').focus(); }
function lbClose() { $("#lightbox").classList.add("hidden"); document.body.classList.remove("no-scroll"); if (lastFocus) lastFocus.focus(); }

/* ---------- render all ---------- */
function renderAll() {
  applyStatic(); renderHero(); renderResearch(); renderProjects(); renderComps(); renderAthletics(); renderGallery(); renderTimeline(); renderNow(); renderRecognition(); renderEducation(); icons();
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("button, a, [data-open-project]");
  if (!el) return;

  if (el.matches(".lang-btn")) { state.lang = el.dataset.lang; try { localStorage.setItem("lang", state.lang); } catch {} renderAll(); return; }

  if (el.dataset.drawer) {
    const d = document.getElementById(el.dataset.drawer); const open = !d.classList.contains("open");
    d.classList.toggle("open", open); el.setAttribute("aria-expanded", open); return;
  }
  if (el.dataset.copy) {
    const r = PORTFOLIO_DATA.research.find(x => x.id === el.dataset.copy);
    const span = el.querySelector("span");
    navigator.clipboard?.writeText(r.bibtex).then(() => { if (span) { const old = span.textContent; span.textContent = t("copied"); setTimeout(() => span.textContent = old, 1400); } });
    return;
  }
  if (el.dataset.openResearch) { openResearch(el.dataset.openResearch); return; }
  if (el.dataset.openComp) { openComp(el.dataset.openComp); return; }
  if (el.dataset.anim) { const img = el.querySelector("img"); img.src = el.dataset.anim; el.removeAttribute("data-anim"); el.classList.add("playing"); return; }

  if (el.closest("#projectTabs") && el.dataset.cat) { state.projects.cat = el.dataset.cat; state.projects.shown = PAGE_SIZE.projects; renderProjects(); return; }
  if (el.closest("#compTabs") && el.dataset.cat) { state.comps.cat = el.dataset.cat; state.comps.shown = PAGE_SIZE.competencies; renderComps(); return; }
  if (el.closest("#galleryTabs") && el.dataset.cat) { state.gallery.cat = el.dataset.cat; renderGallery(); return; }

  if (el.id === "projectMore") { state.projects.shown += PAGE_SIZE.projects; renderProjects(); return; }
  if (el.id === "projectAll")  { state.projects.shown = Infinity; renderProjects(); return; }
  if (el.id === "compMore")    { state.comps.shown += PAGE_SIZE.competencies; renderComps(); return; }
  if (el.id === "compAll")     { state.comps.shown = Infinity; renderComps(); return; }

  if (el.dataset.lbOpen !== undefined) { lbOpen(+el.dataset.lbOpen); return; }
  if (el.dataset.lb === "close") { lbClose(); return; }
  if (el.dataset.lb === "prev")  { lbShow(state.gallery.index - 1); return; }
  if (el.dataset.lb === "next")  { lbShow(state.gallery.index + 1); return; }

  if (el.matches("a") && el.closest("[data-open-project]")) return; // links inside a card keep working
  if (el.dataset.openProject) { openProject(el.dataset.openProject); return; }

  if (el.id === "menuBtn") { const m = $("#mobileMenu"); const open = m.classList.toggle("hidden") === false; el.setAttribute("aria-expanded", open); return; }
  if (el.closest("#mobileMenu") && el.matches("a")) { $("#mobileMenu").classList.add("hidden"); $("#menuBtn").setAttribute("aria-expanded", false); }
});
$("#modal").addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
$("#lightbox").addEventListener("click", e => { if (e.target === e.currentTarget || e.target.tagName === "FIGURE") lbClose(); });

document.addEventListener("keydown", e => {
  if (!$("#lightbox").classList.contains("hidden")) {
    if (e.key === "Escape") lbClose(); else if (e.key === "ArrowLeft") lbShow(state.gallery.index - 1); else if (e.key === "ArrowRight") lbShow(state.gallery.index + 1);
    return;
  }
  if (!$("#modal").classList.contains("hidden") && e.key === "Escape") { closeModal(); return; }
  const card = e.target.closest && e.target.closest("[data-open-project]");
  if (card && e.target === card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(card.dataset.openProject); }
});

let debounce;
$("#projectSearch").addEventListener("input", e => { clearTimeout(debounce); debounce = setTimeout(() => { state.projects.q = e.target.value.trim(); state.projects.shown = PAGE_SIZE.projects; renderProjects(); }, 120); });
$("#compSearch").addEventListener("input", e => { clearTimeout(debounce); debounce = setTimeout(() => { state.comps.q = e.target.value.trim(); state.comps.shown = PAGE_SIZE.competencies; renderComps(); }, 120); });

/* Swap broken remote thumbnails (e.g. YouTube) for a local photo. No inline handlers: CSP blocks them. */
document.addEventListener("error", e => {
  const img = e.target;
  if (img && img.tagName === "IMG" && img.dataset.fallback) { img.src = img.dataset.fallback; delete img.dataset.fallback; }
}, true);

renderAll();
window.addEventListener("load", icons);
