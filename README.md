# 📝 React Notes App

A simple and interactive **Notes Application** built using **React**.  
This project focuses on core React concepts like **useState**, **form handling**, and **list rendering using map()** without using props, making it perfect for beginners.

---

## 🚀 Features

- Add notes with a **headline** and **details**
- Display notes dynamically using `map()`
- Delete individual notes
- Real-time input handling using controlled components
- Clean and minimal UI

---

## 🛠️ Technologies Used

- **React.js**
- **JavaScript (ES6)**
- **HTML5**
- **CSS3**

---

## 📌 Core Concepts Implemented

### 1️⃣ useState Hook
- Used to store and manage:
  - Note headline
  - Note description
  - List of notes
- All state management is handled **inside the component itself** (no props used).

### 2️⃣ Forms & Controlled Inputs
- `<input>` and `<textarea>` fields are controlled using `useState`
- `onChange` events update state in real time

### 3️⃣ Event Handling
- `onClick` used for:
  - Adding notes
  - Deleting notes
- `onChange` used for handling form inputs

### 4️⃣ map() Function
- Notes are rendered dynamically using the `map()` function
- Each note card is generated based on the state array

---

## 🧩 How It Works

1. User enters a **headline** and **details**
2. Clicking **Add Notes**:
   - Creates a new note object
   - Updates the notes array using `useState`
3. Notes appear under **Recent Notes**
4. Clicking **Delete** removes the selected note from the list

---

## 📸 Preview

![Project Preview](src/preview (3).png)

---

## 🧠 Learning Outcome

This project helped me understand:
- React state management using `useState`
- Handling forms in React
- Rendering lists with `map()`
- Managing UI updates without props
- Basic CRUD logic in React

---

## 🔮 Future Improvements

- Edit notes functionality
- Save notes using localStorage
- Better UI animations
- Responsive design

---

## 👩‍💻 Author

**Jahanvi Chauhan**  
Frontend Developer | React Learner  

---

⭐ If you like this project, don’t forget to give it a star!


