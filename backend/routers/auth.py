from fastapi import APIRouter
from security.jwt import create_token

router = APIRouter()

@router.post("/login")
def login():

    token = create_token({"user":"admin"})

    return {"access_token":token}