from pydantic import BaseModel
from typing import Optional

class ExpenseCreate(BaseModel):
    amount: float
    category: str
    date: str
    description: Optional[str] = ""

class ChatRequest(BaseModel):
    message: str