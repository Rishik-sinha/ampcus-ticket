from fastapi import APIRouter

from app.api.v1 import admin, auth, chatbot, tickets

api_router = APIRouter()
api_router.include_router(auth.router, prefix="/auth", tags=["Auth"])
api_router.include_router(tickets.router, prefix="/tickets", tags=["Tickets"])
api_router.include_router(admin.router, prefix="/admin", tags=["Admin"])
api_router.include_router(chatbot.router, prefix="/chatbot", tags=["Chatbot"])
