from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
import pickle
import numpy as np
import os

router = APIRouter()

# 1. Define the input schema expected by your model
class ExampleModelInput(BaseModel):
    feature1: float
    feature2: float
    feature3: float
    feature4: float

# 2. Load the model during startup (or lazily)
MODEL_PATH = os.path.join(os.path.dirname(__file__), "..", "models", "example_model.pkl")
model = None

def get_model():
    global model
    if model is not None:
        return model
        
    try:
        with open(MODEL_PATH, "rb") as f:
            model = pickle.load(f)
            return model
    except Exception as e:
        print(f"Warning: Could not load example model from {MODEL_PATH}. Error: {e}")
        return None

# 3. Create the prediction endpoint
@router.post("/predict")
async def predict(data: ExampleModelInput):
    current_model = get_model()
    if current_model is None:
        raise HTTPException(status_code=500, detail="Model is not loaded.")
    
    try:
        # Convert input data to the format expected by the model (e.g., 2D numpy array)
        input_features = np.array([[
            data.feature1, 
            data.feature2, 
            data.feature3, 
            data.feature4
        ]])
        
        # Make prediction
        prediction = current_model.predict(input_features)
        
        # Some models return probabilities
        # probabilities = current_model.predict_proba(input_features)
        
        return {
            "prediction": int(prediction[0]),
            "status": "success"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
