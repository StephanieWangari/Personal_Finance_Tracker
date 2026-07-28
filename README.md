Personal Finance Tracker
A full-stack web application that helps users track their income and expenses, monitor their financial balance, and visualize spending habits.

Project Overview
The Personal Finance Tracker is designed to help individuals manage their daily finances by:

Recording income and expenses
Calculating total balance
Viewing transaction history
(Upcoming) Visualizing data with charts
(Upcoming) Secure user authentication

This project demonstrates full-stack development using React, Node.js, Express, and MongoDB.

Features
Current Features
Add income and expense transactions
View all transactions
Delete transactions
Automatic balance calculation (Income - Expenses)
RESTful API integration
>Upcoming Features
>User authentication (JWT)
>Expense charts (Chart.js)
>Improved UI with Bootstrap
>Responsive design
>Deployment
>Tech Stack
Frontend
React.js
Axios
CSS (or Bootstrap – upcoming)
Backend
Node.js
Express.js
Database
MongoDB (Atlas or Local)
Tools
Git & GitHub
Postman (API testing)
VS Code

Project Structure
Personal-Finance-Tracker/
│
├── backend/
│   ├── models/
│   │   └── Transaction.js
│   ├── routes/
│   │   └── transactions.js
│   └── server.js
│
├── frontend/
│   └── src/
│       ├── App.js
│       └── index.js
│
└── README.md


⚙️ Installation & Setup
1. Clone the repository
git clone https://github.com/your-username/personal-finance-tracker.git
cd personal-finance-tracker
2. Setup Backend
cd backend
npm install
Create a .env file (optional but recommended)
MONGO_URI=your_mongodb_connection_string
PORT=5000

Update your server.js:

mongoose.connect(process.env.MONGO_URI);

Start backend:

node server.js
3. Setup Frontend
cd frontend
npm install
npm start

App runs on:

http://localhost:3000

Backend runs on:

http://localhost:5000

API Endpoints
Method	Endpoint	Description
GET	/api/transactions	Get all transactions
POST	/api/transactions	Add a new transaction
DELETE	/api/transactions/:id	Delete a transaction

How It Works
User enters a transaction (title, amount, type)
React sends data to Node.js API
Express saves data to MongoDB
Data is retrieved and displayed in the UI
Balance is calculated dynamically:
Balance = Total Income - Total Expenses
📸 Screenshots (Optional)

Add screenshots of your app here

Testing

You can test API endpoints using:

Postman
Thunder Client (VS Code extension)

Deployment (Planned)
Frontend: Netlify / Vercel
Backend: Render / Railway
Database: MongoDB Atlas
📚 Learning Objectives

This project demonstrates:

Full-stack web development
REST API design
Database integration
React state management
Client-server communication

Contributing

This is a school project, but contributions or suggestions are welcome.

License

This project is for educational purposes.

Author
Stephanie
Student | Aspiring Full-Stack Developer

Acknowledgements
React Documentation
Node.js & Express Docs
MongoDB Atlas
