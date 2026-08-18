// Full case-study data for the "Other Projects" grid. Shown in the modal
// when a card is clicked. Add `mediaSrc`/`mediaType` the same way as in
// featuredProjectsData.js once you have screenshots for these too.
const otherProjects = [
  {
    id: "titanic",
    icon: "🛳️",
    tag: "EDA",
    title: "Titanic EDA",
    shortDesc:
      "Exploratory analysis on the classic Titanic dataset — gender emerged as the strongest predictor of survival.",
    mediaLabel: "🛳️ Add notebook screenshot or chart export",
    mediaSrc: "/TITANIC-EDA.png",
    mediaType: "image",
    brief:
      "A mini EDA project on the Titanic dataset, done as part of Digital Skill Fair 38 (Faculty of Data by dibimbing.id), exploring the patterns behind passenger survival.",
    analysis: [
      "Cleaned and preprocessed the Titanic dataset",
      "Explored the distribution of age, gender, and survival status",
      "Visualized survival patterns by gender",
    ],
    result: [
      "Most passengers were adults",
      "Male passengers outnumbered female passengers",
      "More passengers survived (270) than didn't (230)",
      "Gender strongly influenced survival odds — female passengers had a much higher survival rate",
    ],
    conclusion:
      "The pattern confirms the historical \"women and children first\" evacuation order — gender was the single strongest factor behind survival odds, stronger than the other variables explored. A good drill in the core EDA workflow: from raw cleaning to turning a chart into a clear narrative.",
    stack: ["Python", "Pandas", "Matplotlib", "Seaborn"],
    links: [
      {
        label: "GitHub",
        url: "https://github.com/onenonlytw/ExploratoryDataAnalysis-Titanic"
      }
    ]
  },
  {
    id: "topic-modeling",
    icon: "📰",
    tag: "NLP · Thesis",
    title: "Topic Modeling — Health News",
    shortDesc:
      "Applied LDA to 2,000+ Indonesian health news articles to surface dominant topics, validated with coherence metrics.",
    mediaLabel: "📰 Add pyLDAvis visualization screenshot",
    mediaSrc: "/v2021.png",
    mediaType: "image",
    brief:
      "Thesis research applying Latent Dirichlet Allocation (LDA) to identify dominant topics in Indonesian health and nutrition news coverage from 2019–2023.",
    analysis: [
      "Built an Indonesian-language text preprocessing pipeline: case folding, punctuation/number removal, stopword removal, stemming, tokenization",
      "Applied LDA for topic extraction across 2,000+ articles",
      "Validated model quality using coherence metrics",
      "Visualized topic distributions with pyLDAvis",
    ],
    result: [
      "Identified distinct health-related topic clusters across the dataset",
      "Model quality validated through coherence scoring",
    ],
    conclusion:
      "The main challenge was preprocessing Indonesian text, which has far fewer ready-made NLP resources than English — the cleaning pipeline had to be built mostly from scratch. This deepened my understanding of unsupervised NLP workflows end-to-end, including how to evaluate a model with no labels using coherence score and visual interpretation.",
    stack: ["Python", "NLTK", "Gensim", "pyLDAvis"],
    link: null,
  },
  {
    id: "correspondence",
    icon: "✉️",
    tag: "Full-Stack",
    title: "Digital Correspondence System",
    shortDesc:
      "Web system digitizing internal mail workflows at PT Telkom — 40% faster queries, 98% data accuracy.",
    mediaLabel: "✉️ Add system screenshot",
    mediaSrc: "/web.jpg",
    mediaType: "image",
    brief:
      "A web-based correspondence management system co-built to digitize PT Telkom Regional V Makassar's internal mail workflow, replacing a fully manual process.",
    analysis: [
      "Co-built the system from scratch: frontend in React.js + TailwindCSS, backend services in Laravel",
      "Designed and managed a relational database in MySQL, writing and optimizing SQL queries for faster retrieval",
      "Implemented data input/display features for operational staff",
      "Ran system testing and basic debugging",
      "Documented system flow and technical setup",
    ],
    result: [
      "Digitized a previously manual correspondence process",
      "Reduced query time by up to 40% after optimization",
      "Reached 98% data accuracy",
      "95% cross-device compatibility via responsive design",
    ],
    conclusion:
      "My first experience managing structured data at team scale in a real workplace — from schema design to making sure the data operational staff saw was accurate and accessible. Reinforced how web systems support day-to-day operational workflows and strengthened collaboration and documentation habits within a dev team.",
    stack: ["React.js", "Laravel", "TailwindCSS", "MySQL"],
    link: null,
  },
  {
    id: "fiat500",
    icon: "🚗",
    tag: "ML · Regression",
    title: "Fiat 500 Price Prediction",
    shortDesc:
      "Linear regression model predicting used car prices — 82.37% R² accuracy on 380 listings.",
    mediaLabel: "🚗 Add correlation heatmap / notebook screenshot",
    mediaSrc: "/used-fiat.png",
    mediaType: "image",
    brief:
      "A machine learning model predicting used Fiat 500 prices from vehicle characteristics, using a dataset of 380 listings.",
    analysis: [
      "Cleaned and explored used car listing data",
      "Ran feature engineering and correlation analysis to find the strongest price predictors",
      "Built and tuned a Linear Regression model",
      "Evaluated performance using R² score",
      "Visualized relationships between key features and price",
    ],
    result: [
      "Model reached 82.37% prediction accuracy (R² score)",
      "Vehicle age and mileage emerged as the strongest price predictors",
    ],
    conclusion:
      "Strengthened my understanding of regression modeling — from selecting relevant features and checking correlations, to turning numeric results (R², coefficients) into a clear insight: age and mileage are the two biggest levers on resale price.",
    stack: ["Python", "Pandas", "Scikit-learn"],
    link: null,
  },
  {
    id: "todo-app",
    icon: "✅",
    tag: "Full-Stack",
    title: "To-Do List App",
    shortDesc:
      "Full-stack CRUD task manager — Node.js/Express backend, Vue.js frontend, MongoDB.",
    mediaLabel: "✅ Add app screenshot or demo video",
    mediaSrc: "/1.png",
    mediaType: "image",
    brief:
      "A full-stack task management app built to practice full-stack development fundamentals end to end.",
    analysis: [
      "Built backend APIs with Node.js and Express.js",
      "Implemented full CRUD operations for task management",
      "Designed and managed the database schema in MongoDB",
      "Built a responsive, interactive frontend with Vue.js",
      "Connected frontend and backend for real-time task updates",
    ],
    result: [
      "Fully functional CRUD flow end-to-end (create, read, update, delete)",
      "Real-time data sync between frontend and backend",
    ],
    conclusion:
      "Reinforced full-stack architecture end-to-end — how data flows from the database, through a REST API, to what the user sees. A practical foundation before tackling more complex work like REWANA.",
    stack: ["Node.js", "Express.js", "Vue.js", "MongoDB"],
    link: null,
  },
];

export default otherProjects;
