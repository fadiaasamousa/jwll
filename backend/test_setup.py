print("=" * 50)
print("Testing Backend Setup")
print("=" * 50)

print("\n1. Testing imports...")
try:
    from fastapi import FastAPI
    print("   FastAPI: OK")
except ImportError as e:
    print(f"   FastAPI: ERROR - {e}")

try:
    from sqlalchemy import create_engine
    print("   SQLAlchemy: OK")
except ImportError as e:
    print(f"   SQLAlchemy: ERROR - {e}")

try:
    import uvicorn
    print("   Uvicorn: OK")
except ImportError as e:
    print(f"   Uvicorn: ERROR - {e}")

try:
    from pydantic_settings import BaseSettings
    print("   Pydantic Settings: OK")
except ImportError as e:
    print(f"   Pydantic Settings: ERROR - {e}")

try:
    import pymysql
    print("   PyMySQL: OK")
except ImportError as e:
    print(f"   PyMySQL: ERROR - {e}")

print("\n2. Testing database connection...")
try:
    from database import engine
    with engine.connect() as conn:
        result = conn.execute("SELECT 1")
        print("   Database: OK")
except Exception as e:
    print(f"   Database: ERROR - {e}")

print("\n3. Testing app import...")
try:
    from main import app
    print("   App: OK")
except Exception as e:
    print(f"   App: ERROR - {e}")

print("\n" + "=" * 50)
print("To start the server, run:")
print("  cd backend")
print("  python -m uvicorn main:app --reload")
print("=" * 50)
