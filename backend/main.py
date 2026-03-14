from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.example_model import router as example_router

app = FastAPI(
    title="DeployHub Backend Template",
    description="Backend API starter template for deploying machine learning models.",
    version="1.0.0"
)

# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust this in production, e.g., ["http://localhost:5173"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register model routers
# HOW TO ADD A NEW MODEL: 
# 1. Create a router file in routers/ (e.g., routers/iris_model.py)
# 2. Import it here
# 3. Add it to the app using app.include_router(..., prefix="/api/... " , tags=["..."])
app.include_router(example_router, prefix="/api/example", tags=["example_model"])

@app.get("/")
async def root():
    return {
        "message": "Welcome to DeployHub API!",
        "status": "online",
        "docs_url": "/docs"
    }

# Run with: uvicorn main:app --reload
