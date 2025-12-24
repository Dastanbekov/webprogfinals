# Student Catalog SPA

A Single Page Application (SPA) built with React and Bootstrap that displays a catalog of students with a detail view for each profile.

## 🛠 Tech Stack
- **React JS** (Vite)
- **Bootstrap 5** (Layout & Styling)
- **React Router DOM** (Navigation)

## 🚀 How to Run the Project

1. **Clone or Download** the repository.
2. Open a terminal in the project folder.
3. **Install dependencies**:
   ```bash
   npm install

```

4. **Start the development server**:
```bash
npm run dev

```


*(Note: If configured as Create-React-App, use `npm start`)*
5. Open your browser at `http://localhost:5173` (or the port shown in the terminal).

---

## 📖 Implementation Details

### 1. Pagination ("See More" Feature)

The pagination is implemented in the `StudentList` component using React **useState**:

* A state variable `visibleCount` is initialized to **10**.
* The list of students is rendered by slicing the original data array: `students.slice(0, visibleCount)`.
* When the **"See More"** button is clicked, the `visibleCount` state increases by 10.
* The button is conditionally rendered: it disappears when all students from the array are visible.

### 2. Navigation to Detail Page

Navigation is handled by **react-router-dom**:

* **Router Setup:** The `App.jsx` defines routes for the home page (`/`) and the detail page (`/students/:id`).
* **Linking:** In the card view, the `useNavigate` hook redirects the user to the specific URL (e.g., `/students/1`) when a card is clicked.
* **Data Retrieval:** The `StudentDetail` component uses the **`useParams`** hook to extract the `id` from the URL. It then uses the JavaScript `.find()` method to locate the specific student object within the local data array.

---

## 📂 Project Structure

```text
finalex/
├── public/
│   └── images/
│       └── students/    # Student photos
├── src/
│   ├── components/
│   │   ├── StudentCard.jsx
│   │   ├── StudentDetail.jsx
│   │   └── StudentList.jsx
│   ├── data/
│   │   └── students.js  # Data array
│   ├── App.jsx
│   └── main.jsx
└── README.md

```