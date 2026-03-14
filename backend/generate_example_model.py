import pickle
import os
from sklearn.linear_model import LogisticRegression
from sklearn.datasets import make_classification

# Create a dummy dataset
X, y = make_classification(n_samples=100, n_features=4, random_state=42)

# Train a dummy model
model = LogisticRegression()
model.fit(X, y)

# Ensure the directory exists
os.makedirs("models", exist_ok=True)

# Save the model
model_path = os.path.join("models", "example_model.pkl")
with open(model_path, "wb") as f:
    pickle.dump(model, f)

print(f"Successfully saved example model to {model_path}")
print("This model expects an array of 4 numerical features.")
