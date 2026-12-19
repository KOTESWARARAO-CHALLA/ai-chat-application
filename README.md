# AI Chat Application

An AI-powered chat application built using **React** and **FastAPI**, integrated with Large Language Models (LLMs) through the Groq API.

This project focuses on building a real-world AI chat experience while learning frontend development, backend API integration, LLM communication, and full-stack AI application development.

## 🚀 Tech Stack

### Frontend
- React
- JavaScript
- HTML5
- CSS3

### Backend
- Python
- FastAPI
- REST APIs

### AI Integration
- Groq API
- Large Language Models (LLMs)

### Development Tools
- Git
- GitHub
- VS Code
## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/KOTESWARARAO-CHALLA/ai-chat-application.git
```

```bash
cd ai-chat-application
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd FastApi
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Configure Environment Variables

Create a `.env` file inside the `FastApi` directory.

Add your Groq API key:

```env
GROQ_API_KEY=your_groq_api_key_here
```

**Important:** Never upload your `.env` file or actual API keys to GitHub.

### 4. Run the Backend

```bash
uvicorn main:app --reload
```

Backend API:

```text
http://127.0.0.1:8000
```

FastAPI documentation:

```text
http://127.0.0.1:8000/docs
```

### 5. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `GROQ_API_KEY` | API key used to access the Groq LLM API |

## 🎯 Project Objectives

- Build an interactive AI chat interface using React.
- Develop backend APIs using FastAPI.
- Integrate Large Language Models through API calls.
- Understand frontend-to-backend communication.
- Handle API requests and responses.
- Follow secure API key management practices.
- Develop practical AI full-stack development skills.

## 🛠️ Future Enhancements

- Conversation history.
- Streaming AI responses.
- Multiple LLM model support.
- User authentication.
- Chat management.
- Error handling and loading indicators.
- Database integration.
- AI-powered tools and capabilities.

## 👨‍💻 Developer

**Koteswara Rao**

AI Full Stack Development Learning Journey.

## 📌 Note

This project is being developed as a practical learning project to explore AI integration into modern full-stack web applications.

