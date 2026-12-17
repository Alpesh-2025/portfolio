/* =========================================================================
   PORTFOLIO CONTENT — the only file you need to edit.
   - Add a project / cert / skill by adding an object to the matching array.
   - Leave a field empty ("" or []) and the UI simply hides it.
   - Leave a whole section empty and that section (and its nav link) disappears.
   - Icons: any key from the ICONS map in js/main.js (e.g. "brain", "eye").
   ========================================================================= */

window.PORTFOLIO = {
  profile: {
    name: "Alpesh Gaykar",
    shortName: "Alpesh",
    role: "AI & Data Science Graduate",
    tagline: "AI & Data Science Graduate | Machine Learning & Computer Vision", // shown under your name in the hero
    location: "Mumbai, India",
    email: "ai.alpeshgaykar@gmail.com",
    phone: "+91 96041 77511",
    linkedin: "https://www.linkedin.com/in/alpesh-gaykar",
    github: "https://github.com/Alpesh-2025",
    resume: "",            // e.g. "assets/Alpesh_Gaykar_Resume.pdf"
    available: true,       // shows the "open to opportunities" badge
    headline: ["Turning data into", "intelligent systems."],
    rotatingRoles: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing",
      "Generative AI",
      "Computer Vision",
      "Data Analytics",
    ],
    intro:
      "AI & Data Science graduate building predictive models, computer-vision pipelines and generative AI apps — from raw data to deployed product.",
    // Big sentence in the About section that "lights up" word by word as you scroll
    statement:
      "I turn raw data into models that see, read, predict and create — and ship them as products people can actually use.",
    about: [
      "I'm an <b>AI & Data Science graduate</b> skilled in Machine Learning, Deep Learning, NLP, Data Analytics and Generative AI.",
      "I work mostly in <b>Python, SQL, TensorFlow, Scikit-learn and Power BI</b>, and enjoy taking ideas end-to-end — cleaning the data, training and evaluating models, and shipping them behind a usable interface.",
      "My path started with a Diploma in Information Technology and continued into a Bachelor's in AI & Data Science, giving me a foundation in both software engineering and data-driven problem solving.",
    ],
    // Shown in the hero code card
    codeStack: ["Python", "TensorFlow", "Scikit-learn", "LLMs"],
  },

  // Extra stats. Projects / certifications / skills counts are computed automatically.
  extraStats: [],

  skills: [
    { category: "ML / AI", icon: "brain",
      items: ["Machine Learning", "Deep Learning", "Computer Vision", "NLP", "Generative AI", "LLMs", "CNN", "RNN", "LSTM", "GANs", "Image Classification", "Object Detection"] },
    { category: "Frameworks & Libraries", icon: "sparkles",
      items: ["PyTorch", "TensorFlow", "Keras", "Scikit-learn", "OpenCV", "YOLO", "NLTK", "Streamlit", "Flask"] },
    { category: "Data & Visualization", icon: "chart",
      items: ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Plotly", "Data Processing", "Data Visualization", "Data Annotation", "EDA", "Feature Engineering", "Model Evaluation", "TF-IDF"] },
    { category: "Programming & Web", icon: "code",
      items: ["Python", "SQL", "Data Structures", "JavaScript", "HTML", "CSS"] },
    { category: "Tools", icon: "tool",
      items: ["Git", "GitHub", "Jupyter Notebook", "Google Colab", "VS Code", "MySQL", "Power BI", "Excel"] },
  ],

  projects: [
    {
      title: "APSR AI Content Creator",
      year: 2025,
      icon: "sparkles",
      tags: ["Generative AI", "NLP"],
      featured: true,
      description:
        "An AI system that generates images, memes and text from user prompts, combining NLP and GAN models with prompt engineering in a single creative pipeline.",
      tech: ["Python", "GANs", "NLP", "Generative AI"],
      links: { github: "", demo: "" },
    },
    {
      title: "Multiple Disease Prediction",
      year: 2024,
      icon: "pulse",
      tags: ["Machine Learning"],
      description:
        "Predicts likely diseases from symptoms. Full ML pipeline — preprocessing, feature selection, model training & evaluation — deployed as a Flask web app.",
      tech: ["Python", "Scikit-learn", "Flask"],
      links: { github: "", demo: "" },
    },
    {
      title: "Face Mask Detection",
      year: 2023,
      icon: "eye",
      tags: ["Computer Vision", "Deep Learning"],
      description:
        "Real-time face mask detection on live camera input using a CNN, classifying each face as Mask / No Mask with TensorFlow and OpenCV.",
      tech: ["Python", "OpenCV", "TensorFlow", "CNN"],
      links: { github: "https://github.com/Alpesh-2025/Face_Mask_Detection", demo: "" },
    },
    {
      title: "NLP Sentiment Analyzer",
      year: 2023,
      icon: "chat",
      tags: ["NLP", "Machine Learning"],
      description:
        "Sentiment analysis on Twitter data: tokenization, stemming, stop-word removal and TF-IDF vectorization feeding an ML classifier.",
      tech: ["Python", "NLTK", "TF-IDF"],
      links: { github: "", demo: "" },
    },
  ],

  // Add internships / jobs here later — the section appears automatically.
  experience: [
    {
      title: "Full Stack Developer Intern",
      org: "Indara Technologies Pvt. Ltd., Mumbai",
      period: "Oct 2026 — Jan 2027",
      description:
        "Prototyping, training and evaluating lightweight computer vision models, and reviewing prediction errors to find where accuracy can improve. Also labelling and grading training images, building web pages and interfaces, and manually testing projects.",
      tags: ["Computer Vision", "Machine Learning", "Data Annotation", "Web Development", "Testing"],
    },
  ],

  education: [
    {
      title: "B.E. — Artificial Intelligence & Data Science",
      org: "Datta Meghe College of Engineering, Navi Mumbai",
      period: "2022 — 2026",
      tags: ["Machine Learning", "Deep Learning", "NLP", "DBMS", "Computer Vision", "Statistics"],
    },
    {
      title: "Diploma — Information Technology",
      org: "Government Polytechnic Mumbai",
      period: "2019 — 2022",
      tags: ["Python", "Data Structures", "Networking", "DBMS", "HTML & CSS"],
    },
  ],

  // file:  the certificate PDF (opened / downloaded from the viewer)
  // image: preview shown in the viewer (renders on every device, unlike PDFs on phones)
  // Put both in the /certificates folder. Leave them "" and the Open button is hidden.
  certifications: [
    { title: "An Introduction to Generative AI", issuer: "Infosys Springboard", date: "Sep 2024", topics: "Generative AI, LLMs, prompt engineering", credentialId: "",
      file: "certificates/generative-ai.pdf", image: "certificates/generative-ai.webp", url: "https://verify.onwingspan.com" },
    { title: "Python for Data Science", issuer: "Infosys Springboard", date: "Dec 2023", topics: "Python, NumPy, data analysis", credentialId: "",
      file: "certificates/python-data-science.pdf", image: "certificates/python-data-science.webp", url: "https://verify.onwingspan.com" },
    { title: "R Training", issuer: "Spoken Tutorial, IIT Bombay", date: "Feb 2022", topics: "Data manipulation, statistics, visualization", credentialId: "2465689JTQ",
      file: "certificates/r.pdf", image: "certificates/r.webp", url: "" },
    { title: "LaTeX Training", issuer: "Spoken Tutorial, IIT Bombay", date: "Oct 2021", topics: "Document preparation, typesetting", credentialId: "2831554SVC",
      file: "certificates/latex.pdf", image: "certificates/latex.webp", url: "" },
    { title: "Linux Training", issuer: "Spoken Tutorial, IIT Bombay", date: "Aug 2021", topics: "Shell, system administration", credentialId: "2831554S10",
      file: "certificates/linux.pdf", image: "certificates/linux.webp", url: "" },
    { title: "C Training", issuer: "Spoken Tutorial, IIT Bombay", date: "Jun 2021", topics: "C programming, problem solving", credentialId: "2465689JHJ",
      file: "certificates/c.pdf", image: "certificates/c.webp", url: "" },
    { title: "C++ Training", issuer: "Spoken Tutorial, IIT Bombay", date: "May 2021", topics: "OOP, C++ fundamentals", credentialId: "283155408X",
      file: "certificates/cpp.pdf", image: "certificates/cpp.webp", url: "" },
    { title: "PHP and MySQL Training", issuer: "Spoken Tutorial, IIT Bombay", date: "Feb 2021", topics: "Server-side web development, databases", credentialId: "24656896I6",
      file: "certificates/php-mysql.pdf", image: "certificates/php-mysql.webp", url: "" },
    { title: "Blender Training", issuer: "Spoken Tutorial, IIT Bombay", date: "Jan 2021", topics: "3D modelling and animation", credentialId: "24656890PD",
      file: "certificates/blender.pdf", image: "certificates/blender.webp", url: "" },
  ],

  contact: {
    heading: "Let's build something intelligent.",
    text: "I'm looking for roles in Machine Learning, Data Science and Generative AI. Have an opportunity or an idea? My inbox is always open.",
  },
};
