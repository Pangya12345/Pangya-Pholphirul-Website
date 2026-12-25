"use strict";
/* =====================================================================
   PORTFOLIO_DATA — the single source of truth for the whole site.
   - Every visible text is { en: "...", th: "..." }.
   - "docs" lists document ids. The real files live in files/ and are
     registered in js/docs.js (generated). Titles are in DOC_META below.
   - Empty url ("") hides a link until you fill it in.
   ===================================================================== */
const GH = "https://github.com/Pangya12345/";

const PORTFOLIO_DATA = {

  /* ---------- Profile ---------- */
  profile: {
    links: [
      // Empty url = icon hidden. Add yours later, e.g. "mailto:you@example.com"
      { id: "email",    label: "Email",          url: "" },
      { id: "github",   label: "GitHub",         url: "https://github.com/Pangya12345" },
      // Add later, e.g. "https://www.linkedin.com/in/your-name"
      { id: "linkedin", label: "LinkedIn",       url: "" },
      // Add later, e.g. "https://scholar.google.com/citations?user=XXXX"
      { id: "scholar",  label: "Google Scholar", url: "" }
    ],
    cvUrl: "", // Add later: put your CV in this folder as cv.pdf and set cvUrl: "cv.pdf"
    bio: {
      en: [
        "I'm an engineer and researcher drawn to one question: <strong>how does a brain compute?</strong> I work where brain science meets computation, in <strong>computational neuroscience</strong> and <strong>neural computing</strong>. I build 3D brain models and biophysical simulations so neural circuits and brain states can be watched, poked and measured on a screen.",
        "My engineering foundation comes from <strong>CMKL University</strong>'s competency-based curriculum in Interdisciplinary AI & Computer Engineering, where every skill is proven with real projects. Before any of that, I grew up on the tennis court as a <strong>former Thailand National Junior Tennis Player</strong> and <strong>Thailand Junior National Champion</strong>. Tennis taught me discipline, grit and how to compete one point at a time, and I bring those habits to every experiment and every line of code."
      ],
      th: [
        "ผมเป็นวิศวกรและนักวิจัยที่หลงใหลในคำถามเดียว: <strong>สมองคำนวณได้อย่างไร?</strong> งานของผมอยู่ตรงจุดที่วิทยาศาสตร์สมองมาบรรจบกับการคำนวณ คือ <strong>ประสาทวิทยาศาสตร์เชิงคำนวณ</strong> และ <strong>การคำนวณเชิงประสาท</strong> ผมสร้างแบบจำลองสมองสามมิติและการจำลองเชิงชีวฟิสิกส์ เพื่อให้เราได้เห็น ทดลอง และวัดการทำงานของวงจรประสาทและสภาวะต่าง ๆ ของสมองได้บนหน้าจอ",
        "รากฐานด้านวิศวกรรมของผมมาจากหลักสูตรแบบอิงสมรรถนะด้านปัญญาประดิษฐ์และวิศวกรรมคอมพิวเตอร์แบบสหวิทยาการของ <strong>CMKL University</strong> ซึ่งทุกทักษะต้องพิสูจน์ด้วยผลงานจริง และก่อนหน้านั้น ผมเติบโตมาบนคอร์ตเทนนิสในฐานะ <strong>อดีตนักเทนนิสเยาวชนทีมชาติไทย</strong> และ <strong>แชมป์เยาวชนประเทศไทย</strong> เทนนิสสอนให้ผมมีวินัย ความอดทน และหัวใจนักสู้ที่เล่นทีละแต้ม ซึ่งผมนำมาใช้ในทุกการทดลองและทุกบรรทัดของโค้ด"
      ]
    },
    focus: [
      { icon: "brain",    en: "Computational Neuroscience",            th: "ประสาทวิทยาศาสตร์เชิงคำนวณ" },
      { icon: "cpu",      en: "Neural Computing",                      th: "การคำนวณเชิงประสาท" },
      { icon: "zap",      en: "Spiking Neural Networks",               th: "โครงข่ายประสาทแบบสไปก์ (SNN)" },
      { icon: "binary",   en: "Neural Coding",                         th: "การเข้ารหัสข้อมูลของระบบประสาท" },
      { icon: "sparkles", en: "Brain-Inspired AI",                     th: "AI ที่ได้แรงบันดาลใจจากสมอง" },
      { icon: "box",      en: "3D Brain Modeling & Simulation",        th: "แบบจำลองสมองสามมิติและการจำลอง" }
    ]
  },

  now: [
    { en: "Building <strong>Living Brain</strong>, a 3D brain simulation, toward whole-brain state models.", th: "กำลังพัฒนา <strong>Living Brain</strong> แบบจำลองสมองสามมิติ มุ่งสู่แบบจำลองสภาวะสมองทั้งระบบ" },
    { en: "Collecting data for a <strong>neuroeconomics</strong> study of temporal discounting.", th: "กำลังเก็บข้อมูลสำหรับงานวิจัย<strong>ประสาทเศรษฐศาสตร์</strong>เรื่องการลดค่าตามเวลา" },
    { en: "Year 1 at <strong>CMKL University</strong> (AICE), proving one competency at a time.", th: "นักศึกษาปี 1 ที่ <strong>CMKL University</strong> (AICE) พิสูจน์สมรรถนะทีละด้าน" }
  ],

  /* ---------- Research ----------
     status: "progress" | "preprint" | "published" | "report" | "planned"
     thumb: SVG motif name ("brain" | "econ" | "pca" | "snn")              */
  research: [
    {
      id: "brain-sim", status: "progress", year: "2026", thumb: "brain",
      title: { en: "Living Brain: 3D Brain Tractography & Biophysical Neural Simulation", th: "Living Brain: แผนที่เส้นใยประสาทสมองสามมิติและการจำลองระบบประสาทเชิงชีวฟิสิกส์" },
      venue: { en: "Independent research · interactive WebGL simulation", th: "งานวิจัยอิสระ · การจำลองแบบโต้ตอบได้ด้วย WebGL" },
      tags: ["LIF neurons", "DTI tractography", "Hebbian plasticity", "LFP", "Three.js"],
      abstract: {
        en: "A working, interactive model of a brain that runs in the browser. A translucent 3D cortex is filled with glowing white-matter fibre tracts in the style of diffusion-tensor (DTI) tractography, linking the cortex, thalamus and cerebellum. Inside it, a leaky integrate-and-fire (LIF) spiking network runs live. Action potentials travel along the fibres with length-dependent conduction delays and cable attenuation, and synapses change through Hebbian plasticity. Brain-state presets and physics sliders (drive current, membrane time constant, conduction velocity, inhibition) move the network between regimes such as rest and seizure-like synchrony. A live raster plot, local field potential (LFP) trace and power spectrum show the result as it happens.",
        th: "แบบจำลองสมองที่ทำงานได้จริงและโต้ตอบได้บนเบราว์เซอร์ เปลือกสมองสามมิติแบบโปร่งแสงถูกเติมด้วยเส้นใยเนื้อขาวที่เรืองแสงในสไตล์ภาพ DTI tractography เชื่อมโยงเปลือกสมอง ทาลามัส และสมองน้อย ภายในมีโครงข่ายนิวรอนแบบ Leaky Integrate-and-Fire (LIF) ทำงานแบบเรียลไทม์ ศักย์ไฟฟ้าเคลื่อนไหววิ่งไปตามเส้นใยพร้อมความหน่วงตามระยะทางและการลดทอนสัญญาณตามทฤษฎีเคเบิล และไซแนปส์ปรับความแรงด้วยกลไก Hebbian plasticity ผู้ใช้สามารถเลือกสภาวะสมองสำเร็จรูปหรือปรับพารามิเตอร์ทางฟิสิกส์ เพื่อพาโครงข่ายไปสู่สภาวะต่าง ๆ เช่น ภาวะพัก หรือการซิงโครไนซ์คล้ายอาการชัก แล้วดูผลผ่าน raster plot สัญญาณ LFP และสเปกตรัมกำลังได้ทันที"
      },
      highlights: {
        en: ["LIF dynamics: τ·dV/dt = −(V − V_rest) + R·I, spike at −55 mV, then reset", "Conduction delay = fibre length ÷ velocity, with exponential cable attenuation", "Hebbian learning (dw/dt = η·x_pre·x_post): neurons that fire together wire together", "Click the cortex to inject current and watch activity spread along the tracts", "GPU-friendly rendering: BufferGeometry, custom shaders, additive blending and bloom"],
        th: ["พลวัตแบบ LIF: τ·dV/dt = −(V − V_rest) + R·I ยิงสไปก์ที่ −55 mV แล้วรีเซ็ต", "ความหน่วงการนำสัญญาณ = ความยาวเส้นใย ÷ ความเร็ว พร้อมการลดทอนแบบเอ็กซ์โพเนนเชียล", "การเรียนรู้แบบ Hebbian: นิวรอนที่ยิงพร้อมกันจะเชื่อมกันแน่นขึ้น", "คลิกที่เปลือกสมองเพื่อฉีดกระแส แล้วดูกิจกรรมแพร่ไปตามเส้นใยประสาท", "เรนเดอร์ด้วย GPU อย่างมีประสิทธิภาพ: BufferGeometry, shader ที่เขียนเอง และ bloom"]
      },
      docs: [],
      code: GH + "3D-Brain-Tractography-Biophysical-Neural-Simulation",
      bibtex: "@misc{pholphirul2026livingbrain,\n  author       = {Pholphirul, Pangya},\n  title        = {Living Brain: 3D Brain Tractography and Biophysical Neural Simulation},\n  year         = {2026},\n  howpublished = {\\url{https://github.com/Pangya12345/3D-Brain-Tractography-Biophysical-Neural-Simulation}},\n  note         = {Interactive simulation, work in progress}\n}"
    },
    {
      id: "neuroecon", status: "progress", year: "2026", thumb: "econ",
      title: { en: "Neuroeconomics of Temporal Discounting in Thai E-Commerce", th: "ประสาทเศรษฐศาสตร์ของการลดค่าตามเวลาในอีคอมเมิร์ซไทย" },
      venue: { en: "Independent research · data collection stage", th: "งานวิจัยอิสระ · ขั้นเก็บข้อมูล" },
      tags: ["Neuroeconomics", "Intertemporal choice", "Python", "Playwright"],
      abstract: {
        en: "Why do people take a smaller reward now over a larger one later? Temporal discounting is one of the clearest windows into how the brain's valuation systems weigh time. This project studies it in the wild, through real consumer behaviour on Thailand's two largest marketplaces. The first stage is a reproducible data pipeline that collects about 30,000 product reviews from 2026, from Thailand-based shops on Shopee and Lazada, to look for signals of impatience and delay sensitivity, such as reactions to delivery time and flash-sale urgency.",
        th: "ทำไมคนเราถึงเลือกรางวัลเล็ก ๆ ตอนนี้ มากกว่ารางวัลที่ใหญ่กว่าในอนาคต? การลดค่าตามเวลาเป็นหน้าต่างที่ชัดเจนที่สุดบานหนึ่งที่ทำให้เห็นว่าระบบประเมินคุณค่าในสมองชั่งน้ำหนักเรื่องเวลาอย่างไร โปรเจกต์นี้ศึกษาจากพฤติกรรมผู้บริโภคจริงบนสองแพลตฟอร์มค้าออนไลน์ที่ใหญ่ที่สุดของไทย ขั้นแรกคือไปป์ไลน์เก็บข้อมูลที่ทำซ้ำได้ เพื่อรวบรวมรีวิวสินค้าปี 2026 ราว 30,000 รายการจากร้านค้าในไทยบน Shopee และ Lazada สำหรับค้นหาสัญญาณของความใจร้อนและความอ่อนไหวต่อการรอคอย"
      },
      highlights: {
        en: ["Collects Thailand-only shops and 2026 reviews; resumable and de-duplicated", "Captures the network responses the page already makes instead of calling private APIs", "Waits for a human whenever a login or captcha appears; login cookies are never committed", "Next: text features for delay sensitivity, then hyperbolic vs. exponential discounting models"],
        th: ["เก็บเฉพาะร้านค้าในไทยและรีวิวปี 2026 รันต่อได้และตัดข้อมูลซ้ำอัตโนมัติ", "ดักจับ network response ที่หน้าเว็บเรียกเอง แทนการยิง API ส่วนตัวโดยตรง", "หยุดรอให้คนจัดการเมื่อเจอหน้าล็อกอินหรือ captcha และไม่ commit คุกกี้", "ขั้นต่อไป: สกัดฟีเจอร์จากข้อความ แล้วเปรียบเทียบโมเดลการลดค่าแบบไฮเปอร์โบลิกกับเอ็กซ์โพเนนเชียล"]
      },
      docs: [],
      code: GH + "neuroeconomic-temporal-discounting-2026",
      bibtex: "@misc{pholphirul2026discounting,\n  author       = {Pholphirul, Pangya},\n  title        = {Neuroeconomics of Temporal Discounting in Thai E-Commerce},\n  year         = {2026},\n  howpublished = {\\url{https://github.com/Pangya12345/neuroeconomic-temporal-discounting-2026}},\n  note         = {Work in progress}\n}"
    },
    {
      id: "eigenface", status: "report", year: "2026", thumb: "pca",
      title: { en: "Eigenfaces: Low-Dimensional Face Representation with PCA", th: "Eigenfaces: การแทนภาพใบหน้าในมิติต่ำด้วย PCA" },
      venue: { en: "Technical report · CMKL MAT-208 Vector Spaces (team of 4)", th: "รายงานทางเทคนิค · วิชา MAT-208 Vector Spaces, CMKL (ทีม 4 คน)" },
      tags: ["PCA", "Linear algebra", "Computer vision", "Python"],
      abstract: {
        en: "A 100×100 grayscale face lives in a 10,000-dimensional space, yet real faces cluster on a much smaller subspace, much as the visual cortex is thought to encode faces efficiently. Following Sirovich & Kirby (1987) and Turk & Pentland (1991), we derive eigenfaces from the empirical covariance matrix, project faces onto the leading components, and recognise identities by distance in this compact feature space.",
        th: "ภาพใบหน้าขนาด 100×100 พิกเซลอยู่ในปริภูมิ 10,000 มิติ แต่ใบหน้าจริงกลับกระจุกตัวอยู่บนปริภูมิย่อยที่เล็กกว่ามาก คล้ายแนวคิดที่ว่าเปลือกสมองส่วนการมองเห็นเข้ารหัสใบหน้าอย่างประหยัด งานนี้อ้างอิง Sirovich & Kirby (1987) และ Turk & Pentland (1991) โดยหา eigenfaces จากเมทริกซ์ความแปรปรวนร่วม ฉายภาพใบหน้าลงบนองค์ประกอบหลัก แล้วจำแนกตัวบุคคลด้วยระยะทางในปริภูมิฟีเจอร์ขนาดกะทัดรัดนี้"
      },
      highlights: {
        en: ["Covariance → eigen-decomposition → top-k eigenfaces", "Reconstruction error vs. number of components", "Nearest-neighbour recognition in eigenface space"],
        th: ["เมทริกซ์ความแปรปรวนร่วม → การแยกค่าเฉพาะ → eigenfaces k ตัวแรก", "ความคลาดเคลื่อนในการสร้างภาพคืนเทียบกับจำนวนองค์ประกอบ", "การจำแนกใบหน้าด้วยเพื่อนบ้านใกล้สุดในปริภูมิ eigenface"]
      },
      docs: ["eigenface-report", "eigenface-slides"],
      code: GH + "AICE-MAT208-Vector-Spaces",
      bibtex: "@techreport{chaivorapongsa2026eigenface,\n  author      = {Chaivorapongsa, Thipok and Sombhongchaiyakul, Punnawat and Pholphirul, Pangya and Chomkoh, Phatadon},\n  title       = {Eigenface and Facial Recognition},\n  institution = {CMKL University},\n  type        = {MAT-208 Vector Spaces Report},\n  year        = {2026}\n}"
    },
    {
      id: "snn-agenda", status: "planned", year: "2027+", thumb: "snn",
      title: { en: "Toward Whole-Brain State Models: Spiking Networks Across Conditions", th: "สู่แบบจำลองสภาวะสมองทั้งระบบ: โครงข่ายประสาทแบบสไปก์ภายใต้สภาวะต่าง ๆ" },
      venue: { en: "Research direction · next chapter", th: "ทิศทางการวิจัย · บทต่อไป" },
      tags: ["Spiking neural networks", "Neural coding", "Brain states", "Neuromorphic"],
      abstract: {
        en: "Where the Living Brain project is heading: scaling the 3D simulation from illustrative regions to anatomically grounded connectomes, and asking how the same circuits produce different brain states (wakefulness, sleep, anaesthesia, seizure) as conditions change. Along the way: how information is encoded in spike timing, and which of those principles can make AI systems more efficient and brain-like.",
        th: "ทิศทางต่อไปของโปรเจกต์ Living Brain คือการขยายการจำลองสามมิติไปสู่คอนเนกโทมที่อิงกายวิภาคจริง และตั้งคำถามว่าวงจรเดียวกันสร้างสภาวะสมองที่ต่างกัน (ตื่น หลับ ภายใต้ยาสลบ หรือชัก) ได้อย่างไรเมื่อเงื่อนไขเปลี่ยนไป รวมถึงศึกษาว่าข้อมูลถูกเข้ารหัสในจังหวะเวลาของสไปก์อย่างไร และหลักการใดช่วยให้ AI มีประสิทธิภาพและใกล้เคียงสมองมากขึ้น"
      },
      highlights: {
        en: ["Anatomical connectivity from open tractography atlases", "Mean-field vs. spiking descriptions of brain-state transitions", "Temporal and population codes; links to neuromorphic hardware"],
        th: ["การเชื่อมต่อเชิงกายวิภาคจาก tractography atlas แบบเปิด", "เปรียบเทียบคำอธิบายแบบ mean-field กับแบบสไปก์", "รหัสเชิงเวลาและเชิงประชากร และฮาร์ดแวร์ neuromorphic"]
      },
      docs: [], code: "", bibtex: ""
    }
  ],

  /* ---------- Projects ----------
     cat: "neuro" | "ai" | "games" | "software" | "venture" | "design"
     docs: real work first; repo/demo are shown underneath.                  */
  projects: [
    { id: "brain-sim", cat: "neuro", year: "2026", motif: "brain",
      title: { en: "Living Brain: 3D Tractography & Neural Simulation", th: "Living Brain: แผนที่เส้นใยประสาทสามมิติและการจำลองนิวรอน" },
      summary: { en: "Interactive 3D brain with DTI-style fibre tracts and a live LIF spiking network: conduction delays, Hebbian plasticity, raster, LFP and spectrum.", th: "สมองสามมิติแบบโต้ตอบได้ พร้อมเส้นใยประสาทสไตล์ DTI และโครงข่ายนิวรอน LIF แบบเรียลไทม์" },
      details: { en: ["Single-file WebGL app built on Three.js with custom shaders and bloom.", "Brain-state presets and physics sliders, each tied to one number in the equations.", "A plain-language guide explains the physics for non-specialists."], th: ["เว็บแอป WebGL ไฟล์เดียว สร้างด้วย Three.js พร้อม shader ที่เขียนเอง", "มีสภาวะสมองสำเร็จรูปและแถบปรับค่าฟิสิกส์ที่ผูกกับสมการ", "มีคำอธิบายภาษาง่ายสำหรับผู้ที่ไม่ใช่ผู้เชี่ยวชาญ"] },
      tags: ["Three.js", "WebGL", "LIF", "JavaScript"], docs: [], repo: GH + "3D-Brain-Tractography-Biophysical-Neural-Simulation", demo: "" },

    { id: "neuroecon", cat: "neuro", year: "2026", motif: "econ",
      title: { en: "Temporal Discounting Data Pipeline", th: "ไปป์ไลน์ข้อมูลสำหรับศึกษา Temporal Discounting" },
      summary: { en: "Resumable Playwright scrapers collecting ~30k 2026 reviews from Thai Shopee and Lazada shops for a neuroeconomics study.", th: "ตัวเก็บข้อมูลด้วย Playwright ที่รันต่อได้ เก็บรีวิวปี 2026 ราว 3 หมื่นรายการจาก Shopee และ Lazada สำหรับงานวิจัยประสาทเศรษฐศาสตร์" },
      details: { en: ["Intercepts the page's own network responses, with an HTML fallback.", "De-duplicates reviews, skips products already collected, writes CSV after every page."], th: ["ดักจับ network response ของหน้าเว็บเอง และอ่านจาก HTML เป็นแผนสำรอง", "ตัดรีวิวซ้ำ ข้ามสินค้าที่เก็บแล้ว และบันทึก CSV ทุกหน้า"] },
      tags: ["Python", "Playwright", "Data"], docs: [], repo: GH + "neuroeconomic-temporal-discounting-2026", demo: "" },

    { id: "eigenface", cat: "ai", year: "2026",
      title: { en: "Eigenface Facial Recognition", th: "ระบบจดจำใบหน้าด้วย Eigenface" },
      summary: { en: "PCA-based face recognition: eigen-decomposition of the face covariance matrix and nearest-neighbour matching in eigenface space.", th: "การจดจำใบหน้าด้วย PCA: แยกค่าเฉพาะของเมทริกซ์ความแปรปรวนร่วม แล้วจับคู่ด้วยเพื่อนบ้านใกล้สุด" },
      details: { en: ["Team project for MAT-208 Vector Spaces, with a written report and presentation.", "How many components are needed to reconstruct and recognise a face?"], th: ["โปรเจกต์ทีมในวิชา MAT-208 พร้อมรายงานและการนำเสนอ", "ต้องใช้องค์ประกอบหลักกี่ตัวจึงจะจดจำใบหน้าได้?"] },
      tags: ["Python", "NumPy", "PCA"], docs: ["eigenface-report", "eigenface-slides"], repo: GH + "AICE-MAT208-Vector-Spaces", demo: "" },

    { id: "kmeans", cat: "ai", year: "2026",
      title: { en: "Customer Segmentation with K-Means", th: "การแบ่งกลุ่มลูกค้าด้วย K-Means" },
      summary: { en: "Three clustering experiments on mall-customer data: income vs. spending, then adding age and gender, with the elbow method and PCA projections.", th: "การทดลองจัดกลุ่ม 3 ชุดกับข้อมูลลูกค้าห้าง พร้อม elbow method และการฉายภาพด้วย PCA" },
      details: { en: ["Feature scaling and searching for the best k.", "2D PCA visualisations of multi-feature clusters."], th: ["ปรับสเกลฟีเจอร์และค้นหาค่า k ที่เหมาะสม", "แสดงผลกลุ่มหลายฟีเจอร์ด้วย PCA สองมิติ"] },
      tags: ["scikit-learn", "pandas", "Clustering"], docs: ["kmeans-report"], repo: GH + "AICE-AIC201-Supervised-Learning-and-Unsupervised-Learning", demo: "" },

    { id: "classic-ml", cat: "ai", year: "2026",
      title: { en: "KNN Income Model & Iris Decision Tree", th: "โมเดลรายได้ด้วย KNN และต้นไม้ตัดสินใจ Iris" },
      summary: { en: "Reading confusion matrices for a KNN income classifier and building an interpretable decision tree on Iris.", th: "ตีความ confusion matrix ของตัวจำแนกรายได้ด้วย KNN และสร้างต้นไม้ตัดสินใจที่อธิบายได้" },
      details: { en: ["Precision, recall and the cost of each error type."], th: ["Precision, recall และต้นทุนของความผิดพลาดแต่ละแบบ"] },
      tags: ["KNN", "Decision Tree", "Evaluation"], docs: ["knn-income", "iris-tree"], repo: GH + "AICE-AIC201-Supervised-Learning-and-Unsupervised-Learning", demo: "" },

    { id: "ridge", cat: "ai", year: "2026",
      title: { en: "The Zen Master: Least Squares & Ridge", th: "The Zen Master: กำลังสองน้อยสุดและ Ridge" },
      summary: { en: "Fits noisy samples of a hidden sine path, showing overfitting with high-degree polynomials and how ridge regularisation tames it.", th: "ฟิตข้อมูลที่มีสัญญาณรบกวนจากเส้นทางไซน์ แสดงการ overfit และวิธีที่ ridge ช่วยควบคุม" },
      details: { en: ["Reproducible experiment with personal parameters and a fixed seed.", "Normal equations, bias–variance trade-off and λ sweeps."], th: ["การทดลองที่ทำซ้ำได้ด้วย seed คงที่", "สมการปกติ bias–variance และการไล่ค่า λ"] },
      tags: ["NumPy", "Regression"], docs: ["zen-master"], repo: GH + "AICE-MAT210-Linear-Systems", demo: "" },

    { id: "svd", cat: "ai", year: "2026", motif: "matrix",
      title: { en: "Image Compression with SVD", th: "การบีบอัดภาพด้วย SVD" },
      summary: { en: "Splits a photo into rank-1 layers per colour channel and keeps only the top k, trading file size against quality.", th: "แยกภาพออกเป็นชั้น rank-1 ในแต่ละช่องสี แล้วเก็บไว้เพียง k ชั้นแรก" },
      details: { en: ["Beginner-friendly notebook: pixels → matrices → singular values."], th: ["โน้ตบุ๊กอธิบายเข้าใจง่าย: พิกเซล → เมทริกซ์ → ค่าเอกฐาน"] },
      tags: ["NumPy", "Jupyter"], docs: [], repo: GH + "AICE-MAT209-Matrices", demo: "" },

    { id: "sec101", cat: "ai", year: "2026",
      title: { en: "Customer Transaction Data Integration", th: "การบูรณาการข้อมูลธุรกรรมลูกค้า" },
      summary: { en: "Merges two transaction sources with pandas: common keys, join types and integration conflicts, with a decision log.", th: "รวมข้อมูลธุรกรรมสองแหล่งด้วย pandas พร้อมบันทึกการตัดสินใจ" },
      details: { en: ["Sanity checks, outer joins, missing values and conflict resolution."], th: ["ตรวจความสมบูรณ์ outer join ค่าที่หายไป และการแก้ข้อขัดแย้ง"] },
      tags: ["pandas", "Data cleaning"], docs: ["sec101-decision-log"], repo: GH + "SEC-101-Assessment", demo: "" },

    { id: "haggle", cat: "ai", year: "2026", motif: "chat",
      title: { en: "Haggle Market (ตลาดต่อราคา)", th: "ตลาดต่อราคา (Haggle Market)" },
      summary: { en: "Pixel-art bargaining game: haggle over mangoes with an AI market vendor who replies to what you actually say, in English or Thai, by text or voice.", th: "เกมต่อราคาแนวพิกเซลอาร์ต ต่อราคามะม่วงกับแม่ค้า AI ที่ตอบตามสิ่งที่ผู้เล่นพูดจริง ๆ ทั้งไทยและอังกฤษ" },
      details: { en: ["Node.js backend calling Gemini or Claude, with a parallel fallback model.", "Rule engine with a secret floor price, plus an offline scripted mode."], th: ["Backend ด้วย Node.js เรียก Gemini หรือ Claude พร้อมโมเดลสำรอง", "ระบบกติกาที่มีราคาต่ำสุดแบบลับ และโหมดออฟไลน์"] },
      tags: ["Node.js", "LLM", "Canvas"], docs: [], repo: GH + "Haggle-Market", demo: "https://haggle-market.vercel.app" },

    { id: "chibi-clash", cat: "games", year: "2026", image: "images/projects/chibi-clash.jpg",
      title: { en: "Chibi Clash", th: "Chibi Clash" },
      summary: { en: "PvP fighting game where ultimate moves are triggered by sitting upright and gesturing at a webcam, turning good posture into a game mechanic.", th: "เกมต่อสู้ PvP ที่ท่าไม้ตายทำงานเมื่อผู้เล่นนั่งหลังตรงและทำท่าทางหน้าเว็บแคม" },
      details: { en: ["Team studio project at CMKL (URD), built in Unity with online multiplayer.", "Keyboard alternative for players without a webcam; all video is processed locally."], th: ["โปรเจกต์สตูดิโอแบบทีมที่ CMKL สร้างด้วย Unity พร้อมโหมดออนไลน์", "มีปุ่มคีย์บอร์ดทดแทนสำหรับผู้ไม่มีเว็บแคม และประมวลผลวิดีโอในเครื่อง"] },
      tags: ["Unity", "Networking", "Pose tracking", "Team"],
      docs: ["urd-final-report", "urd-pitch", "urd-game-slides", "urd-poster", "urd-character-profiles", "urd-map-design", "urd-network-slides"],
      repo: "https://github.com/EurekaorWhatever/ChibiSmashUnity", demo: "" },

    { id: "furious-fuel", cat: "games", year: "2026", motif: "hand",
      title: { en: "FURIOUS FUEL", th: "FURIOUS FUEL" },
      summary: { en: "3D slingshot game played with bare hands in front of a webcam: aim with an open hand, fist to lock, pull back for power, release to fire.", th: "เกมหนังสติ๊กสามมิติที่เล่นด้วยมือเปล่าหน้าเว็บแคม" },
      details: { en: ["Unity 6 (URP); four levels and five birds with unique powers.", "MediaPipe hand tracking runs in the browser; no video leaves the device.", "16 languages; WebGL build deployed by GitHub Actions."], th: ["Unity 6 (URP) มี 4 ด่าน และนก 5 ตัว", "ติดตามมือด้วย MediaPipe ในเบราว์เซอร์", "รองรับ 16 ภาษา deploy ผ่าน GitHub Actions"] },
      tags: ["Unity", "C#", "MediaPipe"], docs: [], repo: GH + "FURIOUS-FUEL", demo: "https://pangya12345.github.io/FURIOUS-FUEL/" },

    { id: "chart-ends", cat: "games", year: "2026", image: "images/projects/where-the-chart-ends.jpg",
      title: { en: "Where the Chart Ends", th: "Where the Chart Ends" },
      summary: { en: "Lovecraftian bullet-hell roguelike from Necronomi Game Jam 2026. You are a cartographer whose paintbrush summons the horrors you must fight.", th: "เกม bullet-hell roguelike แนว Lovecraft จาก Necronomi Game Jam 2026" },
      details: { en: ["\u201cYour weapon is the thing that's killing you\u201d: painting is both weapon and curse.", "Built with Phaser 4 and Vite."], th: ["\u201cอาวุธของคุณคือสิ่งที่กำลังฆ่าคุณ\u201d", "สร้างด้วย Phaser 4 และ Vite"] },
      tags: ["Phaser 4", "Vite", "Game jam"], docs: ["chart-ends-slides", "cert-gamejam"], repo: GH + "Where-the-Chart-Ends", demo: "" },

    { id: "door-house", cat: "games", year: "2026", image: "images/projects/door-house.jpg",
      title: { en: "Door House Escape", th: "Door House Escape" },
      summary: { en: "Pixel-art horror escape: find each floor's key before the 30-second timer runs out, while dodging ghosts and a laser-firing boss.", th: "เกมหนีออกจากบ้านผีพิกเซลอาร์ต หากุญแจให้ได้ก่อนเวลาหมด" },
      details: { en: ["Vanilla JavaScript and Canvas 2D, with on-screen D-pad for mobile."], th: ["JavaScript ล้วนกับ Canvas 2D มีปุ่ม D-pad บนมือถือ"] },
      tags: ["JavaScript", "Canvas"], docs: [], repo: GH + "Doll-House", demo: "" },

    { id: "phaser-falling", cat: "games", year: "2026", motif: "game",
      title: { en: "Phaser 4 Falling Objects Game", th: "เกมรับของตกด้วย Phaser 4" },
      summary: { en: "Arcade catch-the-falling-objects game on the Phaser 4 engine, with scenes, a sprite sheet and a deployment bundle script.", th: "เกมอาร์เคดรับของตก สร้างด้วย Phaser 4" },
      details: { en: ["Scene-based architecture, no build tools needed."], th: ["สถาปัตยกรรมแบบแบ่งฉาก ไม่ต้องใช้ build tool"] },
      tags: ["Phaser 4", "JavaScript"], docs: [], repo: GH + "Phazer-4-falling-objects-game", demo: "" },

    { id: "chibi-venture", cat: "venture", year: "2026",
      title: { en: "Chibi Clash: Venture Design", th: "Chibi Clash: การออกแบบธุรกิจ" },
      summary: { en: "Turning a game into a business: frustration audit, end-user profile, TAM, competitive landscape, spec, assumptions and unit economics.", th: "เปลี่ยนเกมให้เป็นธุรกิจ: ปัญหา ผู้ใช้ TAM คู่แข่ง สเปก สมมติฐาน และเศรษฐศาสตร์ต่อหน่วย" },
      details: { en: ["Disciplined-entrepreneurship framework, step by step (ENI-100).", "Executive summary and live pitches for COM-104."], th: ["กรอบ disciplined entrepreneurship ทีละขั้น (ENI-100)", "บทสรุปผู้บริหารและการพิตช์ (COM-104)"] },
      tags: ["Venture design", "TAM", "Pitching"],
      docs: ["chibi-executive-summary", "eni100-business-model", "eni100-end-user-profile", "eni100-competition", "eni100-tam", "eni100-coca"], repo: "", demo: "" },

    { id: "winsight", cat: "venture", year: "2026",
      title: { en: "Winsight: AI Coach for Tennis Players", th: "Winsight: โค้ช AI สำหรับนักเทนนิส" },
      summary: { en: "AI Unicorn Launchpad venture: personalised warm-up, nutrition and readiness guidance for competitive juniors, amateurs and academies.", th: "ไอเดียธุรกิจจากค่าย AI Unicorn Launchpad: คำแนะนำการวอร์มอัปและโภชนาการเฉพาะตัวสำหรับนักเทนนิส" },
      details: { en: ["\u201cWe use insight to make you win.\u201d Born from my own years as a competitive junior."], th: ["\u201cWe use insight to make you win\u201d เกิดจากประสบการณ์จริงในฐานะนักกีฬาเยาวชน"] },
      tags: ["Sports tech", "Pitch"], docs: ["winsight-slides", "cert-unicorn"], repo: "", demo: "" },

    { id: "brainogic", cat: "venture", year: "2026",
      title: { en: "Brainogic", th: "Brainogic" },
      summary: { en: "AICE Warp 2026 project helping 16–18-year-olds (and their parents) use fast-changing AI tools the right way.", th: "โปรเจกต์จากค่าย AICE Warp 2026 ช่วยวัยรุ่นและผู้ปกครองใช้ AI อย่างถูกวิธี" },
      details: { en: ["Problem framing, target users and solution pitch."], th: ["การกำหนดปัญหา กลุ่มผู้ใช้ และการพิตช์"] },
      tags: ["EdTech", "Pitch"], docs: ["brainogic-slides", "cert-aice-warp"], repo: "", demo: "" },

    { id: "animation", cat: "design", year: "2026",
      title: { en: "The Last Thing I Give You (AI Animation)", th: "The Last Thing I Give You (แอนิเมชันด้วย AI)" },
      summary: { en: "Short film about a robot spending its last moments with the boy it raised, made in anime, rubber-hose and vintage styles.", th: "หนังสั้นเรื่องหุ่นยนต์กับเด็กชายที่มันเลี้ยงดูมา ทำออกมา 3 สไตล์" },
      details: { en: ["Theme: running out of time. Multi-agent AI workflow (team of 3)."], th: ["ธีม: เวลาที่กำลังหมดลง ใช้ AI หลายเอเจนต์ (ทีม 3 คน)"] },
      tags: ["Generative AI", "Animation"], docs: ["animation-slides", "cert-animation"], repo: "", demo: "" },

    { id: "a11y", cat: "design", year: "2026",
      title: { en: "YouTube Shorts Accessibility Audit", th: "การตรวจสอบการเข้าถึงได้ของ YouTube Shorts" },
      summary: { en: "WCAG audit with keyboard-only testing, NVDA, captions and 200% zoom, then a ranked plan of universal-design fixes and a pitch.", th: "ตรวจสอบตาม WCAG ด้วยคีย์บอร์ด NVDA คำบรรยาย และการซูม แล้วจัดทำแผนปรับปรุงและการพิตช์" },
      details: { en: ["Claims only what was actually tested.", "Each intervention has resources, a timeline and a justification."], th: ["ระบุเฉพาะสิ่งที่ทดสอบจริง", "ทุกข้อเสนอมีทรัพยากร ระยะเวลา และเหตุผล"] },
      tags: ["WCAG", "UX"], docs: ["hcd501-audit", "hcd501-interventions", "hcd501-ud-pitch"], repo: "", demo: "" },

    { id: "cs50p", cat: "software", year: "2026",
      title: { en: "CS50P & CityWeather", th: "CS50P และ CityWeather" },
      summary: { en: "All nine problem sets of CS50's Python course plus CityWeather, a tested CLI for live weather from the OpenWeatherMap API.", th: "ทำโจทย์ CS50P ครบ 9 ชุด พร้อมโปรเจกต์จบ CityWeather" },
      details: { en: ["Unit tests with pytest; regex, file I/O, OOP and libraries."], th: ["ทดสอบด้วย pytest, regex, ไฟล์, OOP"] },
      tags: ["Python", "pytest", "REST API"], docs: ["cert-cs50p"], repo: GH + "CS50-Python", demo: "https://youtu.be/Dl2Vm-LoVLI" },

    { id: "udemy100", cat: "software", year: "2026", motif: "terminal",
      title: { en: "100 Days of Code (Python)", th: "100 Days of Code (Python)" },
      summary: { en: "Daily Python builds: physics calculators, Blackjack, a quiz engine, a coffee machine, OOP drills and turtle graphics.", th: "ฝึกเขียน Python ทุกวัน: เครื่องคำนวณฟิสิกส์ Blackjack ควิซ และอื่น ๆ" },
      details: { en: ["A habit of shipping something small every day."], th: ["สร้างนิสัยส่งมอบผลงานทุกวัน"] },
      tags: ["Python", "OOP"], docs: [], repo: GH + "Udemy-100-Days-of-Code", demo: "" },

    { id: "coding-practice", cat: "software", year: "2026", motif: "terminal",
      title: { en: "Coding Practice (C)", th: "ฝึกเขียนโปรแกรมภาษา C" },
      summary: { en: "A sandbox for C fundamentals: compiling, memory and the basics underneath higher-level languages.", th: "พื้นที่ทดลองพื้นฐานภาษา C" },
      details: { en: ["Where systems thinking starts."], th: ["จุดเริ่มต้นของการคิดเชิงระบบ"] },
      tags: ["C"], docs: [], repo: GH + "Coding-Practice", demo: "" }
  ],

  /* ---------- CMKL courses ----------
     group: "math" | "ai" | "comm" | "venture" | "design" | "studio" | "camp" */
  courses: [
    { id: "mat208", group: "math", code: "MAT-208", title: { en: "Vector Spaces", th: "ปริภูมิเวกเตอร์" },
      evidence: { en: "Applied basis, projection and eigen-decomposition to build a PCA face-recognition pipeline.", th: "ประยุกต์ฐานหลัก การฉาย และการแยกค่าเฉพาะ เพื่อสร้างระบบจดจำใบหน้าด้วย PCA" },
      skills: ["Eigenvectors", "PCA", "Projection"], docs: ["eigenface-report", "eigenface-slides", "mat208-assessment", "mat208-hw1"], repos: [GH + "AICE-MAT208-Vector-Spaces"] },
    { id: "mat209", group: "math", code: "MAT-209", title: { en: "Matrices", th: "เมทริกซ์" },
      evidence: { en: "Matrix operations, decompositions and low-rank approximation, with each assessment compared against AI-generated solutions.", th: "การดำเนินการเมทริกซ์ การแยกตัวประกอบ และการประมาณแรงก์ต่ำ พร้อมเปรียบเทียบกับคำตอบจาก AI" },
      skills: ["SVD", "Low-rank", "NumPy"], docs: ["mat209-assessment1", "mat209-assessment1-ai", "mat209-assessment2", "mat209-assessment2-ai", "mat209-hw2", "mat209-hw3", "mat209-hw4"], repos: [GH + "AICE-MAT209-Matrices"] },
    { id: "mat210", group: "math", code: "MAT-210", title: { en: "Linear Systems", th: "ระบบเชิงเส้น" },
      evidence: { en: "Solved overdetermined systems with the normal equations and regularised them with ridge.", th: "แก้ระบบสมการด้วยสมการปกติ และควบคุมด้วย ridge regularization" },
      skills: ["Least squares", "Ridge"], docs: ["zen-master", "mat210-assessment1"], repos: [GH + "AICE-MAT210-Linear-Systems"] },
    { id: "mat100", group: "math", code: "MAT-100", title: { en: "Differential Calculus", th: "แคลคูลัสเชิงอนุพันธ์" },
      evidence: { en: "Limits, derivatives and rates of change: the language behind neuron membrane dynamics.", th: "ลิมิต อนุพันธ์ และอัตราการเปลี่ยนแปลง ภาษาเบื้องหลังพลวัตของเซลล์ประสาท" },
      skills: ["Derivatives", "Limits"], docs: [], repos: [] },
    { id: "mat103", group: "math", code: "MAT-103", title: { en: "Integral Calculus", th: "แคลคูลัสเชิงปริพันธ์" },
      evidence: { en: "Integration and accumulation: the basis for integrate-and-fire models.", th: "การอินทิเกรตและการสะสม พื้นฐานของแบบจำลอง integrate-and-fire" },
      skills: ["Integration"], docs: [], repos: [] },
    { id: "mat104", group: "math", code: "MAT-104", title: { en: "Introduction to Optimization", th: "การหาค่าเหมาะที่สุดเบื้องต้น" },
      evidence: { en: "Cost surfaces, gradients and descent: the engine of machine learning.", th: "พื้นผิวต้นทุน เกรเดียนต์ และการลดเกรเดียนต์ กลไกหลักของแมชชีนเลิร์นนิง" },
      skills: ["Gradient descent"], docs: [], repos: [] },

    { id: "aic201", group: "ai", code: "AIC-201", title: { en: "Supervised & Unsupervised Learning", th: "การเรียนรู้แบบมีผู้สอนและไม่มีผู้สอน" },
      evidence: { en: "Built, evaluated and interpreted clustering and classification models end to end.", th: "สร้าง ประเมิน และตีความโมเดลการจัดกลุ่มและการจำแนกครบกระบวนการ" },
      skills: ["K-Means", "KNN", "Decision Trees"], docs: ["kmeans-report", "knn-income", "iris-tree", "aic201-mindmap"], repos: [GH + "AICE-AIC201-Supervised-Learning-and-Unsupervised-Learning"] },
    { id: "sec101", group: "ai", code: "AIC-SEC101", title: { en: "Data & Information Fundamentals", th: "พื้นฐานข้อมูลและสารสนเทศ" },
      evidence: { en: "Integrated messy multi-source data and justified every cleaning decision.", th: "รวมข้อมูลหลายแหล่งพร้อมให้เหตุผลทุกการตัดสินใจ" },
      skills: ["pandas", "Joins", "Data quality"], docs: ["sec101-decision-log"], repos: [GH + "SEC-101-Assessment", GH + "AIC-SEC101-Data-and-Information-Fundamentals"] },
    { id: "aic101", group: "ai", code: "AIC-101", title: { en: "Introduction to Artificial Intelligence", th: "ปัญญาประดิษฐ์เบื้องต้น" },
      evidence: { en: "Essay on the implications of artificial general intelligence for national and international security.", th: "เรียงความเรื่องผลกระทบของ AGI ต่อความมั่นคงระดับชาติและนานาชาติ" },
      skills: ["AI concepts", "Writing"], docs: ["aic101-essays"], repos: [] },

    { id: "com100", group: "comm", code: "COM-100", title: { en: "Writing Foundation", th: "พื้นฐานการเขียน" },
      evidence: { en: "Structured technical writing: exercises, an outline, a problem statement and a project work breakdown.", th: "การเขียนเชิงเทคนิคอย่างเป็นระบบ: แบบฝึก โครงร่าง ประโยคปัญหา และการแตกงาน" },
      skills: ["Technical writing", "Planning"], docs: ["com100-exercise1", "com100-outline", "com100-problem-statement", "com100-work-breakdown"], repos: [] },
    { id: "com104", group: "comm", code: "COM-104", title: { en: "Fundraising & Pitching", th: "การระดมทุนและการพิตช์" },
      evidence: { en: "Chibi Clash executive summary, first pitch and impromptu pitch (pitch videos to be added).", th: "บทสรุปผู้บริหาร Chibi Clash การพิตช์ครั้งแรก และการพิตช์แบบฉับพลัน (วิดีโอจะเพิ่มภายหลัง)" },
      skills: ["Pitching", "Storytelling"], docs: ["chibi-executive-summary"], repos: [] },

    { id: "eni100", group: "venture", code: "ENI-100", title: { en: "New Venture Design", th: "การออกแบบธุรกิจใหม่" },
      evidence: { en: "Took Chibi Clash from frustration audit to unit economics with disciplined entrepreneurship.", th: "พา Chibi Clash ตั้งแต่การสำรวจปัญหาไปจนถึงเศรษฐศาสตร์ต่อหน่วย" },
      skills: ["TAM", "Segmentation", "Unit economics"], docs: ["eni100-frustration-audit", "eni100-end-user-profile", "eni100-journey", "eni100-competition", "eni100-tam", "eni100-spec", "eni100-coca", "eni100-business-model"], repos: [] },

    { id: "hcd501", group: "design", code: "HCD-501", title: { en: "Accessibility & Universal Design", th: "การเข้าถึงได้และการออกแบบเพื่อทุกคน" },
      evidence: { en: "Tested YouTube Shorts with keyboard and NVDA against WCAG, then ranked fixes by impact and pitched them.", th: "ทดสอบ YouTube Shorts ด้วยคีย์บอร์ดและ NVDA ตาม WCAG แล้วจัดลำดับการแก้ไขและนำเสนอ" },
      skills: ["WCAG", "Screen readers", "Universal design"], docs: ["hcd501-audit", "hcd501-interventions", "hcd501-ud-pitch"], repos: [] },

    { id: "urd", group: "studio", code: "URD-101/201", title: { en: "Studio Project: Chibi Clash", th: "โปรเจกต์สตูดิโอ: Chibi Clash" },
      evidence: { en: "A full semester shipping a multiplayer Unity game as a team: proposal, progress report, final report, design sheets, network engineering and pitches.", th: "หนึ่งภาคการศึกษาเต็มในการพัฒนาเกม Unity แบบผู้เล่นหลายคนร่วมกับทีม: ข้อเสนอโครงการ รายงาน งานออกแบบ วิศวกรรมเครือข่าย และการพิตช์" },
      skills: ["Unity", "Networking", "Game design", "Teamwork"],
      docs: ["urd-final-report", "urd-proposal", "urd-midterm", "urd-pitch", "urd-game-slides", "urd-poster", "urd-game-doc", "urd-technical", "urd-network-slides", "urd-network-info", "urd-network-doc", "urd-map-design", "urd-character-profiles", "urd-character-movesets", "urd-backup-slides"],
      repos: ["https://github.com/EurekaorWhatever/ChibiSmashUnity"] },

    { id: "gamejam", group: "camp", code: "Game Jam 2026", title: { en: "Necronomi Game Jam 2026", th: "Necronomi Game Jam 2026" },
      evidence: { en: "Designed and built a complete game under jam time pressure.", th: "ออกแบบและสร้างเกมที่สมบูรณ์ภายใต้เวลาจำกัด" },
      skills: ["Phaser 4", "Game design"], docs: ["chart-ends-slides", "cert-gamejam"], repos: [GH + "Where-the-Chart-Ends"] },
    { id: "warp", group: "camp", code: "AICE Warp 2026", title: { en: "AICE Warp 2026", th: "AICE Warp 2026" },
      evidence: { en: "Brainogic: problem discovery and solution pitch.", th: "Brainogic: ค้นหาปัญหาและพิตช์แนวทางแก้ไข" },
      skills: ["Ideation", "Pitching"], docs: ["brainogic-slides", "cert-aice-warp"], repos: [] },
    { id: "unicorn", group: "camp", code: "AI Unicorn Launchpad", title: { en: "AI Unicorn Launchpad", th: "AI Unicorn Launchpad" },
      evidence: { en: "Winsight: turned lived athletic experience into an AI product concept.", th: "Winsight: เปลี่ยนประสบการณ์นักกีฬาเป็นแนวคิดผลิตภัณฑ์ AI" },
      skills: ["Product", "Sports tech"], docs: ["winsight-slides", "cert-unicorn"], repos: [] },
    { id: "animation", group: "camp", code: "AI Animation", title: { en: "AI Animation Challenge", th: "AI Animation Challenge" },
      evidence: { en: "Coordinated several AI tools into one storytelling pipeline.", th: "ประสานเครื่องมือ AI หลายตัวเป็นกระบวนการเล่าเรื่องเดียว" },
      skills: ["Generative AI", "Storyboarding"], docs: ["animation-slides", "cert-animation"], repos: [] }
  ],

  /* ---------- Certificates (document ids) ---------- */
  certificates: [
    { doc: "cert-cs50p",     org: { en: "CS50, Harvard · 2026", th: "CS50, Harvard · 2026" } },
    { doc: "cert-aice-warp", org: { en: "CMKL University · 2026", th: "CMKL University · 2026" } },
    { doc: "cert-unicorn",   org: { en: "AI Unicorn Launchpad · 2026", th: "AI Unicorn Launchpad · 2026" } },
    { doc: "cert-animation", org: { en: "M2 Academy · 2026", th: "M2 Academy · 2026" } },
    { doc: "cert-gamejam",   org: { en: "CMKL AI Ascend · 2026", th: "CMKL AI Ascend · 2026" } }
  ],

  honours: [
    { icon: "trophy", title: { en: "Boys' Doubles U14 Champion, Royal Trophy", th: "แชมป์ชายคู่ อายุไม่เกิน 14 ปี ถ้วยพระราชทาน" }, detail: { en: "60th Thailand Junior Tennis Championships", th: "การแข่งขันเทนนิสเยาวชนชิงแชมป์ประเทศไทย ครั้งที่ 60" }, url: "https://youtu.be/S6K87kpeGjs?si=ZO2KQLwoeXCwKF8W" },
    { icon: "medal",  title: { en: "Thailand Junior National Champion", th: "แชมป์เยาวชนประเทศไทย" }, detail: { en: "National junior tennis title", th: "ตำแหน่งแชมป์เทนนิสระดับประเทศรุ่นเยาวชน" } },
    { icon: "flag",   title: { en: "Thailand National Junior Tennis Team", th: "นักเทนนิสเยาวชนทีมชาติไทย" }, detail: { en: "Lawn Tennis Association of Thailand", th: "สมาคมกีฬาลอนเทนนิสแห่งประเทศไทย" }, url: "https://share.google/QXnc06FEPEyi9Gvie" }
  ],

  talks: [
    { doc: "urd-pitch",          title: { en: "Chibi Clash: pitch presentation", th: "Chibi Clash: การพิตช์" }, where: { en: "COM-104 & URD, CMKL", th: "COM-104 และ URD, CMKL" } },
    { doc: "urd-network-slides", title: { en: "Chibi Clash: network engineering", th: "Chibi Clash: วิศวกรรมเครือข่าย" }, where: { en: "URD studio, CMKL", th: "สตูดิโอ URD, CMKL" } },
    { doc: "eigenface-slides",   title: { en: "Eigenface & facial recognition", th: "Eigenface และการจดจำใบหน้า" }, where: { en: "MAT-208, CMKL", th: "MAT-208, CMKL" } },
    { doc: "hcd501-ud-pitch",    title: { en: "Fixing Shorts for the people it currently loses", th: "แก้ Shorts เพื่อคนที่ยังใช้งานไม่ได้" }, where: { en: "HCD-501, CMKL", th: "HCD-501, CMKL" } },
    { doc: "brainogic-slides",   title: { en: "Brainogic", th: "Brainogic" }, where: { en: "AICE Warp 2026", th: "AICE Warp 2026" } },
    { doc: "winsight-slides",    title: { en: "Winsight: we use insight to make you win", th: "Winsight" }, where: { en: "AI Unicorn Launchpad", th: "AI Unicorn Launchpad" } },
    { doc: "chart-ends-slides",  title: { en: "Where the Chart Ends", th: "Where the Chart Ends" }, where: { en: "Necronomi Game Jam 2026", th: "Necronomi Game Jam 2026" } },
    { doc: "animation-slides",   title: { en: "The Last Thing I Give You", th: "The Last Thing I Give You" }, where: { en: "AI Animation Challenge", th: "AI Animation Challenge" } }
  ],

  /* ---------- Athletics ---------- */
  athletics: {
    story: {
      en: ["I spent my childhood and early teens on the court, training and competing as a member of Thailand's national junior tennis team. The LTAT once described me as a player with \u201cthe heart of a fighter\u201d, and that is still the part of tennis I carry with me.",
           "Tennis is a lonely, honest sport: nobody can play the point for you. It taught me to prepare obsessively, stay calm when a match turns, and come back the next morning to do it again. Those are the same habits research asks for."],
      th: ["ผมใช้ช่วงวัยเด็กจนถึงวัยรุ่นตอนต้นอยู่บนคอร์ต ฝึกซ้อมและแข่งขันในฐานะนักเทนนิสเยาวชนทีมชาติไทย สมาคมลอนเทนนิสแห่งประเทศไทยเคยเขียนถึงผมว่าเป็นนักหวดผู้มี \u201cหัวใจนักสู้\u201d และนั่นคือสิ่งที่ผมยังพกติดตัวมาจนถึงทุกวันนี้",
           "เทนนิสเป็นกีฬาที่โดดเดี่ยวและซื่อตรง ไม่มีใครเล่นแต้มนั้นแทนเราได้ มันสอนให้ผมเตรียมตัวอย่างละเอียด ใจเย็นเมื่อเกมพลิก และกลับมาซ้อมใหม่ในเช้าวันถัดไป ซึ่งเป็นนิสัยเดียวกับที่งานวิจัยต้องการ"]
    },
    media: [
      { type: "article", icon: "newspaper", source: { en: "LTAT · Lawn Tennis Association of Thailand", th: "สมาคมกีฬาลอนเทนนิสแห่งประเทศไทย" }, title: "ปังยะ ผลพิรุฬห์ นักหวดผู้มี 'หัวใจนักสู้'", blurb: { en: "Feature article: the player with a fighter's heart.", th: "บทความพิเศษเกี่ยวกับนักเทนนิสผู้มีหัวใจนักสู้" }, image: "images/IMG_5136.JPG", url: "https://share.google/QXnc06FEPEyi9Gvie" },
      { type: "video", icon: "play", source: { en: "YouTube · Match highlight", th: "YouTube · ไฮไลต์การแข่งขัน" }, title: "ชายคู่ รอบชิงฯ อายุไม่เกิน 14 ปี (แชมป์ประเทศไทย ครั้งที่ 60)", blurb: { en: "Boys' Doubles U14 final, 60th Thailand Junior National Championships.", th: "รอบชิงชนะเลิศชายคู่ อายุไม่เกิน 14 ปี ครั้งที่ 60" }, image: "https://img.youtube.com/vi/S6K87kpeGjs/hqdefault.jpg", fallback: "images/IMG_5129.JPG", url: "https://youtu.be/S6K87kpeGjs?si=ZO2KQLwoeXCwKF8W" },
      { type: "tv", icon: "tv", source: { en: "TV · Sustainable Life EP.26", th: "รายการ คิดเพื่อชีวิตยั่งยืน EP.26" }, title: "ฝันใหญ่ ของคนตัวเล็ก", blurb: { en: "\u201cBig dreams of a small person\u201d: a TV feature on my journey.", th: "สารคดีโทรทัศน์เล่าเรื่องราวความฝันของผม" }, image: "https://img.youtube.com/vi/uoF6pkFiF1o/hqdefault.jpg", fallback: "images/IMG_5128.JPG", url: "https://youtu.be/uoF6pkFiF1o?si=t8wNz87B-wtEWXxS" },
      { type: "social", icon: "image", source: { en: "Facebook · Athletic highlight", th: "Facebook · ไฮไลต์นักกีฬา" }, title: "เส้นทางนักเทนนิสเยาวชนทีมชาติไทย — ปังยะ ผลพิรุฬห์", blurb: { en: "The road of a Thailand national junior tennis player.", th: "เส้นทางสู่การเป็นนักเทนนิสเยาวชนทีมชาติไทย" }, image: "images/IMG_5130.JPG", url: "https://www.facebook.com/share/p/1AQjihnNMq/" }
    ]
  },

  hobbies: [
    { icon: "circle-dot",   title: { en: "Tennis", th: "เทนนิส" }, text: { en: "Still my favourite way to think clearly.", th: "ยังคงเป็นวิธีที่ผมชอบที่สุดในการทำให้หัวโล่ง" } },
    { icon: "gamepad-2",    title: { en: "Game Jams & Game Dev", th: "เกมแจมและการสร้างเกม" }, text: { en: "Phaser, Unity, pixel art and webcam-controlled games.", th: "Phaser, Unity, พิกเซลอาร์ต และเกมที่ควบคุมด้วยเว็บแคม" } },
    { icon: "map",          title: { en: "Travel & Culture", th: "ท่องเที่ยวและวัฒนธรรม" }, text: { en: "Bangkok's temples, Xi'an's pagodas, mountain lakes.", th: "วัดในกรุงเทพฯ เจดีย์ในซีอาน และทะเลสาบบนภูเขา" } },
    { icon: "clapperboard", title: { en: "AI Storytelling", th: "เล่าเรื่องด้วย AI" }, text: { en: "Short films and animation made with generative tools.", th: "หนังสั้นและแอนิเมชันที่สร้างด้วย AI" } }
  ],

  gallery: [
    { src: "images/IMG_5134.JPG", cat: "tennis", w: 1566, h: 1044, cap: { en: "Forehand under pressure", th: "โฟร์แฮนด์ในจังหวะกดดัน" } },
    { src: "images/IMG_5128.JPG", cat: "tennis", w: 1566, h: 1044, cap: { en: "Ready position, junior tournament", th: "ท่าเตรียมพร้อมในการแข่งขันรุ่นเยาวชน" } },
    { src: "images/IMG_5129.JPG", cat: "tennis", w: 1567, h: 1045, cap: { en: "Running forehand on the hard court", th: "โฟร์แฮนด์ขณะวิ่งบนคอร์ตฮาร์ด" } },
    { src: "images/IMG_5130.JPG", cat: "tennis", w: 1566, h: 1044, cap: { en: "Two-handed backhand", th: "แบ็กแฮนด์สองมือ" } },
    { src: "images/IMG_5131.JPG", cat: "tennis", w: 1567, h: 1045, cap: { en: "Loading the backhand", th: "เตรียมตีแบ็กแฮนด์" } },
    { src: "images/IMG_5136.JPG", cat: "tennis", w: 1566, h: 1044, cap: { en: "Low forehand, eyes on the ball", th: "โฟร์แฮนด์ลูกต่ำ สายตาจับที่ลูก" } },
    { src: "images/IMG_5135.JPG", cat: "tennis", w: 1108, h: 1477, cap: { en: "After the match", th: "หลังจบการแข่งขัน" } },
    { src: "images/IMG_5115.JPG", cat: "cmkl", w: 1284, h: 1274, cap: { en: "At CMKL University (Carnegie Mellon University · CMKL Thailand)", th: "ที่ CMKL University" } },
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

  education: [
    { when: "2026 —", school: { en: "CMKL University, Bangkok", th: "CMKL University กรุงเทพฯ" },
      degree: { en: "Interdisciplinary AI & Computer Engineering (AICE), competency-based", th: "ปัญญาประดิษฐ์และวิศวกรรมคอมพิวเตอร์แบบสหวิทยาการ (AICE)" },
      terms: [{ label: { en: "Year 1 · Semester 1", th: "ปี 1 · ภาคการศึกษาที่ 1" },
        courses: ["AIC-101 Introduction to AI", "AIC-201 Supervised & Unsupervised Learning", "AIC-SEC101 Data & Information Fundamentals", "MAT-100 Differential Calculus", "MAT-103 Integral Calculus", "MAT-104 Introduction to Optimization", "MAT-208 Vector Spaces", "MAT-209 Matrices", "MAT-210 Linear Systems", "COM-100 Writing Foundation", "COM-104 Fundraising & Pitching", "ENI-100 New Venture Design", "HCD-501 Accessibility & Universal Design", "URD-101/201 Studio Project"] }] },
    { when: "2026", school: { en: "Online learning", th: "การเรียนออนไลน์" },
      degree: { en: "CS50P (Harvard) · 100 Days of Code: Python (Udemy)", th: "CS50P (Harvard) · 100 Days of Code: Python (Udemy)" }, terms: [] }
  ],

  timeline: [
    { when: "2026 —", icon: "graduation-cap", title: { en: "CMKL University", th: "CMKL University" }, text: { en: "Interdisciplinary AI & Computer Engineering (AICE), competency-based curriculum.", th: "หลักสูตร AICE แบบอิงสมรรถนะ" } },
    { when: "2026", icon: "brain", title: { en: "Independent research in computational neuroscience", th: "งานวิจัยอิสระด้านประสาทวิทยาศาสตร์เชิงคำนวณ" }, text: { en: "Living Brain 3D simulation; neuroeconomics of temporal discounting.", th: "การจำลองสมองสามมิติ และงานประสาทเศรษฐศาสตร์" } },
    { when: "2026", icon: "award", title: { en: "Camps, competitions & certificates", th: "ค่าย การแข่งขัน และใบประกาศนียบัตร" }, text: { en: "AICE Warp 2026 · AI Unicorn Launchpad · AI Animation Challenge · Necronomi Game Jam 2026 · CS50P.", th: "AICE Warp 2026 · AI Unicorn Launchpad · AI Animation Challenge · Necronomi Game Jam 2026 · CS50P" } },
    { when: "Junior years", whenTh: "ช่วงเยาวชน", icon: "trophy", title: { en: "Thailand National Junior Tennis Team", th: "นักเทนนิสเยาวชนทีมชาติไทย" }, text: { en: "Boys' Doubles U14 Champion (Royal Trophy), 60th Thailand Junior Tennis Championships.", th: "แชมป์ชายคู่ อายุไม่เกิน 14 ปี (ถ้วยพระราชทาน) ครั้งที่ 60" } }
  ]
};

/* ---------- Document titles & types (files are in js/docs.js) ---------- */
const DOC_META = {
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

/* =====================================================================
   UI STRINGS (EN / TH)
   ===================================================================== */
const I18N = {
  en: {
    "name": "Pangya Pholphirul", "altName": "ปังยะ ผลพิรุฬห์",
    "nav.about": "About", "nav.research": "Research", "nav.projects": "Projects", "nav.cmkl": "CMKL Work", "nav.certificates": "Certificates", "nav.life": "Athletics & Life", "nav.cv": "CV",
    "hero.kicker": "Personal Digital Home", "hero.tagline": "Exploring how brains compute, and building the models, tools and games to show it.", "hero.explore": "Explore my work",
    "affiliation": "· Interdisciplinary AI & Computer Engineering (Competency-based)", "cvButton": "CV",
    "stat.projects": "projects built", "stat.courses": "CMKL courses & camps", "stat.docs": "documents to read", "stat.certs": "certificates",
    "now.title": "Now", "focus.title": "Areas of Focus",
    "research.title": "Research & Explorations", "research.subtitle": "Computational neuroscience, neural computing and brain-inspired AI: the questions I keep coming back to, and the models I build to explore them.",
    "abstract": "Abstract", "code": "Code", "bibtex": "BibTeX", "details": "Details", "copy": "Copy", "copied": "Copied",
    "status.progress": "In Progress", "status.preprint": "Preprint", "status.published": "Published", "status.report": "Technical Report", "status.planned": "Planned",
    "projects.title": "Everything I've Built", "projects.subtitle": "Simulations, machine learning, games, software, ventures and films. Open any project to see the real work: reports, slides and files, with code links underneath.",
    "projects.search": "Search projects, tools, topics…", "search.label": "Search",
    "cat.all": "All", "cat.neuro": "Brain & Neuroscience", "cat.ai": "AI & Data Science", "cat.games": "Games & Interactive", "cat.software": "Software & Tools", "cat.venture": "Ventures & Pitches", "cat.design": "Design & Film",
    "count": "Showing {n} of {t}", "loadMore": "Load more", "showAll": "Show all", "empty": "Nothing matches that search yet.",
    "viewGithub": "Code on GitHub", "liveDemo": "Live demo", "openProject": "Open project", "docsN": "{n} documents", "docs1": "1 document",
    "theWork": "The work", "alsoOn": "Also available", "highlights": "Highlights", "stack": "Tools & topics",
    "cmkl.title": "CMKL University Work & Competencies", "cmkl.subtitle": "CMKL teaches through competencies: every skill is earned with real work. Each course below shows the actual reports, assessments and slides I submitted. Click a page to open it.",
    "cmkl.search": "Search courses, codes, skills, documents…",
    "grp.all": "All", "grp.math": "Mathematics & Modeling", "grp.ai": "AI & Data", "grp.comm": "Communication", "grp.venture": "Entrepreneurship", "grp.design": "Human-Centered Design", "grp.studio": "Studio Project", "grp.camp": "Camps & Competitions",
    "cmkl.evidence": "What I proved", "cmkl.viewAll": "View all {n}", "cmkl.noDocs": "Completed in class · documents to be added",
    "cert.title": "Certificates, Honours & Talks", "cert.subtitle": "The originals: click any certificate to open the full document.", "cert.certs": "Certificates", "cert.honours": "Honours & Titles", "cert.talks": "Talks, Pitches & Presentations",
    "type.report": "Report", "type.slides": "Slides", "type.assessment": "Assessment", "type.homework": "Homework", "type.essay": "Essay", "type.exercise": "Exercise", "type.sheet": "Sheet", "type.design": "Design", "type.poster": "Poster", "type.certificate": "Certificate",
    "pages": "{n} pages", "page1": "1 page", "openPdf": "Open PDF",
    "ath.title": "Beyond the Lab: Athletics, Media & Life", "ath.subtitle": "Before neurons and code, there was the tennis court.", "ath.badge": "Former Thailand National Junior Tennis Player", "ath.storyTitle": "A competitor's heart",
    "ath.media": "Media & Press Features", "ath.hobbies": "Things I Love Doing", "ath.gallery": "Photo Gallery",
    "gcat.all": "All", "gcat.tennis": "Tennis", "gcat.cmkl": "CMKL & Campus", "gcat.travel": "Travel & Culture", "gcat.life": "Life",
    "open": "Open", "watch": "Watch", "read": "Read",
    "cv.title": "CV / Resume", "cv.subtitle": "The short version.", "cv.download": "Download CV (PDF)", "cv.experience": "Journey", "cv.education": "Education",
    "updated": "Last updated: December 2026", "backTop": "Back to top"
  },
  th: {
    "name": "ปังยะ ผลพิรุฬห์", "altName": "Pangya Pholphirul",
    "nav.about": "เกี่ยวกับผม", "nav.research": "งานวิจัย", "nav.projects": "ผลงาน", "nav.cmkl": "งาน CMKL", "nav.certificates": "ใบประกาศ", "nav.life": "กีฬาและชีวิต", "nav.cv": "ประวัติย่อ",
    "hero.kicker": "บ้านดิจิทัลส่วนตัว", "hero.tagline": "สำรวจว่าสมองคำนวณอย่างไร และสร้างแบบจำลอง เครื่องมือ และเกมเพื่อแสดงให้เห็น", "hero.explore": "ดูผลงานของผม",
    "affiliation": "· ปัญญาประดิษฐ์และวิศวกรรมคอมพิวเตอร์แบบสหวิทยาการ (หลักสูตรอิงสมรรถนะ)", "cvButton": "ประวัติย่อ",
    "stat.projects": "ผลงานที่สร้าง", "stat.courses": "วิชาและค่ายของ CMKL", "stat.docs": "เอกสารให้อ่าน", "stat.certs": "ใบประกาศนียบัตร",
    "now.title": "ตอนนี้", "focus.title": "สาขาที่สนใจ",
    "research.title": "งานวิจัยและการสำรวจ", "research.subtitle": "ประสาทวิทยาศาสตร์เชิงคำนวณ การคำนวณเชิงประสาท และ AI ที่ได้แรงบันดาลใจจากสมอง: คำถามที่ผมวนกลับมาคิดอยู่เสมอ และแบบจำลองที่ผมสร้างเพื่อหาคำตอบ",
    "abstract": "บทคัดย่อ", "code": "โค้ด", "bibtex": "BibTeX", "details": "รายละเอียด", "copy": "คัดลอก", "copied": "คัดลอกแล้ว",
    "status.progress": "กำลังดำเนินการ", "status.preprint": "ฉบับก่อนตีพิมพ์", "status.published": "ตีพิมพ์แล้ว", "status.report": "รายงานทางเทคนิค", "status.planned": "แผนในอนาคต",
    "projects.title": "ทุกสิ่งที่ผมสร้าง", "projects.subtitle": "การจำลอง แมชชีนเลิร์นนิง เกม ซอฟต์แวร์ ธุรกิจ และภาพยนตร์ เปิดแต่ละผลงานเพื่อดูงานจริง ทั้งรายงาน สไลด์ และไฟล์ พร้อมลิงก์โค้ดด้านล่าง",
    "projects.search": "ค้นหาผลงาน เครื่องมือ หรือหัวข้อ…", "search.label": "ค้นหา",
    "cat.all": "ทั้งหมด", "cat.neuro": "สมองและประสาทวิทยาศาสตร์", "cat.ai": "AI และวิทยาการข้อมูล", "cat.games": "เกมและสื่อโต้ตอบ", "cat.software": "ซอฟต์แวร์และเครื่องมือ", "cat.venture": "ธุรกิจและการพิตช์", "cat.design": "การออกแบบและภาพยนตร์",
    "count": "แสดง {n} จาก {t} รายการ", "loadMore": "ดูเพิ่มเติม", "showAll": "แสดงทั้งหมด", "empty": "ยังไม่พบรายการที่ตรงกับคำค้นหา",
    "viewGithub": "โค้ดบน GitHub", "liveDemo": "ทดลองใช้งาน", "openProject": "เปิดผลงาน", "docsN": "เอกสาร {n} ชิ้น", "docs1": "เอกสาร 1 ชิ้น",
    "theWork": "ผลงานจริง", "alsoOn": "ลิงก์เพิ่มเติม", "highlights": "จุดเด่น", "stack": "เครื่องมือและหัวข้อ",
    "cmkl.title": "ผลงานและสมรรถนะที่ CMKL University", "cmkl.subtitle": "CMKL สอนแบบอิงสมรรถนะ ทุกทักษะต้องได้มาด้วยผลงานจริง แต่ละวิชาด้านล่างแสดงรายงาน งานประเมิน และสไลด์ที่ผมส่งจริง คลิกที่หน้าเอกสารเพื่อเปิดอ่าน",
    "cmkl.search": "ค้นหาวิชา รหัสวิชา ทักษะ หรือเอกสาร…",
    "grp.all": "ทั้งหมด", "grp.math": "คณิตศาสตร์และการสร้างแบบจำลอง", "grp.ai": "AI และข้อมูล", "grp.comm": "การสื่อสาร", "grp.venture": "การเป็นผู้ประกอบการ", "grp.design": "การออกแบบที่ยึดมนุษย์เป็นศูนย์กลาง", "grp.studio": "โปรเจกต์สตูดิโอ", "grp.camp": "ค่ายและการแข่งขัน",
    "cmkl.evidence": "สิ่งที่พิสูจน์ได้", "cmkl.viewAll": "ดูทั้งหมด {n}", "cmkl.noDocs": "ผ่านการประเมินในชั้นเรียน · จะเพิ่มเอกสารภายหลัง",
    "cert.title": "ใบประกาศ เกียรติประวัติ และการนำเสนอ", "cert.subtitle": "ฉบับจริง: คลิกที่ใบประกาศเพื่อเปิดเอกสารเต็ม", "cert.certs": "ใบประกาศนียบัตร", "cert.honours": "เกียรติประวัติและตำแหน่ง", "cert.talks": "การบรรยาย การพิตช์ และการนำเสนอ",
    "type.report": "รายงาน", "type.slides": "สไลด์", "type.assessment": "งานประเมิน", "type.homework": "การบ้าน", "type.essay": "เรียงความ", "type.exercise": "แบบฝึก", "type.sheet": "ตาราง", "type.design": "งานออกแบบ", "type.poster": "โปสเตอร์", "type.certificate": "ใบประกาศ",
    "pages": "{n} หน้า", "page1": "1 หน้า", "openPdf": "เปิด PDF",
    "ath.title": "นอกห้องแล็บ: กีฬา สื่อ และชีวิต", "ath.subtitle": "ก่อนจะมีนิวรอนและโค้ด ผมเติบโตมาบนคอร์ตเทนนิส", "ath.badge": "อดีตนักเทนนิสเยาวชนทีมชาติไทย", "ath.storyTitle": "หัวใจนักสู้",
    "ath.media": "สื่อและบทความที่กล่าวถึง", "ath.hobbies": "สิ่งที่ผมรักที่จะทำ", "ath.gallery": "แกลเลอรีภาพ",
    "gcat.all": "ทั้งหมด", "gcat.tennis": "เทนนิส", "gcat.cmkl": "CMKL และมหาวิทยาลัย", "gcat.travel": "ท่องเที่ยวและวัฒนธรรม", "gcat.life": "ชีวิตประจำวัน",
    "open": "เปิด", "watch": "รับชม", "read": "อ่าน",
    "cv.title": "ประวัติย่อ / CV", "cv.subtitle": "ฉบับย่อ", "cv.download": "ดาวน์โหลด CV (PDF)", "cv.experience": "เส้นทาง", "cv.education": "การศึกษา",
    "updated": "อัปเดตล่าสุด: ธันวาคม 2026", "backTop": "กลับขึ้นด้านบน"
  }
};

/* =====================================================================
   APP
   ===================================================================== */
const PAGE_SIZE = 9;
const state = {
  lang: (() => {
    const q = new URLSearchParams(location.search).get("lang");      // shareable: ?lang=th
    if (q === "th" || q === "en") return q;
    try { return localStorage.getItem("lang") === "th" ? "th" : "en"; } catch { return "en"; }
  })(),
  projects: { q: "", cat: "all", shown: PAGE_SIZE },
  cmkl: { q: "", group: "all" },
  gallery: { cat: "all", list: [], index: 0 }
};

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const t = k => (I18N[state.lang] && I18N[state.lang][k]) ?? I18N.en[k] ?? k;
const tn = (k, n) => t(k).replace("{n}", n);
const L = o => (o && typeof o === "object" && !Array.isArray(o)) ? (o[state.lang] ?? o.en) : o;
const isPlaceholder = url => !url || url.startsWith("#");
/* Only allow https:, mailto: and same-site links. Anything else becomes "#". */
const safeUrl = u => {
  const s = String(u ?? "").trim();
  if (!s) return "#";
  if (s.startsWith("#")) return s;
  if (/^mailto:[^\s"'<>]+$/i.test(s)) return s;
  if (/^https:\/\/[^\s"'<>]+$/i.test(s)) return s;
  if (/^(?![a-z][a-z0-9+.-]*:)(?!\/\/)[\w\-./%?=&]+$/i.test(s)) return s;
  return "#";
};
const U = u => esc(safeUrl(u));
const richText = s => esc(s).replace(/&lt;(\/?)(strong|em)&gt;/g, "<$1$2>").replace(/&lt;br\s*\/?&gt;/g, "<br>");
const iconName = n => String(n).replace(/[^a-z0-9-]/g, "");
const icons = () => { if (window.lucide) lucide.createIcons(); };
const DOCS = (typeof DOC_FILES !== "undefined") ? DOC_FILES : {};
const docOk = id => !!DOCS[id];
const docTitle = id => { const m = DOC_META[id]; return m ? (state.lang === "th" ? m[1] : m[0]) : id; };
const docType = id => (DOC_META[id] || [])[2] || "report";
const docList = ids => (ids || []).filter(docOk);

const BRAND = {
  email: '<svg viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  github: '<svg viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.27 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  scholar: '<svg viewBox="0 0 24 24" class="w-[18px] h-[18px]" fill="currentColor"><path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm0-24L0 9.5l4.84 3.94A8 8 0 0 1 12 9a8 8 0 0 1 7.16 4.44L24 9.5 12 0Z"/></svg>'
};
const ghIcon = cls => BRAND.github.replace('w-[18px] h-[18px]', cls);

/* ---------- generated SVG thumbnails ---------- */
function motifSVG(kind) {
  const N = "#0F4C81", S = "#94B8D9";
  const wrap = inner => `<svg viewBox="0 0 320 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAF2FA"/><stop offset="1" stop-color="#F7FAFD"/></linearGradient></defs><rect width="320" height="200" fill="url(#g)"/>${inner}</svg>`;
  const net = (pts, edges) => edges.map(([a, b]) => `<line x1="${pts[a][0]}" y1="${pts[a][1]}" x2="${pts[b][0]}" y2="${pts[b][1]}" stroke="${S}" stroke-width="1.4"/>`).join("") + pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 4 : 6}" fill="${N}"/>`).join("");
  switch (kind) {
    case "brain": return wrap(`<path d="M80 110c-10-30 10-62 42-70 18-16 52-18 72-6 28-4 52 14 56 40 14 16 8 44-12 52-6 22-32 30-50 22-14 12-40 12-54 0-24 6-48-10-54-38Z" fill="none" stroke="${N}" stroke-width="2"/>` + net([[110,90],[150,70],[190,85],[220,110],[180,130],[140,125],[165,100]], [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[6,0],[6,2],[6,4],[1,6]]) + `<circle cx="165" cy="100" r="12" fill="none" stroke="#F59E0B" stroke-width="2"/>`);
    case "econ": return wrap(`<path d="M40 50 C80 140 160 165 290 172" fill="none" stroke="${N}" stroke-width="2.5"/><path d="M40 50 C100 95 180 130 290 150" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="5 5"/><line x1="40" y1="176" x2="295" y2="176" stroke="#64748B"/><line x1="40" y1="176" x2="40" y2="35" stroke="#64748B"/><text x="232" y="160" font-size="11" fill="${N}" font-family="monospace">V = A/(1+kD)</text>`);
    case "pca": { let d = ""; for (let i = 0; i < 46; i++) { const a = i * 2.39996, r = ((i * 37) % 46) / 46; const x = 160 + Math.cos(.5) * (Math.cos(a) * 90 * r) - Math.sin(.5) * (Math.sin(a) * 30 * r), y = 100 + Math.sin(.5) * (Math.cos(a) * 90 * r) + Math.cos(.5) * (Math.sin(a) * 30 * r); d += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3" fill="${S}"/>`; } return wrap(d + `<line x1="70" y1="57" x2="250" y2="143" stroke="${N}" stroke-width="2.5"/><line x1="175" y1="72" x2="145" y2="128" stroke="${N}" stroke-width="1.8"/>`); }
    case "snn": { let r = ""; for (let row = 0; row < 8; row++) for (let k = 0; k < 14; k++) if (((row * 7 + k * 13) % 5) === 0 || ((row + k) % 7) === 0) { const x = 40 + k * 18 + (row % 3) * 4; r += `<line x1="${x}" y1="${36 + row * 17}" x2="${x}" y2="${48 + row * 17}" stroke="${N}" stroke-width="2"/>`; } return wrap(r + `<line x1="30" y1="182" x2="295" y2="182" stroke="#64748B"/>`); }
    case "matrix": { let d = ""; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) { const o = Math.max(.08, 1 - (i + j) / 9); d += `<rect x="${70 + j * 30}" y="${15 + i * 29}" width="26" height="25" rx="3" fill="${N}" opacity="${o.toFixed(2)}"/>`; } return wrap(d); }
    case "chat": return wrap(`<rect x="50" y="45" width="140" height="44" rx="12" fill="#fff" stroke="${S}"/><rect x="130" y="105" width="140" height="44" rx="12" fill="${N}"/><text x="66" y="72" font-size="13" fill="${N}" font-family="monospace">฿120? ไม่ได้!</text><text x="146" y="132" font-size="13" fill="#fff" font-family="monospace">฿80 please</text>`);
    case "hand": return wrap(`<circle cx="160" cy="100" r="58" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="6 6"/>` + net([[160,140],[130,110],[118,75],[145,68],[160,60],[178,66],[196,80]], [[0,1],[1,2],[0,3],[0,4],[0,5],[0,6]]));
    case "game": return wrap(`<rect x="95" y="70" width="130" height="64" rx="30" fill="${N}"/><circle cx="125" cy="102" r="9" fill="#fff"/><circle cx="195" cy="95" r="6" fill="#fff"/><circle cx="208" cy="108" r="6" fill="#fff"/><circle cx="90" cy="40" r="7" fill="${S}"/><circle cx="160" cy="25" r="7" fill="${S}"/><circle cx="235" cy="45" r="7" fill="${S}"/>`);
    case "terminal": default: return wrap(`<rect x="60" y="40" width="200" height="120" rx="10" fill="#1E293B"/><circle cx="76" cy="54" r="4" fill="#F87171"/><circle cx="90" cy="54" r="4" fill="#FBBF24"/><circle cx="104" cy="54" r="4" fill="#34D399"/><text x="76" y="90" font-size="13" fill="#94B8D9" font-family="monospace">$ python main.py</text><text x="76" y="112" font-size="13" fill="#E2E8F0" font-family="monospace">&gt; hello, world_</text>`);
  }
}

/* ---------- document tiles ---------- */
function docTile(id, opts = {}) {
  const d = DOCS[id]; if (!d) return "";
  const pages = d.pages === 1 ? t("page1") : tn("pages", d.pages);
  const wide = opts.wide ?? d.landscape;
  return `<a class="doc" href="${U(d.file)}" target="_blank" rel="noopener noreferrer" data-stop title="${esc(t("openPdf"))}: ${esc(docTitle(id))}">
    <div class="doc-thumb${wide ? " wide" : ""}"><img src="${U(d.thumb)}" loading="lazy" decoding="async" alt=""><span class="type">${esc(t("type." + docType(id)))}</span></div>
    <div class="doc-meta"><p class="line-clamp-2">${esc(docTitle(id))}</p><span>PDF · ${esc(pages)}</span></div>
  </a>`;
}
const docCountLabel = n => n === 1 ? t("docs1") : tn("docsN", n);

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
    const ext = safeUrl(l.url).startsWith("https:");
    return `<a href="${U(l.url)}" ${ext ? 'target="_blank" rel="noopener noreferrer"' : ""} title="${esc(l.label)}" aria-label="${esc(l.label)}"
      class="w-10 h-10 grid place-items-center rounded-full border border-line bg-white text-muted hover:text-accent hover:border-accent transition">${BRAND[l.id] || ""}</a>`;
  }).join("");
  const cv = $("#cvDownload");
  if (isPlaceholder(p.cvUrl)) cv.classList.add("hidden"); else { cv.classList.remove("hidden"); cv.href = safeUrl(p.cvUrl); }
  $("#bio").innerHTML = L(p.bio).map(par => `<p>${richText(par)}</p>`).join("");
  $("#focusList").innerHTML = p.focus.map(f => `<li class="flex items-center gap-2"><i data-lucide="${iconName(f.icon)}" class="w-4 h-4 text-accent shrink-0"></i><span>${esc(f[state.lang] || f.en)}</span></li>`).join("");
  $("#nowList").innerHTML = PORTFOLIO_DATA.now.map(n => `<li class="flex gap-2"><span class="text-accent">→</span><span>${richText(L(n))}</span></li>`).join("");
  const stats = [
    [PORTFOLIO_DATA.projects.length, "stat.projects", "#projects"],
    [PORTFOLIO_DATA.courses.length, "stat.courses", "#cmkl"],
    [Object.keys(DOCS).length, "stat.docs", "#cmkl"],
    [PORTFOLIO_DATA.certificates.filter(c => docOk(c.doc)).length, "stat.certs", "#certificates"]
  ];
  $("#stats").innerHTML = stats.map(([n, k, href]) => `<a href="${href}" class="stat hover:border-accent/40 transition"><b>${n}</b><span>${esc(t(k))}</span></a>`).join("");
}

/* ---------- research ---------- */
const STATUS_STYLE = { progress: "bg-amber-50 text-amber-700 ring-amber-200", preprint: "bg-sky-50 text-sky-700 ring-sky-200", published: "bg-emerald-50 text-emerald-700 ring-emerald-200", report: "bg-slate-100 text-slate-700 ring-slate-200", planned: "bg-violet-50 text-violet-700 ring-violet-200" };
const statusBadge = s => `<span class="inline-flex items-center text-[11.5px] font-mono px-2 py-0.5 rounded-md ring-1 ${STATUS_STYLE[s] || STATUS_STYLE.report}">${esc(t("status." + s))}</span>`;

function renderResearch() {
  $("#researchList").innerHTML = PORTFOLIO_DATA.research.map(r => {
    const docs = docList(r.docs);
    return `
    <article class="card p-5 sm:p-6 grid sm:grid-cols-[180px_1fr] gap-6">
      <button type="button" class="block w-full sm:w-[180px] h-[112px] rounded-xl overflow-hidden border border-line shrink-0" data-open-research="${esc(r.id)}" aria-label="${esc(t("details"))}: ${esc(L(r.title))}">${motifSVG(r.thumb)}</button>
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-2">${statusBadge(r.status)}<span class="text-[12.5px] font-mono text-muted">${esc(r.year)}</span></div>
        <h3 class="mt-1.5 text-[18px] font-semibold leading-snug"><button type="button" class="text-left hover:text-accent" data-open-research="${esc(r.id)}">${esc(L(r.title))}</button></h3>
        <p class="mt-1 text-[14px] text-muted italic">${esc(L(r.venue))}</p>
        ${docs.length ? `<div class="mt-4 grid grid-cols-[repeat(auto-fill,minmax(132px,1fr))] gap-3 max-w-xl">${docs.map(id => docTile(id)).join("")}</div>` : ""}
        <div class="mt-4 flex flex-wrap gap-2">
          <button type="button" class="btn-outline" data-drawer="abs-${esc(r.id)}" aria-expanded="false">${esc(t("abstract"))}</button>
          ${r.code ? `<a class="btn-outline" href="${U(r.code)}" target="_blank" rel="noopener noreferrer">${ghIcon("w-3.5 h-3.5")}${esc(t("code"))}</a>` : ""}
          ${r.bibtex ? `<button type="button" class="btn-outline" data-drawer="bib-${esc(r.id)}" aria-expanded="false">${esc(t("bibtex"))}</button>` : ""}
          <button type="button" class="btn-outline" data-open-research="${esc(r.id)}"><i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>${esc(t("details"))}</button>
        </div>
        <div id="abs-${esc(r.id)}" class="drawer mt-3 text-[14.5px] leading-relaxed text-ink/85 border-l-2 border-accent/40 pl-4">${esc(L(r.abstract))}</div>
        ${r.bibtex ? `<div id="bib-${esc(r.id)}" class="drawer mt-3 relative"><pre class="bib bg-card border border-line rounded-lg p-4 pr-24 text-ink/80">${esc(r.bibtex)}</pre>
          <button type="button" class="btn-outline absolute top-2 right-2" data-copy="${esc(r.id)}"><i data-lucide="copy" class="w-3.5 h-3.5"></i><span>${esc(t("copy"))}</span></button></div>` : ""}
      </div>
    </article>`;
  }).join("");
}

/* ---------- search helpers ---------- */
function haystack(obj, extra = "") {
  const parts = [extra];
  (function walk(v) { if (v == null) return; if (typeof v === "string") parts.push(v); else if (Array.isArray(v)) v.forEach(walk); else if (typeof v === "object") Object.values(v).forEach(walk); })(obj);
  return parts.join(" ").toLowerCase();
}
const docText = ids => (ids || []).map(id => (DOC_META[id] || []).slice(0, 2).join(" ")).join(" ");
const matches = (item, q) => !q || q.toLowerCase().split(/\s+/).filter(Boolean).every(w => haystack(item, docText(item.docs)).includes(w));
function renderTabs(el, cats, current, prefix, counts) {
  el.innerHTML = cats.map(c => `<button type="button" class="tab" data-cat="${c}" aria-pressed="${c === current}">${esc(t(prefix + c))}${counts ? `<span class="n">${counts[c] ?? 0}</span>` : ""}</button>`).join("");
}

/* ---------- projects ---------- */
const PROJECT_CATS = ["all", "neuro", "ai", "games", "software", "venture", "design"];
function projectCover(p) {
  if (p.image) return `<div class="card-cover"><img src="${U(p.image)}" loading="lazy" alt=""></div>`;
  const ds = docList(p.docs), d = ds.find(x => DOCS[x].landscape) || ds[0];
  if (d) return `<div class="card-cover cover-doc"><img src="${U(DOCS[d].thumb)}" loading="lazy" alt=""></div>`;
  return `<div class="card-cover">${motifSVG(p.motif || "terminal")}</div>`;
}
function renderProjects() {
  const S = state.projects, all = PORTFOLIO_DATA.projects;
  const searched = all.filter(p => matches(p, S.q));
  const counts = { all: searched.length }; PROJECT_CATS.slice(1).forEach(c => counts[c] = searched.filter(p => p.cat === c).length);
  renderTabs($("#projectTabs"), PROJECT_CATS, S.cat, "cat.", counts);
  const list = searched.filter(p => S.cat === "all" || p.cat === S.cat);
  const visible = list.slice(0, S.shown);
  $("#projectCount").textContent = t("count").replace("{n}", visible.length).replace("{t}", list.length);
  $("#projectEmpty").classList.toggle("hidden", list.length > 0);
  $("#projectMoreWrap").classList.toggle("hidden", visible.length >= list.length);
  $("#projectGrid").innerHTML = visible.map(p => {
    const n = docList(p.docs).length;
    return `
    <article class="card card-click flex flex-col" tabindex="0" role="button" data-open-project="${esc(p.id)}" aria-label="${esc(L(p.title))}">
      <div class="relative">${projectCover(p)}
        <div class="absolute left-3 top-3 flex gap-1.5">${n ? `<span class="pill"><i data-lucide="file-text" class="w-3 h-3"></i>${esc(docCountLabel(n))}</span>` : ""}${p.demo ? `<span class="pill"><i data-lucide="play" class="w-3 h-3"></i>${esc(t("liveDemo"))}</span>` : ""}</div>
      </div>
      <div class="p-5 flex flex-col flex-1">
        <div class="flex items-center justify-between gap-2 text-[11.5px] font-mono"><span class="text-accent truncate">${esc(t("cat." + p.cat))}</span><span class="text-muted">${esc(p.year)}</span></div>
        <h3 class="mt-1.5 text-[16.5px] font-semibold leading-snug">${esc(L(p.title))}</h3>
        <p class="mt-1.5 text-[14px] text-muted line-clamp-3">${esc(L(p.summary))}</p>
        <div class="mt-3 flex flex-wrap gap-1.5">${p.tags.slice(0, 3).map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>
        <div class="mt-auto pt-4 flex items-center justify-between gap-2">
          <span class="inline-flex items-center gap-1 text-[13px] font-medium text-accent">${esc(t("openProject"))}<i data-lucide="arrow-right" class="w-3.5 h-3.5"></i></span>
          ${p.repo ? `<a href="${U(p.repo)}" target="_blank" rel="noopener noreferrer" class="link-subtle" data-stop>${ghIcon("w-3.5 h-3.5")}GitHub</a>` : ""}
        </div>
      </div>
    </article>`;
  }).join("");
  icons();
}

/* ---------- CMKL work ---------- */
const CMKL_GROUPS = ["all", "math", "ai", "comm", "venture", "design", "studio", "camp"];
const GROUP_ICON = { math: "sigma", ai: "brain-circuit", comm: "message-square-text", venture: "rocket", design: "accessibility", studio: "gamepad-2", camp: "tent" };
function courseCard(c) {
  const docs = docList(c.docs);
  const show = docs.slice(0, 4), more = docs.length - show.length;
  return `
  <article class="card p-5 flex flex-col">
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <span class="chip !bg-accent-soft !text-accent">${esc(c.code)}</span>
        <h4 class="mt-2 text-[16.5px] font-semibold leading-snug">${esc(L(c.title))}</h4>
      </div>
      ${docs.length ? `<span class="text-[11.5px] font-mono text-muted whitespace-nowrap">${esc(docCountLabel(docs.length))}</span>` : ""}
    </div>
    <p class="mt-2 text-[13.5px] text-muted">${esc(L(c.evidence))}</p>
    ${docs.length ? `<div class="mt-4 grid grid-cols-4 gap-2.5">${show.map(id => docTile(id, { wide: false })).join("")}${more > 0 ? "" : ""}</div>
      ${more > 0 ? `<button type="button" class="mt-3 btn-ghost !py-1.5 !text-[13px] self-start" data-open-course="${esc(c.id)}"><i data-lucide="files" class="w-4 h-4"></i>${esc(tn("cmkl.viewAll", docs.length))}</button>` : ""}`
      : `<p class="mt-4 text-[12.5px] font-mono text-slate-400 flex items-center gap-1.5"><i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>${esc(t("cmkl.noDocs"))}</p>`}
    <div class="mt-4 flex flex-wrap gap-1.5">${c.skills.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div>
    ${c.repos.length ? `<div class="mt-auto pt-4 border-t border-line/70 mt-4 flex flex-wrap gap-x-4 gap-y-1">${c.repos.map(r => `<a href="${U(r)}" target="_blank" rel="noopener noreferrer" class="link-subtle">${ghIcon("w-3.5 h-3.5")}${esc(r.replace(/^https:\/\/github\.com\//, ""))}</a>`).join("")}</div>` : ""}
  </article>`;
}
function renderCMKL() {
  const S = state.cmkl, all = PORTFOLIO_DATA.courses;
  const searched = all.filter(c => matches(c, S.q));
  const counts = { all: searched.length }; CMKL_GROUPS.slice(1).forEach(g => counts[g] = searched.filter(c => c.group === g).length);
  renderTabs($("#cmklTabs"), CMKL_GROUPS, S.group, "grp.", counts);
  const groups = (S.group === "all" ? CMKL_GROUPS.slice(1) : [S.group]).map(g => [g, searched.filter(c => c.group === g)]).filter(([, l]) => l.length);
  $("#cmklEmpty").classList.toggle("hidden", groups.length > 0);
  $("#cmklGroups").innerHTML = groups.map(([g, list]) => `
    <div>
      <h3 class="group-title"><span class="icon"><i data-lucide="${GROUP_ICON[g]}" class="w-[18px] h-[18px]"></i></span>${esc(t("grp." + g))}<small>${list.length}</small></h3>
      <div class="mt-5 grid md:grid-cols-2 gap-5">${list.map(courseCard).join("")}</div>
    </div>`).join("");
  icons();
}

/* ---------- certificates, honours, talks ---------- */
function renderCertificates() {
  $("#certGrid").innerHTML = PORTFOLIO_DATA.certificates.filter(c => docOk(c.doc)).map(c => {
    const d = DOCS[c.doc];
    return `<a class="cert" href="${U(d.file)}" target="_blank" rel="noopener noreferrer">
      <div class="cert-img"><img src="${U(d.thumb)}" loading="lazy" alt="${esc(docTitle(c.doc))}"></div>
      <div class="p-4 flex items-start justify-between gap-3">
        <div><p class="font-semibold text-[15px] leading-snug">${esc(docTitle(c.doc))}</p><p class="text-[12.5px] text-muted mt-0.5">${esc(L(c.org))}</p></div>
        <i data-lucide="external-link" class="w-4 h-4 text-muted shrink-0 mt-1"></i>
      </div></a>`;
  }).join("");
  $("#honourList").innerHTML = PORTFOLIO_DATA.honours.map(h => `
    <li class="card p-4 flex gap-3 items-start">
      <span class="w-10 h-10 rounded-xl bg-accent-soft text-accent grid place-items-center shrink-0"><i data-lucide="${iconName(h.icon)}" class="w-5 h-5"></i></span>
      <div class="min-w-0"><p class="font-medium text-[15px] leading-snug">${h.url ? `<a href="${U(h.url)}" target="_blank" rel="noopener noreferrer" class="link-u hover:text-accent">${esc(L(h.title))}</a>` : esc(L(h.title))}</p><p class="text-[13px] text-muted">${esc(L(h.detail))}</p></div>
    </li>`).join("");
  $("#talkList").innerHTML = PORTFOLIO_DATA.talks.filter(x => docOk(x.doc)).map(x => {
    const d = DOCS[x.doc];
    return `<li><a href="${U(d.file)}" target="_blank" rel="noopener noreferrer" class="py-3 flex items-center gap-4 group">
      <img src="${U(d.thumb)}" loading="lazy" alt="" class="w-20 h-12 object-cover rounded-md border border-line shrink-0">
      <div class="min-w-0 flex-1"><p class="text-[14.5px] font-medium leading-snug group-hover:text-accent">${esc(L(x.title))}</p><p class="text-[12.5px] text-muted">${esc(L(x.where))} · PDF</p></div>
      <i data-lucide="arrow-up-right" class="w-4 h-4 text-muted group-hover:text-accent shrink-0"></i></a></li>`;
  }).join("");
}

/* ---------- athletics ---------- */
function renderAthletics() {
  const A = PORTFOLIO_DATA.athletics;
  $("#tennisStory").innerHTML = L(A.story).map(p => `<p>${esc(p)}</p>`).join("");
  $("#achievements").innerHTML = PORTFOLIO_DATA.honours.map(a => `
    <li class="flex gap-3 items-start">
      <span class="w-9 h-9 rounded-lg bg-accent-soft text-accent grid place-items-center shrink-0"><i data-lucide="${iconName(a.icon)}" class="w-[18px] h-[18px]"></i></span>
      <div><p class="font-medium text-[15px] leading-snug">${esc(L(a.title))}</p><p class="text-[13.5px] text-muted">${esc(L(a.detail))}</p></div>
    </li>`).join("");
  $("#mediaGrid").innerHTML = A.media.map(m => `
    <a href="${U(m.url)}" target="_blank" rel="noopener noreferrer" class="card card-click overflow-hidden flex flex-col">
      <div class="relative h-40 bg-slate-100 rounded-t-[17px] overflow-hidden">
        <img src="${U(m.image)}" ${m.fallback ? `data-fallback="${U(m.fallback)}"` : ""} loading="lazy" alt="" class="w-full h-full object-cover">
        <span class="absolute left-2 top-2 pill"><i data-lucide="${iconName(m.icon)}" class="w-3 h-3"></i>${esc(m.type === "article" ? t("read") : m.type === "social" ? t("open") : t("watch"))}</span>
        ${m.type === "video" || m.type === "tv" ? `<span class="absolute inset-0 grid place-items-center"><span class="w-12 h-12 rounded-full bg-white/90 grid place-items-center shadow-lg"><i data-lucide="play" class="w-5 h-5 text-accent ml-0.5"></i></span></span>` : ""}
      </div>
      <div class="p-4 flex flex-col flex-1">
        <p class="text-[11.5px] font-mono text-accent">${esc(L(m.source))}</p>
        <h4 class="mt-1 font-semibold text-[14.5px] leading-snug line-clamp-2" lang="th">${esc(m.title)}</h4>
        <p class="mt-1 text-[13px] text-muted line-clamp-2">${esc(L(m.blurb))}</p>
        <span class="mt-auto pt-3 inline-flex items-center gap-1 text-[12.5px] text-accent">${esc(t("open"))} <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i></span>
      </div>
    </a>`).join("");
  $("#hobbyGrid").innerHTML = PORTFOLIO_DATA.hobbies.map(h => `
    <div class="card p-5"><span class="w-10 h-10 rounded-xl bg-accent-soft text-accent grid place-items-center"><i data-lucide="${iconName(h.icon)}" class="w-5 h-5"></i></span>
      <p class="mt-3 font-semibold">${esc(L(h.title))}</p><p class="mt-0.5 text-[13.5px] text-muted">${esc(L(h.text))}</p></div>`).join("");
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

/* ---------- CV ---------- */
function renderCV() {
  $("#timeline").innerHTML = PORTFOLIO_DATA.timeline.map(e => `
    <li class="pl-7 relative">
      <span class="absolute -left-[13px] top-0 w-6 h-6 rounded-full bg-white border border-line grid place-items-center"><i data-lucide="${iconName(e.icon)}" class="w-3.5 h-3.5 text-accent"></i></span>
      <p class="text-[12.5px] font-mono text-muted">${esc(state.lang === "th" && e.whenTh ? e.whenTh : e.when)}</p>
      <p class="font-semibold mt-0.5">${esc(L(e.title))}</p>
      <p class="text-[14px] text-muted mt-0.5">${esc(L(e.text))}</p>
    </li>`).join("");
  $("#education").innerHTML = PORTFOLIO_DATA.education.map(e => `
    <div class="mb-8">
      <p class="text-[12.5px] font-mono text-muted">${esc(e.when)}</p>
      <p class="font-semibold mt-0.5">${esc(L(e.school))}</p>
      <p class="text-[14px] text-muted mt-0.5">${esc(L(e.degree))}</p>
      ${e.terms.map(tm => `<details class="mt-3"><summary class="cursor-pointer text-[13.5px] text-accent select-none">${esc(L(tm.label))} · ${tm.courses.length}</summary>
        <ul class="mt-2 grid gap-1 text-[13px] text-ink/80 font-mono">${tm.courses.map(c => `<li>${esc(c)}</li>`).join("")}</ul></details>`).join("")}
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
function closeModal() { $("#modal").classList.add("hidden"); document.body.classList.remove("no-scroll"); if (lastFocus) lastFocus.focus(); }
function modalShell({ media, kicker, title, sub, body, docs, list, tags, links }) {
  const d = docList(docs);
  return `
    ${media ? `<div class="h-48 sm:h-56 border-b border-line overflow-hidden rounded-t-2xl bg-card">${media}</div>` : ""}
    <div class="p-6 sm:p-8">
      <div class="flex flex-wrap items-center gap-2 text-[12.5px] font-mono text-muted">${kicker}</div>
      <h3 id="modalTitle" class="mt-2 text-xl sm:text-2xl font-bold leading-snug pr-8">${title}</h3>
      ${sub ? `<p class="mt-1 text-[14px] text-muted italic">${sub}</p>` : ""}
      ${body ? `<p class="mt-4 text-[15px] leading-relaxed text-ink/90">${body}</p>` : ""}
      ${d.length ? `<h4 class="mt-7 panel-title"><i data-lucide="file-text" class="w-3.5 h-3.5"></i>${esc(t("theWork"))} · ${d.length}</h4>
        <div class="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-3">${d.map(id => docTile(id, { wide: false })).join("")}</div>` : ""}
      ${list && list.length ? `<h4 class="mt-7 panel-title">${esc(t("highlights"))}</h4><ul class="mt-2 space-y-2 text-[14.5px]">${list.map(x => `<li class="flex gap-2"><i data-lucide="chevron-right" class="w-4 h-4 text-accent mt-1 shrink-0"></i><span>${esc(x)}</span></li>`).join("")}</ul>` : ""}
      ${tags && tags.length ? `<div class="mt-6 flex flex-wrap gap-1.5">${tags.map(x => `<span class="chip">${esc(x)}</span>`).join("")}</div>` : ""}
      ${links ? `<div class="mt-7 pt-5 border-t border-line"><h4 class="panel-title !text-muted">${esc(t("alsoOn"))}</h4><div class="mt-3 flex flex-wrap gap-2">${links}</div></div>` : ""}
    </div>`;
}
function openResearch(id) {
  const r = PORTFOLIO_DATA.research.find(x => x.id === id); if (!r) return;
  openModal(modalShell({
    media: motifSVG(r.thumb), kicker: `${statusBadge(r.status)}<span>${esc(r.year)}</span>`,
    title: esc(L(r.title)), sub: esc(L(r.venue)), body: esc(L(r.abstract)), docs: r.docs, list: L(r.highlights), tags: r.tags,
    links: (r.code ? `<a href="${U(r.code)}" target="_blank" rel="noopener noreferrer" class="btn-outline">${ghIcon("w-3.5 h-3.5")}${esc(t("viewGithub"))}</a>` : "") +
      (r.bibtex ? `<button type="button" class="btn-outline" data-copy="${esc(r.id)}"><i data-lucide="quote" class="w-3.5 h-3.5"></i><span>${esc(t("copy"))} BibTeX</span></button>` : "") || ""
  }));
}
function openProject(id) {
  const p = PORTFOLIO_DATA.projects.find(x => x.id === id); if (!p) return;
  const cover = p.image ? `<img src="${U(p.image)}" class="w-full h-full object-cover" alt="">` : (docList(p.docs)[0] ? `<img src="${U(DOCS[docList(p.docs)[0]].thumb)}" class="w-full h-full object-cover object-top" alt="">` : motifSVG(p.motif || "terminal"));
  const links = (p.repo ? `<a href="${U(p.repo)}" target="_blank" rel="noopener noreferrer" class="btn-outline">${ghIcon("w-3.5 h-3.5")}${esc(t("viewGithub"))}</a>` : "") +
    (p.demo ? `<a href="${U(p.demo)}" target="_blank" rel="noopener noreferrer" class="btn-outline"><i data-lucide="external-link" class="w-3.5 h-3.5"></i>${esc(t("liveDemo"))}</a>` : "");
  openModal(modalShell({ media: cover, kicker: `<span class="text-accent">${esc(t("cat." + p.cat))}</span><span>· ${esc(p.year)}</span>`,
    title: esc(L(p.title)), body: esc(L(p.summary)), docs: p.docs, list: L(p.details), tags: p.tags, links: links || "" }));
}
function openCourse(id) {
  const c = PORTFOLIO_DATA.courses.find(x => x.id === id); if (!c) return;
  const links = c.repos.map(r => `<a href="${U(r)}" target="_blank" rel="noopener noreferrer" class="btn-outline">${ghIcon("w-3.5 h-3.5")}${esc(r.replace(/^https:\/\/github\.com\//, ""))}</a>`).join("");
  openModal(modalShell({ kicker: `<span class="chip !bg-accent-soft !text-accent">${esc(c.code)}</span><span>${esc(t("grp." + c.group))}</span>`,
    title: esc(L(c.title)), body: esc(L(c.evidence)), docs: c.docs, tags: c.skills, links }));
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
  applyStatic(); renderHero(); renderResearch(); renderProjects(); renderCMKL(); renderCertificates(); renderAthletics(); renderGallery(); renderCV(); icons();
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const el = e.target.closest("button, a, [data-open-project]");
  if (!el) return;
  if (el.matches(".lang-btn")) { state.lang = el.dataset.lang; try { localStorage.setItem("lang", state.lang); } catch {} renderAll(); return; }
  if (el.dataset.drawer) { const d = document.getElementById(el.dataset.drawer); const open = !d.classList.contains("open"); d.classList.toggle("open", open); el.setAttribute("aria-expanded", open); return; }
  if (el.dataset.copy) {
    const r = PORTFOLIO_DATA.research.find(x => x.id === el.dataset.copy); const span = el.querySelector("span");
    navigator.clipboard?.writeText(r.bibtex).then(() => { if (span) { const old = span.textContent; span.textContent = t("copied"); setTimeout(() => span.textContent = old, 1400); } });
    return;
  }
  if (el.dataset.openResearch) { openResearch(el.dataset.openResearch); return; }
  if (el.dataset.openCourse) { openCourse(el.dataset.openCourse); return; }
  if (el.closest("#projectTabs") && el.dataset.cat) { state.projects.cat = el.dataset.cat; state.projects.shown = PAGE_SIZE; renderProjects(); return; }
  if (el.closest("#cmklTabs") && el.dataset.cat) { state.cmkl.group = el.dataset.cat; renderCMKL(); return; }
  if (el.closest("#galleryTabs") && el.dataset.cat) { state.gallery.cat = el.dataset.cat; renderGallery(); return; }
  if (el.id === "projectMore") { state.projects.shown += PAGE_SIZE; renderProjects(); return; }
  if (el.id === "projectAll") { state.projects.shown = Infinity; renderProjects(); return; }
  if (el.dataset.lbOpen !== undefined) { lbOpen(+el.dataset.lbOpen); return; }
  if (el.dataset.lb === "close") { lbClose(); return; }
  if (el.dataset.lb === "prev") { lbShow(state.gallery.index - 1); return; }
  if (el.dataset.lb === "next") { lbShow(state.gallery.index + 1); return; }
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
$("#projectSearch").addEventListener("input", e => { clearTimeout(debounce); debounce = setTimeout(() => { state.projects.q = e.target.value.trim(); state.projects.shown = PAGE_SIZE; renderProjects(); }, 120); });
$("#cmklSearch").addEventListener("input", e => { clearTimeout(debounce); debounce = setTimeout(() => { state.cmkl.q = e.target.value.trim(); renderCMKL(); }, 120); });

/* Swap broken remote thumbnails (e.g. YouTube) for a local photo. No inline handlers: CSP blocks them. */
document.addEventListener("error", e => {
  const img = e.target;
  if (img && img.tagName === "IMG" && img.dataset.fallback) { img.src = img.dataset.fallback; delete img.dataset.fallback; }
}, true);

/* Navbar shadow + active section highlight */
const topbar = $("#topbar");
window.addEventListener("scroll", () => topbar.classList.toggle("scrolled", window.scrollY > 8), { passive: true });
if ("IntersectionObserver" in window) {
  const links = [...document.querySelectorAll("#navLinks a")];
  const spy = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id)); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main > section[id]").forEach(s => spy.observe(s));
  const rev = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".section-head").forEach(h => { h.classList.add("reveal"); rev.observe(h); });
}

renderAll();
window.addEventListener("load", icons);
