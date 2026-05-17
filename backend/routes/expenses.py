from fastapi import APIRouter
from models import ExpenseCreate
from services import expense_service

router = APIRouter()

@router.post("/expenses")
def add(data: ExpenseCreate):
    return expense_service.add_expense(data)

@router.get("/expenses")
def list_all():
    return expense_service.get_all_expenses()

@router.delete("/expenses/{expense_id}")
def delete(expense_id: int):
    return expense_service.delete_expense(expense_id)