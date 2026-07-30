// units-data.js
// Static content derived from the official Semester 7 course outline.
// Later this can be swapped for a fetch() call to a small API backed by Google Sheets.

const COURSE_OUTCOMES = [
  { id: "CO1", label: "Set up reproducible ML dev environments" },
  { id: "CO2", label: "Logging, exceptions & professional Git workflow" },
  { id: "CO3", label: "Design ML experiments, modularize into pipelines" },
  { id: "CO4", label: "Robust data ingestion & preprocessing" },
  { id: "CO5", label: "Train, evaluate & tune models" },
  { id: "CO6", label: "Deploy, monitor & maintain models" },
];

const UNITS = [
  {
    stage: 1,
    co: "CO1",
    hours: 8,
    title: "Introduction & Project Environment Setup",
    objective:
      "Understand what a real, end-to-end industry ML project looks like, and set up a reproducible development environment before writing a single line of model code.",
    tools: ["Python", "VS Code", "venv / conda", "pip", "Git", "GitHub"],
    tasks: [
      "Understand what an end-to-end industry ML project looks like",
      "Set up your environment, pipeline, requirements and config files",
      "Create and activate a Python virtual environment (venv or conda)",
      "Install the libraries your project needs",
      "Structure your project folders the way real ML repos are structured",
      "Push your first commits to GitHub and start your version history",
    ],
    checkpoint:
      "A GitHub repo with a clean folder structure, an environment file, and your first commits.",
  },
  {
    stage: 2,
    co: "CO2",
    hours: 10,
    title: "Logging, Exception Handling & Git Essentials",
    objective:
      "Write code the way production systems expect it — traceable and fail-safe — and get fluent enough in Git to collaborate like an engineering team does.",
    tools: ["Python logging", "Custom exceptions", "Git"],
    tasks: [
      "Understand why logging matters in production pipelines",
      "Use logging levels: DEBUG, INFO, WARNING, ERROR",
      "Write logs out to a file",
      "Create your own custom exception classes",
      "Structure try-except blocks properly",
      "Practice the core Git workflow: init, clone, commit, push, pull",
      "Add a .gitignore for clean versioning",
      "Practice branching and merging for collaboration",
    ],
    checkpoint:
      "logger.py and exception.py in your repo, plus at least one branch merged.",
  },
  {
    stage: 3,
    co: "CO3",
    hours: 10,
    title: "Experiment Tracking & Pipeline Structuring",
    objective:
      "Move from free-form notebook exploration to a disciplined experiment — and start seeing why that notebook eventually needs to become modular code.",
    tools: ["Jupyter Notebook", "Pandas", "Matplotlib", "Seaborn", "Scikit-Learn"],
    tasks: [
      "See the advantages of notebook-based prototyping",
      "Prepare a complete project notebook for experimentation",
      "Import the libraries you'll need",
      "Perform Exploratory Data Analysis (EDA) on your own dataset",
      "Write your preprocessing code",
      "Train and evaluate a first baseline model",
      "Understand why modular pipelines come next",
    ],
    checkpoint:
      "Your \"Data Story\": an EDA notebook plus a baseline model on your own dataset.",
  },
  {
    stage: 4,
    co: "CO4",
    hours: 10,
    title: "Data Ingestion & Data Transformation Using Pipeline",
    objective:
      "Turn your preprocessing into a robust, reusable pipeline — the kind that doesn't break the moment your data changes shape.",
    tools: ["Pandas", "Scikit-Learn Pipelines", "ColumnTransformer"],
    tasks: [
      "Ingest your data from a CSV or database",
      "Create and save your train-test splits",
      "Save intermediate files in an artifacts/ folder",
      "Define transformation logic with Sklearn Pipelines",
      "Handle numerical and categorical features separately",
      "Combine everything with a ColumnTransformer",
      "Save your transformation object for reuse",
    ],
    checkpoint:
      "A saved transformation pipeline object, reviewed by your buddy-pair partner.",
  },
  {
    stage: 5,
    co: "CO5",
    hours: 10,
    title: "Model Training & Hyperparameter Tuning Using Pipeline",
    objective:
      "Train more than one model, evaluate them honestly, tune the promising ones, and defend why the one you kept is the right one.",
    tools: ["Scikit-Learn", "GridSearchCV", "Pickle / Joblib"],
    tasks: [
      "Split your features and labels",
      "Select a shortlist of candidate models",
      "Evaluate each model with the right metrics",
      "Tune hyperparameters with GridSearchCV",
      "Compare models and select the best performer",
      "Save your best model to disk",
    ],
    checkpoint:
      "Your best model saved (.pkl), with a short, honest comparison of what you tried and why you didn't keep the rest.",
  },
  {
    stage: 6,
    co: "CO6",
    hours: 8,
    title: "Building Prediction Pipeline & Model Deployment",
    objective:
      "Turn a model file into something a stranger could actually use — a live, working product, not just a notebook result.",
    tools: ["Flask", "HTML / CSS", "Pickle / Joblib"],
    tasks: [
      "Build a prediction pipeline",
      "Build a CustomData class to structure incoming inputs",
      "Load model.pkl and preprocessor.pkl for prediction",
      "Build a simple web app around your model",
      "Connect your input form to the backend prediction",
      "Deploy your app so anyone can reach it",
    ],
    checkpoint:
      "A live, deployed app with a shareable link — ready for Demo Day and your resume.",
  },
];
