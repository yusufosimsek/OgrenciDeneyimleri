# ⏳ Öğrenci Deneyimleri - Scientific Research Platform

**Öğrenci Deneyimleri** is an independent platform established to determine and analyze the academic, social, cultural, and economic conditions of university students using scientific research methods, and to share the objective findings in accordance with open-access principles.

This repository hosts the platform's website, an interactive Streamlit dashboard for visualizing survey data, and various academic research reports.

---

## 🔗 Our Social Media Accounts

You can follow our platform and latest research updates on our social media channels:

*   **LinkedIn:** [Öğrenci Deneyimleri](https://www.linkedin.com/company/-renci-deneyimleri/)
*   **X (Twitter):** [@ODeneyimleri](https://x.com/ODeneyimleri)
*   **Instagram:** [@ogrenci.deneyimleri](https://www.instagram.com/ogrenci.deneyimleri)

---

## 📂 Key Documents and Reports (docs)

Detailed analysis reports, survey results, and updates prepared within the scope of our platform are located in the [docs](./docs) directory. You can access the key documents in this folder via the links below:

*   📑 **[Comprehensive Analysis Report on Core Problems (SAU)](./docs/SAU_Temel_Sorunlar_Kapsamli_Analiz_Raporu.pdf)** - Comprehensive research report focusing on the core problems of Sakarya University students.
*   🇹🇷 **[Student Experiences Research Report (Turkish)](./docs/Öğrenci%20Deneyimleri%20%28Türkçe%29.pdf)** - Detailed report containing the core findings of the platform in Turkish.
*   🇬🇧 **[Student Experiences Research Report (English)](./docs/Öğrenci%20Deneyimleri%20%28English%29.pdf)** - English translation and summary of the Student Experiences research.
*   🔄 **[Updates and Rationale Report](./docs/Öğrenci%20Deneyimleri%20Updates%20and%20Rationale.pdf)** - Document covering project updates, methodology, and rationales behind decisions.

*Additionally, other core reports regarding survey findings are located in the root directory:*
*   📊 [Cultural Participation Survey Report](./Kulturel_Katilim_Anketi_Raporu.pdf)
*   👥 [Pandemic and Peer Socialization Report](./Pandemi_Akran_Sosyallesme_Raporu.pdf)
*   📈 [SAU Statistical Findings Report](./SAU_Istatistiksel_Bulgular_Raporu.pdf)

---

## 🏗️ Project Structure

```text
├── assets/                     # Image and logo assets
├── docs/                       # Core research reports and PDF documents (Important)
├── legacy/                     # Legacy web design and research pages
├── legal/                      # Personal Data Protection (KVKK) and Cookie Policy pages
├── index.html                  # Platform homepage (Web Interface)
├── research.html               # Detailed research and publications page
├── admin.html                  # Administration panel interface
├── app.js                      # Web interface dynamic functionality
├── styles.css                  # Modern customized stylesheet
├── dashboard.py                # Data analysis dashboard (Streamlit)
├── requirements.txt            # Python dependencies list
└── LICENSE                     # License file (MIT)
```

---

## 🚀 Getting Started and Installation

### 1. Web Application
No installation is required to run the web interface. You can open `index.html` in the root directory directly in your browser or run it using a local development server (e.g., Live Server).

### 2. Interactive Data Dashboard (Streamlit)
You can launch the Streamlit dashboard to dynamically inspect student data and statistical charts.

**Requirements:**
*   Python 3.8 or higher

**Installation Steps:**
1.  Install the required packages:
    ```bash
    pip install -r requirements.txt
    ```
2.  Run the Streamlit application:
    ```bash
    streamlit run dashboard.py
    ```

---

## 📜 License

This project is licensed under the **MIT License**. For more details, see the [LICENSE](./LICENSE) file.
