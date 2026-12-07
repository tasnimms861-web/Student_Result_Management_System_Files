// Student Result Management System

// Get HTML Elements
const resultForm = document.getElementById("resultForm");
const studentName = document.getElementById("studentName");
const studentId = document.getElementById("studentId");

const english = document.getElementById("english");
const math = document.getElementById("math");
const computer = document.getElementById("computer");

const message = document.getElementById("message");
const summary = document.getElementById("summary");
const resultTable = document.getElementById("resultTable");

const searchInput = document.getElementById("searchInput");
const gradeFilter = document.getElementById("gradeFilter");

// Load students from LocalStorage
let students = JSON.parse(localStorage.getItem("students")) || [];


// Function to Calculate Grade
function calculateGrade(average) {

    if (average >= 80) {
        return "A+";
    }
    else if (average >= 70) {
        return "A";
    }
    else if (average >= 60) {
        return "A-";
    }
    else if (average >= 50) {
        return "B";
    }
    else if (average >= 40) {
        return "C";
    }
    else {
        return "F";
    }
}


// Function to Save Data
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}


// Function to Display Students
function displayStudents(data = students) {

    resultTable.innerHTML = "";

    data.forEach(function(student) {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.id}</td>
            <td>${student.total}</td>
            <td>${student.average.toFixed(2)}</td>
            <td>${student.grade}</td>
            <td>
                <button onclick="deleteStudent('${student.id}')">
                    Delete
                </button>
            </td>
        `;

        resultTable.appendChild(row);
    });

    calculateClassAverage();
}


// Function to Add Student
resultForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();
    const id = studentId.value.trim();

    const eng = Number(english.value);
    const mat = Number(math.value);
    const comp = Number(computer.value);

    // Validate Empty Fields
    if (
        name === "" ||
        id === "" ||
        english.value === "" ||
        math.value === "" ||
        computer.value === ""
    ) {
        message.textContent = "Please fill in all fields!";
        return;
    }

    // Validate Marks
    if (
        !Number.isFinite(eng) || eng < 0 || eng > 100 ||
        !Number.isFinite(mat) || mat < 0 || mat > 100 ||
        !Number.isFinite(comp) || comp < 0 || comp > 100
    ) {
        message.textContent = "Marks must be between 0 and 100!";
        return;
    }

    // Validate Name
    if (!/^[a-zA-Z ]+$/.test(name)) {
        message.textContent = "Please enter a valid student name!";
        return;
    }

    // Prevent Duplicate Student ID
    const duplicate = students.find(function(student) {
        return student.id.toLowerCase() === id.toLowerCase();
    });

    if (duplicate) {
        message.textContent = "Student ID already exists!";
        return;
    }

    // Calculate Total Marks
    const total = eng + mat + comp;

    // Calculate Average Marks
    const average = total / 3;

    // Calculate Grade
    const grade = calculateGrade(average);

    // Create Student Object
    const student = {
        name: name,
        id: id,
        english: eng,
        math: mat,
        computer: comp,
        total: total,
        average: average,
        grade: grade
    };

    // Add Student to Array
    students.push(student);

    // Save Data
    saveData();

    // Display Results
    displayStudents();

    // Success Message
    message.textContent = "Student result added successfully!";

    // Reset Form
    resultForm.reset();

});


// Function to Search Students
searchInput.addEventListener("input", function() {

    filterStudents();

});


// Function to Filter Students by Grade
gradeFilter.addEventListener("change", function() {

    filterStudents();

});


// Search and Filter Function
function filterStudents() {

    const searchValue = searchInput.value.toLowerCase();
    const selectedGrade = gradeFilter.value;

    const filteredStudents = students.filter(function(student) {

        const matchName = student.name.toLowerCase().includes(searchValue);

        const matchId = student.id.toLowerCase().includes(searchValue);

        const matchGrade =
            selectedGrade === "All" ||
            student.grade === selectedGrade;

        return (matchName || matchId) && matchGrade;

    });

    displayStudents(filteredStudents);

}


// Function to Delete Student
function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {

        students = students.filter(function(student) {
            return student.id !== id;
        });

        saveData();

        filterStudents();

        message.textContent = "Student deleted successfully!";
    }

}


// Function to Calculate Class Average
function calculateClassAverage() {

    if (students.length === 0) {

        summary.innerHTML = "No student records available.";
        return;

    }

    const totalAverage = students.reduce(function(sum, student) {

        return sum + student.average;

    }, 0);

    const classAverage = totalAverage / students.length;

    summary.innerHTML = `
        <h3>Class Summary</h3>
        <p>Total Students: ${students.length}</p>
        <p>Class Average: ${classAverage.toFixed(2)}</p>
    `;

}
displayStudents();