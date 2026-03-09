from pymongo import MongoClient, ASCENDING
import os
from dotenv import load_dotenv
load_dotenv()
client = MongoClient(os.getenv("MONGO_URI"))
db = client.get_database()
db.users.create_index([("email", ASCENDING)], unique=True)
print("Index created")
