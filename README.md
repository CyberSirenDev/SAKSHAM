# Saksham: Judicial Transcription Assistant ⚖️

**[🔴 LIVE DEMO](https://saksham-court-ai.web.app)** | **[💻 GITHUB REPO](https://github.com/CyberSirenDev/SAKSHAM)**

**Saksham** is an AI-powered judicial transcription tool designed to digitize and automate the transcription of court shorthand notes into authoritative legal English. It leverages Google's **Gemini 2.0 Flash** model to ensure high accuracy, strictly adhering to judicial protocols and formatting.

![Saksham UI](./public/screenshot.png) *(Note: Add a screenshot here before submitting)*

## 🚀 Problem Statement
In the Indian judiciary, shorthand remains the primary method for recording court proceedings. However, manually transcribing these notes is time-consuming and prone to delays. **Saksham** solves this by providing:
1.  **Instant Digitization**: Converts expanded shorthand into formal legal text.
2.  **Protocol Compliance**: Strictly follows Indian judicial English standards.
3.  **Efficiency**: Reduces transcription time from hours to seconds.

## ✨ Key Features
*   **AI-Powered Transcription**: Utilizes Vertex AI (Gemini 2.0) to understand context and legal terminology.
*   **Strict Protocol Adherence**: The "System Brain" is engineered to produce only the final output, removing conversational fluff.
*   **Secure Authentication**: Google Sign-In integration for verified judicial access.
*   **Split-Pane Interface**: Real-time side-by-side view of input shorthand and generated output.
*   **Review Cycle**: Draft -> Review -> Approve workflow.

## 🛠️ Tech Stack
*   **Frontend**: React (Vite), TypeScript, TailwindCSS
*   **AI Engine**: Google Vertex AI (Gemini 2.0 Flash)
*   **Authentication**: Firebase Auth (Google Provider)
*   **Hosting**: Firebase Hosting (Ready)
*   **Icons**: Lucide React

## 📦 Installation & Setup

1.  **Clone the Repository**
    ```bash
    git clone https://github.com/your-username/saksham.git
    cd saksham
    ```

2.  **Install Dependencies**
    ```bash
    npm install
    ```

3.  **Environment Configuration**
    Create a `.env` file in the root directory with your Firebase keys:
    ```env
    VITE_FIREBASE_API_KEY=your_api_key
    VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
    VITE_FIREBASE_PROJECT_ID=your_project_id
    VITE_FIREBASE_STORAGE_BUCKET=your_bucket
    VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
    VITE_FIREBASE_APP_ID=your_app_id
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view the app.

## 🤖 AI Protocol (The "Brain")
The core logic resides in `src/lib/prompts.ts`. It acts as a strict filter, ensuring the AI:
*   Expands standard Pitman abbreviations (e.g., `acc` -> `accused`).
*   Maintains a neutral, formal tone.
*   Adds the mandatory judicial disclaimer to every transcript.

## 📝 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Built for the [Competition Name] Hackathon 2024.*
