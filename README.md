# 📋 Task Management System

### Project Description

A simple, user-friendly task management system built with React. This application provides separate dashboards for administrators and employees, allowing admins to create and assign tasks, while employees can track their assigned duties. All application data is managed locally using the browser's `localStorage`.

---

### Key Features

-   **Authentication:** Separate login flows for administrators and employees.
-   **Admin Dashboard:**
    -   Create and assign new tasks to employees.
    -   Monitor all employees and their task statistics (new, active, completed, failed tasks).
-   **Employee Dashboard:**
    -   View assigned tasks.
    -   Mark tasks as completed or failed.
-   **Client-Side Data Storage:** All user and task data is stored securely in `localStorage`.

---

### Tech Stack

-   **React:** For building the user interface.
-   **Tailwind CSS:** For rapid and responsive styling.
-   **JavaScript:** The core language for application logic.

---

### Getting Started

To get a local copy of the project up and running, follow these simple steps.

**Prerequisites**

You'll need `npm` or `yarn` installed on your machine.

-   npm
    ```sh
    npm install npm@latest -g
    ```

**Installation**

1.  Clone the repository:
    ```sh
    git clone [https://github.com/chamollamohit/task-management-system.git]
    ```
2.  Navigate to the project directory:
    ```sh
    cd task-management-system
    ```
3.  Install NPM packages:
    ```sh
    npm install
    ```
4.  Run the application:
    ```sh
    npm run dev
    ```

The application will be available at `http://localhost:5173` by default.

---

### Usage

The application uses specific credentials for demo purposes.

| Role      | Email          | Password |
| :-------- | :------------- | :------- |
| **Admin** | `admin@admin`      | `123`    |
| **Employee** | Check `localStorage` | Check `localStorage` |

*Note: For employee login, you'll need to inspect your browser's `localStorage` to find the credentials that are being used.*

---