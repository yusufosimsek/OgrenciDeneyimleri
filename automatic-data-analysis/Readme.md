# 📊 Automatic Data Analysis and ML Framework

## 📌 Overview

This project aims to build a **fully automated data analysis and machine learning framework**, evolving through structured versioning.

The goal is to allow users to analyze datasets with minimal coding while maintaining flexibility for advanced statistical and machine learning workflows.

---

# 🚀 Project Roadmap

The project evolves through multiple major versions:

---

## 🔹 v0 — Foundation Layer

Initial development stage focused on building the project architecture.

---

## 🔹 v1 — Statistical Analysis Engine

Enables:

- Descriptive statistics
- Inferential statistical tests
- Data visualization
- Distribution tests
- Parametric and non-parametric methods
- GLM models
- Variance analysis (ANOVA, Welch, etc.)

Each next version includes all previous features.

---

## 🔹 v2 — Modeling Engine

Adds:

- Regression models
- Classification models
- Time series analysis
- PCA
- Causality tests (Granger, SEM, etc.)
- Deep learning integration
- AIC / BIC model comparison

---

## 🔹 v3 — Model Evaluation & Optimization

Includes:

- Train / validation / test splitting
- Overfitting and underfitting detection
- Fitting diagnostics
- Loss functions
- Model performance evaluation

---

## 🔹 v4 — Intelligent & Custom AI Layer

Advanced features:

- No-code / low-code workflows
- NLP models
- Sector-specific sub-pattern modeling
- Text-centered and hybrid analytical engines

---

# 📦 Current Release: v0.1.0

## ✅ Features

Version 0.1.0 includes:

### 🔢 Numeric Variable Analysis
- Mean (Arithmetic, Trimmed, Geometric, Harmonic, Weighted)
- Standard Deviation
- Skewness
- Kurtosis
- Median
- Mode
- Quartiles
- Minimum / Maximum
- Visualizations:
  - Histogram
  - Boxplot
  - Violin Plot
  - Density Plot
  - QQ Plot

### 📊 Categorical Variable Analysis
- Frequency table
- Percentage table
- Mode
- Bar plot

### 🧠 Automatic Data Type Detection
- Numeric
- Categorical
- Date
- Other

All variables in a dataset can be analyzed with a single command.

---

# 🛠 Installation & Usage (v0.1.0)

### 1️⃣ Load your dataset


df <- read.csv("your_data.csv")


### 2️⃣ Source the script

source("Descriptive_Statistic_Packet.R")

### 3️⃣ Run the analysis

results <- Analyze_Dataframe(df)


### The function will automatically:

  Detect variable types

  Perform appropriate statistical calculations

  Generate selected visualizations

  Return results as a structured list


### 🔄 Planned Improvements (Upcoming Minor Versions)

  v0.2 – Additional graph types + extended Date handling

  v0.3 – Distribution fitting & tests

  v0.4 – Parametric / non-parametric hypothesis testing

  v0.5 – Variance analysis models

  v0.6 – Data transformation & imputation

  v0.7 – Regression, classification, PCA, and time series foundations

  After stabilization of v0.x → v1 major release.

### 🎯 Vision

  This project aims to become a modular analytical ecosystem where:

  Users can choose only the components they need

  Each sector can deploy its own customized model version

  Analysis can be automated without losing statistical rigor

  Advanced ML workflows can be integrated seamlessly




### 👤 Author

Yusuf Onur Şimşek
  GitHub:    https://github.com/yusufosimsek
  LinkedIn:  https://www.linkedin.com/in/yusuf-onur-şimşek-702241224
  Email:     yusufsimsekk2@gmail.com


### ⭐ Contributing

Contributions, suggestions, and feedback are welcome.

If you find this project useful, consider giving it a ⭐ on GitHub.