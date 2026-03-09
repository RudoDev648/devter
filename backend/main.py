from fastapi import FastAPI
from database import engine
from models import user, auth
from routers import users, auth as auth_router

user.Base.metadata.create_all(bind=engine)
auth.Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(users.router)
app.include_router(auth_router.router)