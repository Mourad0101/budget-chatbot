from fastapi import APIRouter
from models import ChatRequest
from services.chat_service import get_advice

router = APIRouter()

@router.post("/chat")
def chat(req: ChatRequest):
    reply = get_advice(req.message)
    return {"reply": reply}