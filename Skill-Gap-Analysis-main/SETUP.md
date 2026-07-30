# Setup Instructions

## Prerequisites
- Node.js (v16+)
- Python (v3.8+)
- MongoDB (Local or Atlas)

## 1. Machine Learning Setup
The ML model must be trained first.

```bash
cd ml
pip install pandas scikit-learn numpy joblib
python data_generator.py
python train.py
```
This will generate `model.pkl` and `vectorizer.pkl`.

## 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillgapdb
JWT_SECRET=your_secret_key
```

Start the server:
```bash
npm start
# Server will run on http://localhost:5000
```

## 3. Frontend Setup
```bash
cd frontend
npm install
```

Start the development server:
```bash
npm run dev
# App will run on http://localhost:5173
```

## 4. Verification
1. Open http://localhost:5173
2. Register a new account
3. Go to Dashboard -> New Analysis
4. Enter skills (e.g., "React, Node.js, MongoDB")
5. View Results
