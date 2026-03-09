from pydantic import BasModel 
class UserCreate(BasModel):
    name: str
    email: str
class User(UserCreate):
    id: int

    class Config:
        from_attributes = True