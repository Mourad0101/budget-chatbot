import os
from dotenv import load_dotenv
from groq import Groq
from services.expense_service import get_all_expenses, summarize_expenses

load_dotenv()
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

def get_advice(user_message: str) -> str:
    expenses = get_all_expenses()
    summary = summarize_expenses(expenses)

    prompt = f"""You are a friendly personal finance advisor.
The user's current expense summary: {summary}
User question: {user_message}
Give short, practical advice in 2-3 sentences."""

    response = client.chat.completions.create(
        model="llama-3.1-8b-instant",
        messages=[{"role": "user", "content": prompt}],
        max_tokens=200,
    )
    return response.choices[0].message.content