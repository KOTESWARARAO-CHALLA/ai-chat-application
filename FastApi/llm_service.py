import os
import sys
import traceback
from pathlib import Path

from dotenv import load_dotenv
from groq import AsyncGroq

# Load .env from this file's directory
env_path = Path(__file__).with_name(".env")
load_dotenv(env_path, override=True)

api_key = os.getenv("GROQ_API_KEY")
model = os.getenv("GROQ_MODEL")

print("========== GROQ DIAGNOSTICS ==========")
print("Python:", sys.executable)
print("Service file:", __file__)
print("Environment file exists:", env_path.exists())
print("API key loaded:", bool(api_key))
print("Model:", model)
print("GROQ_BASE_URL configured:", bool(os.getenv("GROQ_BASE_URL")))
print("Proxy variables configured:", any(
    os.getenv(name)
    for name in ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"]
))
print("======================================")

if not api_key:
    raise ValueError("Groq API key missing")

if not model:
    raise ValueError("Groq model missing")

client = AsyncGroq(api_key=api_key)


async def generate_response(user_message: str):

    try:
        completion = await client.chat.completions.create(
            model=model,
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful AI assistant."
                },
                {
                    "role": "user",
                    "content": user_message
                }
            ],
            temperature=0.7,
            max_completion_tokens=1024
        )
        print("Executing Groq request...")
        print("Client type:", type(client))
        print("Model being requested:", model)
        print("Message length:", len(user_message))
        return completion.choices[0].message.content

    except Exception as e:
        print("========== FULL ERROR ==========")
        print("Exception type:", type(e))
        print("Exception module:", type(e).__module__)
        traceback.print_exc()
        print("================================")
        raise