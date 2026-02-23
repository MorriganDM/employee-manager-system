# 💼 Employee Manager System

Full-stack employee management system built with **ASP.NET Core 8 + Angular 21**, providing complete CRUD operations, data validation, and SQL Server persistence.

This project was **initially started during an Angular course** and later **expanded independently** by integrating a backend API and database, transforming it into a full production-style application.

---

## 🚀 Features

- Create employees  
- Retrieve employee records  
- Update employee data  
- Delete employees  
- Backend data validation  
- SQL Server persistence  
- API documentation and testing with Swagger  

---

## 🛠️ Tech Stack

### Backend
- ASP.NET Core 8 Web API  
- Entity Framework Core 8  
- SQL Server Express  
- Swagger / Swashbuckle  

### Frontend
- Angular 21  
- Node.js / NPM  

---

## 📷 Application Preview

### Employee List
<img src="docs/images/employee-list.png" width="1000"/>

### Create Employee
<img src="docs/images/create-employee.PNG" width="1000"/>

### Edit Employee
<img src="docs/images/edit-employee.png" width="1000"/>

### Swagger API
<img src="docs/images/swagger.png" width="1000"/>

### Database (SQL Server)
<img src="docs/images/database.png" width="1000"/>

---

## 🧱 Architecture

The backend follows a layered structure:

- Controllers → API endpoints  
- Models → Domain entities  
- Repositories → Data access layer  
- DbContext → Entity Framework configuration  

---

## ▶️ Running the project

### Backend

```bash
dotnet restore
dotnet ef database update
dotnet run
```

API:

```
http://localhost:5168
https://localhost:7156
```

Swagger:

```
/swagger
```

---

### Frontend

```bash
npm install
ng serve
```

Frontend:

```
http://localhost:4200
```

---

## 📡 Main Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /employees | Get all employees |
| GET | /employees/{id} | Get employee by ID |
| POST | /employees | Create employee |
| PUT | /employees/{id} | Update employee |
| DELETE | /employees/{id} | Delete employee |

---

## 📚 Learnings

This project was developed to practice:

- Full-stack integration (Angular + ASP.NET)
- REST API design
- Entity Framework and relational databases
- CRUD operations with validation
- Layered architecture
- API documentation with Swagger
- Expanding a course project into a production-style system

---

## 🎯 Future Improvements

- Authentication & Authorization  
- Pagination  
- Unit tests  
- Docker support  
- Structured logging  
- Cloud deployment  

---

## 👨‍💻 Author

**Pedro Nascimento**
