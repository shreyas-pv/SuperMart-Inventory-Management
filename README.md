<div align="center">

# SuperMart – Smart Inventory Management System

A full-stack inventory management application designed to manage product information, track stock quantities, and perform CRUD operations through REST APIs.

[Overview](#project-overview) • [Features](#features) • [Tech Stack](#technologies-used) • [API](#backend-api-endpoints) • [Database](#database-structure) • [Structure](#project-structure) • [Setup](#installation-and-setup)

</div>

---

## Project Overview

SuperMart is a smart inventory management system built using **Python, FastAPI, SQLAlchemy, PostgreSQL, and React.js**.

The application allows users to manage product records, maintain inventory details, and interact with product data through a simple web interface.

---

## Features

<table>
<tr>
<th width="50%">Backend Features</th>
<th width="50%">Frontend Features</th>
</tr>
<tr>
<td valign="top">

- RESTful API development using FastAPI.
- Create, Read, Update, and Delete (CRUD) operations.
- PostgreSQL database integration.
- SQLAlchemy ORM for database operations.
- Pydantic models for data validation.
- Database session management using dependency injection.
- Environment variable-based database configuration.

</td>
<td valign="top">

- Interactive dashboard.
- Product listing and management.
- Add, edit, and delete products.
- Product search and pagination.
- Toast notifications.
- Confirmation dialogs.
- Responsive user interface.

</td>
</tr>
</table>

---

## Technologies Used

| Category | Technologies |
|---|---|
| **Programming Language** | Python |
| **Backend Framework** | FastAPI |
| **ORM** | SQLAlchemy |
| **Data Validation** | Pydantic |
| **Database** | PostgreSQL |
| **Frontend** | React.js, JavaScript |
| **Styling** | HTML, CSS |
| **API Communication** | Axios |
| **Development Tools** | VS Code, pgAdmin, Git, GitHub |

---

## Backend API Endpoints

| HTTP Method | Endpoint | Description |
|:---:|---|---|
| `GET` | `/` | Welcome message |
| `GET` | `/products` | Retrieve all products |
| `GET` | `/product/{id}` | Retrieve product by ID |
| `POST` | `/product` | Add a new product |
| `PUT` | `/product?id={id}` | Update an existing product |
| `DELETE` | `/product/{id}` | Delete a product |

---

## Database Structure

The application uses PostgreSQL to store product information.

**Product Table**

| Column | Data Type | Description |
|---|---|---|
| `id` | Integer | Product ID (Primary Key) |
| `name` | String | Product name |
| `description` | String | Product description |
| `price` | Float | Product price |
| `quantity` | Integer | Available stock quantity |

SQLAlchemy ORM is used to map Python classes to database tables and perform database operations.

---

## Project Structure

```text
SuperMart/
│
├── Backend/
│   ├── main.py
│   ├── models.py
│   ├── database.py
│   ├── database_models.py
│   ├── requirements.txt
│   └── .env.example
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shreyas-pv/SuperMart-Inventory-Management.git
cd SuperMart-Inventory-Management
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd Backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the virtual environment on Windows:

```bash
.venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

### 3. Database Configuration

Create a PostgreSQL database named `Supermart`.

Create a `.env` file inside the Backend folder and configure your database connection:

```env
DATABASE_URL=postgresql+psycopg2://postgres:YOUR_PASSWORD@localhost:5432/Supermart
```

> **Note:** Replace `YOUR_PASSWORD` with your PostgreSQL password.

### 4. Run the Backend

From the Backend folder, execute:

```bash
uvicorn main:app --reload
```

Backend runs at:

`http://127.0.0.1:8000`

FastAPI interactive API documentation:

`http://127.0.0.1:8000/docs`

### 5. Frontend Setup

Open a new terminal and navigate to the Frontend folder:

```bash
cd Frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

---

## Future Improvements

- Implement authentication and authorization.
- Add advanced inventory tracking.
- Improve input validation and error handling.
- Add inventory reports and analytics.

---

## Author

**Shreyas P.V.**

B.Tech – Computer Science and Engineering