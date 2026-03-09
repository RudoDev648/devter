from mysql import Usuarios
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "mysql+pymysql://root:@localhost/devter_db"

engine = Usuarios(DATABASE_URL)

SessionLocal = sessionmaker(bind=engine)

Base = declarative_base()