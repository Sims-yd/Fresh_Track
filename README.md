# 🥗 FreshTrack – Predictive Food Waste & Risk Analytics Platform

FreshTrack is a full-stack web application designed to help organizations **monitor food inventory, predict spoilage risk, and reduce food waste**.

The system uses **rule-based analytics and basic NLP signals** to evaluate product expiry risk and generate actionable insights such as alerts, discounts, or donation recommendations.  
The focus of the project is on **data-driven decision making, analytics pipelines, and system design**, rather than heavy machine learning models.

🔗 **Live Demo:** https://freshtrackfrontend.onrender.com/  
🔗 **GitHub Repository:** https://github.com/Nainsi-6/Fresh-Track  

---

## ✨ Key Features

- Role-based access (Admin / Staff / NGO)
- Product inventory management
- Spoilage risk prediction using rule-based logic
- Alerts for near-expiry products
- Donation management for NGOs
- Analytics dashboards for monitoring risk and impact
- Excel dataset ingestion and processing
- RESTful APIs with secure authentication
- Responsive UI for real-world usage

---

## 🧠 Analytics & Risk Logic

FreshTrack does not rely on complex ML models.  
Instead, it uses a **rule-based risk scoring engine** that evaluates products based on:

- Expiry date proximity
- Product category sensitivity
- Environmental factors
- Historical feedback and usage patterns

These factors are combined to generate a **spoilage-risk score**, which drives alerts and recommendations such as discounts or donations.

Basic NLP signals are used where needed to process feedback and textual inputs.

---

## 🛠 Tech Stack

### Frontend
- React.js
- Tailwind CSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB

### Tools & Libraries
- JWT Authentication
- Multer (File Uploads)
- Excel file processing
- REST API architecture

## 📁 Project Structure

```bash
Fresh-Track/
├── backend/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── services/
│ ├── uploads/
│ └── server.js
│
├── frontend/
│ └── src/
│ ├── pages/
│ ├── components/
│ ├── hooks/
│ └── utils/
│
├── package.json
└── README.md
```

## ⚙️ Setup & Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Nainsi-6/Fresh-Track.git
cd Fresh-Track
```
2️⃣ Install Dependencies
Backend
```bash
cd backend
npm install
```
Frontend
```bash
cd frontend
npm install
```
3️⃣ Environment Variables
Create a .env file inside the backend folder:

```bash
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```
4️⃣ Run the Application
Start Backend Server
```bash
cd backend
npm start
```
Start Frontend
```bash
cd frontend
npm run dev
```

The application will be available at:

http://localhost:5173

🚀 Future Enhancements
Smarter risk scoring using ML models

Time-series analysis for spoilage trends

Advanced NLP for feedback analysis

Automated reporting and insights

```bash
👩‍💻 Author
Nainsi Gupta
📧 Email: nainsigupta438@gmail.com
🔗 GitHub: https://github.com/Nainsi-6
🔗 LinkedIn: https://www.linkedin.com/in/nainsi-gupta-2015a0250/
```
