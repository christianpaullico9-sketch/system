let students = [];
const users = [];

const loginSection = document.getElementById("loginSection");
const registerSection = document.getElementById("registerSection");
const mainButtons = document.getElementById("mainButtons");

// Toggle Register/Login
document.getElementById("showRegister").addEventListener("click", () => {
    loginSection.classList.add("hidden");
    registerSection.classList.remove("hidden");
});
document.getElementById("showLogin").addEventListener("click", () => {
    registerSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
});

// ===== REGISTER =====
document.getElementById("registerBtn").addEventListener("click", () => {
    const username = document.getElementById("regUsername").value.trim();
    const password = document.getElementById("regPassword").value;
    const confirm = document.getElementById("regConfirmPassword").value;

    if (!username || !password || !confirm) {
        alert("Please fill in all fields!");
        return;
    }

    if (password !== confirm) {
        alert("Passwords do not match!");
        return;
    }

    if (users.some(u => u.username === username)) {
        alert("Username already exists!");
        return;
    }

    users.push({ username, password });
    alert("Registered successfully!");

    // Clear fields
    document.getElementById("regUsername").value = "";
    document.getElementById("regPassword").value = "";
    document.getElementById("regConfirmPassword").value = "";

    registerSection.classList.add("hidden");
    loginSection.classList.remove("hidden");
});

// ===== LOGIN =====
document.getElementById("loginBtn").addEventListener("click", () => {
    const username = document.getElementById("loginUsername").value.trim();
    const password = document.getElementById("loginPassword").value;

    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
        alert("Login successful!");
        loginSection.classList.add("hidden");
        mainButtons.classList.remove("hidden");
    } else {
        alert("Invalid credentials");
    }
});

// Toggle password visibility
function togglePassword(inputId, icon) {
    const input = document.getElementById(inputId);
    if (input.type === "password") {
        input.type = "text";
        icon.classList.replace("fa-eye", "fa-eye-slash");
    } else {
        input.type = "password";
        icon.classList.replace("fa-eye-slash", "fa-eye");
    }
}

// Tab switching
const buttons = document.querySelectorAll(".top-buttons button[data-target]");
const sections = document.querySelectorAll(".tab-content");
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-target");
        sections.forEach(section => {
            section.id === target ? section.classList.remove("hidden") : section.classList.add("hidden");
        });
    });
});

// Exit
document.getElementById("btnExit").addEventListener("click", () => {
    if (confirm("Are you sure you want to exit?")) window.close();
});

// ===== STUDENT CRUD =====
document.getElementById("saveStudent").addEventListener("click", () => {
    const id = document.getElementById("id").value.trim();
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const year = document.getElementById("year").value.trim();
    const age = document.getElementById("age").value.trim();

    if (!id || !name || !course || !year || !age) {
        alert("Please fill in all fields!");
        return;
    }

    if (students.some(s => s.id === id)) {
        alert("Student ID already exists!");
        return;
    }

    students.push({ id, name, course, year, age });
    alert("Student added successfully!");
    renderTable();
    document.getElementById("id").value = "";
    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
    document.getElementById("year").value = "";
    document.getElementById("age").value = "";
});

function renderTable() {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";
    students.forEach(s => {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${s.id}</td><td>${s.name}</td><td>${s.course}</td><td>${s.year}</td><td>${s.age}</td>`;
        tbody.appendChild(row);
    });
}

document.getElementById("searchStudentBtn").addEventListener("click", () => {
    const query = document.getElementById("searchInput").value.trim().toLowerCase();
    const tbody = document.getElementById("searchBody");
    tbody.innerHTML = "";

    if (!query) {
        alert("Enter ID or Name to search!");
        return;
    }

    const results = students.filter(s => s.id.toLowerCase() === query || s.name.toLowerCase().includes(query));
    if (results.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5">No student found</td></tr>';
        return;
    }

    results.forEach(s => {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${s.id}</td><td>${s.name}</td><td>${s.course}</td><td>${s.year}</td><td>${s.age}</td>`;
        tbody.appendChild(row);
    });
});

document.getElementById("updateStudentBtn").addEventListener("click", () => {
    const id = document.getElementById("updateId").value.trim();
    const course = document.getElementById("updateCourse").value.trim();
    const year = document.getElementById("updateYear").value.trim();
    const age = document.getElementById("updateAge").value.trim();

    const student = students.find(s => s.id === id);
    if (!student) { alert("Student not found!"); return; }

    if (course) student.course = course;
    if (year) student.year = year;
    if (age) student.age = age;

    alert("Student updated successfully!");
    document.getElementById("updateId").value = "";
    document.getElementById("updateCourse").value = "";
    document.getElementById("updateYear").value = "";
    document.getElementById("updateAge").value = "";
    renderTable();
});

document.getElementById("deleteStudentBtn").addEventListener("click", () => {
    const id = document.getElementById("deleteId").value.trim();
    const index = students.findIndex(s => s.id === id);
    if (index === -1) { alert("Student not found!"); return; }

    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);
        alert("Student deleted successfully!");
        document.getElementById("deleteId").value = "";
        renderTable();
    }
});