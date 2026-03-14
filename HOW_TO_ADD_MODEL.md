# DeployHub - Developer Guide

DeployHub is designed as a starter kit / template for hosting your Machine Learning models.
When you have a new Data Science project, follow these steps to deploy it!

## 🚀 Quick Start Guide (For Beginners)

To run the application locally on your computer, you need to start **both** the backend and the frontend servers. Open two separate terminal windows inside the `DeployHub` folder.

**Terminal 1 (Backend - Python API):**
```bash
cd backend
source ../venv/bin/activate
uvicorn main:app --reload --port 8000
```
*(Note: If you are on Windows, the activate command is `..\\venv\\Scripts\\activate`)*

**Terminal 2 (Frontend - React Website):**
```bash
cd frontend
npm run dev
```

Once both commands are running, open your web browser and go to **http://localhost:5173**.

---

## 🛠️ How to Add a New Model

## 1. Export your Model

Save your trained model as a `.pkl` (pickle) file. 

```python
import pickle
with open("my_amazing_model.pkl", "wb") as f:
    pickle.dump(model, f)
```

Place this file into `backend/models/my_amazing_model.pkl`.

## 2. Create the Backend API Route

1. Create a new file in `backend/routers/` called `my_amazing_model.py`
2. Define the Pydantic schema for your expected inputs
3. Load the `.pkl` file 
4. Create a POST endpoint that takes the schema, formats it into a numpy array or DataFrame, and returns `model.predict(input)`

*Example:* `backend/routers/example_model.py`

## 3. Register the Route in `main.py`

Open `backend/main.py`. Import and include your new router:

```python
from routers.my_amazing_model import router as my_model_router

app.include_router(my_model_router, prefix="/api/mymodel", tags=["mymodel"])
```

## 4. Build the Frontend Interface

1. Create a new React component file in `frontend/src/pages/` like `MyAmazingModel.jsx`.
2. Build an HTML form that collects the same inputs defined in your Pydantic Schema.
3. Write a `fetch` command to `POST` that data to `http://localhost:8000/api/mymodel/predict`.

*Example:* `frontend/src/pages/ExampleModel.jsx`

## 5. Add a Link to the Sidebar

Open `frontend/src/components/Sidebar.jsx` and add a new button link to your page:

```jsx
<NavLink 
  to="/mymodel" 
  className={({ isActive }) => \`nav-link \${isActive ? 'active' : ''}\`}
>
  <Box size={18} />
  My Amazing Model
</NavLink>
```

Open `frontend/src/App.jsx` and register the route:

```jsx
import MyAmazingModel from './pages/MyAmazingModel';
// ...
<Route path="/mymodel" element={<MyAmazingModel />} />
```

## Ready!

Your model is now live in the DeployHub dashboard! 

---

## 💾 How to Save Your Changes (Git)

Once you have added your new model, you should save your progress using Git. Open your terminal in the root `DeployHub` folder and run:

1. **Check what files changed:**
   ```bash
   git status
   ```

2. **Add all your new code and models:**
   ```bash
   git add .
   ```

3. **Commit the changes with a message:**
   ```bash
   git commit -m "Added my amazing model to DeployHub"
   ```

4. **Push the changes to GitHub (or your remote repository):**
   ```bash
   git push origin main
   ```
