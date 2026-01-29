# Smart Doctor – Frontend & Backend

This project consists of:
- **Backend:** Laravel 10 (PHP)
- **Frontend:** HTML, CSS, JavaScript (served as a static site)

---

## 📋 Requirements

Before running the project, make sure you have the following installed:

- PHP >= 8.1
- Composer
- MySQL or any supported database
- Web browser (Chrome, Edge, Firefox, etc.)

---

## 🚀 Backend Setup (Laravel 10)

### 1️⃣ Clone the repository
```bash
git clone git@github-work:galsaour-lang/smart-doctor-backend.git
cd smart-doctor-backend
2️⃣ Install dependencies
composer install
3️⃣ Environment configuration
Create .env file:

cp .env.example .env
Edit .env and set your database credentials:

DB_DATABASE=your_database_name
DB_USERNAME=your_database_user
DB_PASSWORD=your_database_password
4️⃣ Generate application key
php artisan key:generate
5️⃣ Run migrations (if available)
php artisan migrate
6️⃣ Start the backend server
php artisan serve
By default, the backend will run on:

http://127.0.0.1:8000
🌐 Frontend Setup (HTML / JavaScript)
The frontend is a static application and does not require a build process.

1️⃣ Locate the frontend files
Make sure these files exist:

index.html

style.css

script.js

css/

imag/

2️⃣ Open the website
Simply double-click on index.html
or right-click → Open with → choose your default browser.

✅ The website will open using your system's default browser.

🔗 Backend Connection
If the frontend communicates with the backend via API, ensure the API URL inside script.js points to:

http://127.0.0.1:8000
Example:

const API_BASE_URL = "http://127.0.0.1:8000/api";
🛠 Notes
Make sure the Laravel server is running before using the frontend.

CORS settings may be required in Laravel if requests are blocked.

This project is intended for local development and testing.

📄 License
This project is for educational and development purposes.