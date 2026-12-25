# ⭐ React Feedback Form

An interactive and responsive **Feedback Form Application** built using React.js, Formik, and Yup. This project allows users to submit feedback with a username, star rating, and comments. It also displays submitted feedback dynamically as customer reviews.

## 🚀 Features

- 📝 User-friendly feedback submission form.
- 👤 Username validation (3–30 characters).
- ⭐ Interactive 5-star rating system.
- 💬 Comment validation (10–500 characters).
- ✅ Form validation using Yup.
- ⚡ Form handling using Formik.
- ❌ Dynamic validation error messages.
- 📋 Display submitted feedback as customer reviews.
- 🔄 Automatically reset the form after submission.
- 🎨 Clean and responsive user interface.

## 🛠️ Technologies Used

- **React.js** – Building the user interface.
- **JavaScript (ES6+)** – Application logic.
- **Formik** – Form state management and submission.
- **Yup** – Form validation.
- **CSS3** – Styling and layout.
- **Vite** – Development environment.

## 📚 React Concepts Practiced

- `useState` – Managing feedback data.
- Formik – Managing form values, validation, and submission.
- Yup – Creating validation schemas.
- Event Handling – Handling input changes and form submission.
- Conditional Rendering – Displaying errors and customer reviews.
- `map()` – Rendering feedback lists and star ratings.
- `repeat()` – Generating filled and empty rating stars.
- Spread Operator – Updating feedback state.
- Array Methods – Managing feedback data.

## 📂 Project Structure

```text
React-Feedback-Form/
│
├── public/
│
├── src/
│   ├── Feedback.jsx
│   ├── Feedback.css
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ronyadhikary250905-cloud/React-Feedback-Form.git
```

### 2. Navigate to the Project Folder

```bash
cd React-Feedback-Form
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Formik and Yup

```bash
npm install formik yup
```

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔍 Form Validation Rules

| Field | Validation |
|---|---|
| Username | Required, minimum 3 and maximum 30 characters |
| Rating | Required, between 1 and 5 stars |
| Comment | Required, minimum 10 and maximum 500 characters |

## 🎯 How It Works

1. Enter your username.
2. Select a rating from 1 to 5 stars.
3. Write your feedback in the comment box.
4. Submit the form.
5. Formik and Yup validate the entered information.
6. If validation succeeds, the feedback appears in the Customer Reviews section.
7. The form resets automatically after submission.

## 📖 Learning Outcomes

Through this project, I practised:

- Building interactive forms with React.
- Managing form state using Formik.
- Implementing validation with Yup.
- Handling user input and form submission.
- Managing dynamic data with React's `useState`.
- Displaying user-generated content using conditional rendering.

## 🔮 Future Improvements

- Store feedback in MongoDB.
- Add backend API integration.
- Implement edit and delete review functionality.
- Add review filtering and sorting.
- Persist feedback after page refresh.

## 👨‍💻 Author

**Rony Adhikary**

- GitHub: [ronyadhikary250905-cloud](https://github.com/ronyadhikary250905-cloud)

---

⭐ If you find this project useful, consider giving it a star!
