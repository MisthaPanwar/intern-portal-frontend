# Full Stack Intern Portal

This project is a simple, full-stack intern portal with a professional frontend built using HTML, CSS, and JavaScript, and a backend powered by Django. It has been successfully deployed and is fully functional.

## 🚀 Live Demo

*   **Frontend (Hosted on GitHub Pages):**
    **[https://misthapanwar.github.io/intern-portal-frontend/](https://misthapanwar.github.io/intern-portal-frontend/)**

*   **Backend API Endpoint (Hosted on Render):**
    **[https://intern-portal-backend-ebn9.onrender.com/api/data/](https://intern-portal-backend-ebn9.onrender.com/api/data/)**

---

## ✨ Features

*   **Professional UI:** Modern, clean, and responsive design with enhanced user experience.
*   **Dummy Authentication:** Simple, static login and signup pages.
*   **Dynamic Dashboard:** Fetches and displays intern data (Name, Referral Code, Donations) from a live backend API.
*   **Static Rewards Section:** Clearly lists unlockable rewards for fundraising milestones.
*   **REST API:** A backend built with Django and Django REST Framework to serve intern data.
*   **Live Deployment:** Fully deployed with the frontend on GitHub Pages and the backend on Render.

---

## 🛠️ Technologies Used

*   **Frontend:** HTML, CSS, JavaScript
*   **Backend:** Python, Django, Django REST Framework, Gunicorn
*   **Hosting:**
    *   **Frontend:** GitHub Pages
    *   **Backend:** Render

---

## ⚙️ Local Setup Instructions

To run this project on your local machine:

### Backend (`intern-portal-backend`)

1.  Clone the backend repository.
2.  Create and activate a virtual environment:
    ```bash
    # Create the venv
    python -m venv venv

    # Activate it (on Windows)
    venv\Scripts\activate
    
    # Or activate it (on Mac/Linux)
    source venv/bin/activate
    ```
3.  Install dependencies:
    ```bash
    pip install -r requirements.txt
    ```
4.  Run the development server:
    ```bash
    python manage.py runserver
    ```
5.  The API will be available at `http://127.0.0.1:8000/api/data/`.

### Frontend (`intern-portal-frontend`)
1.  Clone the frontend repository.
2.  Open the `index.html` file directly in your web browser. The frontend is configured to fetch data from the live backend, but you can change the URL in `js/dashboard.js` to point to your local server for testing.