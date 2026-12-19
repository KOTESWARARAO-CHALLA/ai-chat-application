from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from groq import APIStatusError
from schemas import ChatRequest, ChatResponse
from llm_service import generate_response


app = FastAPI(
    title="AI Chat Application",
    description="AI Chat API using FastAPI and Groq",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def home():

    return {
        "message": "AI Chat API is running"
    }

@app.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):

    try:

        ai_response = await generate_response(request.message)

        return ChatResponse(response=ai_response)

    except APIStatusError as e:

        print("Status Code:", e.status_code)
        print("Error Details:", e.response.text)

        raise HTTPException(
            status_code=502,
            detail="Groq API request failed"
        )

    except Exception as e:

        print("Unexpected Error:", repr(e))

        raise HTTPException(
            status_code=500,
            detail="Internal server error"
        )