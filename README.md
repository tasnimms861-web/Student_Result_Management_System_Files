Student Result Management System
1. Project Overview
The Student Result Management System is a web-based application created with HTML, CSS, and JavaScript. It uses modern JavaScript features, DOM manipulation, event listeners, and browser LocalStorage to manage student academic information. Users can enter student details, record subject-wise marks, and view calculated results. The application automatically determines total scores, average marks, and grades. It also includes searching, filtering, and record management facilities. All student data is stored in the browser, making it possible to access previously saved records even after refreshing the page.
2. Features
- Student Registration: Enter student names, IDs, and academic details.
- Marks Entry: Input marks for different subjects.
- Automatic Grade Calculation: Generate grades based on obtained marks.
- Result Summary: Show total and average marks for each student.
- Live Search: Find student records using names or IDs.
- Grade-Based Filter: View students according to their grades.
- Record Management: Remove unwanted student information.
- ID Verification: Check existing IDs before adding new records.
- Class Performance: Show the average performance of the entire class.
- Data Saving: Keep records stored through browser LocalStorage.
- Responsive Layout: Make the application suitable for different screen sizes.
3. Project Structure
Student-Result-Management/
│
├── index.html
│   └── Creates the webpage structure,
│       student form and result section.
│
├── style.css
│   └── Controls page appearance,
│       layout, colors and responsiveness.
│
└── script.js
    └── Handles student records,
        mark calculations, searching,
        filtering and data storage.
