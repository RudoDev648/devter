from sqlalchemy import Column, Integer, String
from database import Base

class Auth(Base):

    _tablename_ = "auth"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(100))
    password = Column(String(200))