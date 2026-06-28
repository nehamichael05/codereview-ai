from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import anthropic
import os

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

class ReviewRequest(BaseModel):
    code: str
    language: str

@app.get("/")
def root():
    return {"status": "CodeReview AI backend is running"}

@app.post("/review")
def review_code(request: ReviewRequest):
    if not request.code.strip():
        raise HTTPException(status_code=400, detail="Code cannot be empty")

    prompt = f"""You are an expert code reviewer. Review the following {request.language} code and provide structured feedback.

Return your response in EXACTLY this format with these exact section headers:

## 🐛 Bugs & Errors
List any bugs, logic errors, or potential runtime issues. If none, say "No bugs found."

## 🎨 Style & Readability
Comment on naming conventions, formatting, comments, and code clarity.

## ⚡ Performance
Identify any performance bottlenecks or inefficiencies. If none, say "No performance issues found."

## ✅ What You Did Well
Highlight 2-3 things that are done correctly or follow good practices.

## 💡 Suggestions & Improvements
Provide specific, actionable improvements the developer can make.

Here is the code to review:

```{request.language}
{request.code}
```

Be concise, helpful, and encouraging. Use bullet points inside each section."""

    message = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=1500,
        messages=[{"role": "user", "content": prompt}]
    )

    return {"review": message.content[0].text}
