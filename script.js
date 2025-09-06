document.getElementById("employeeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    addEmployee();
});
let employees = [];
let nextId = 1;
function showMessage(text, type) {
    const messageDiv = document.getElementById("message");
    messageDiv.textContent = text;
    messageDiv.className = "message " + type;

    setTimeout(() => {
        messageDiv.textContent = "";
        messageDiv.className = "message";
    }, 5000);
}
function renderEmployees() {
    const listDiv = document.getElementById("employeeList");
    listDiv.innerHTML = "";
    if (employees.length === 0) {
        listDiv.innerHTML = "<p style='color: gray;'>0 added employees.</p>";
        return;
    }
    employees.forEach(emp => {
        const card = document.createElement("div");
        card.className = "employee-card";
        const info = document.createElement("div");
        info.innerHTML = `
      <p><b>ID</b>: ${emp.id}</p>
      <p><b>Name</b>: ${emp.name}</p>
      <p><b>Profession</b>: ${emp.profession}</p>
      <p><b>Age</b>: ${emp.age}</p>
    `;
        const delBtn = document.createElement("button");
        delBtn.className = "delete-btn";
        delBtn.textContent = "Delete";
        delBtn.addEventListener("click", () => deleteEmployee(emp.id));
        card.appendChild(info);
        card.appendChild(delBtn);
        listDiv.appendChild(card);
    });
}
function addEmployee() {
    const name = document.getElementById("name").value.trim();
    const profession = document.getElementById("profession").value.trim();
    const age = document.getElementById("age").value.trim();
    if (!name || !profession || !age) {
        showMessage("Enter all details please.", "error");
        return;
    }
    const newEmployee = {
        id: nextId++,
        name,
        profession,
        age: parseInt(age, 10)
    };
    employees.push(newEmployee);
    showMessage("Employee added successfully.", "success");
    document.getElementById("name").value = "";
    document.getElementById("profession").value = "";
    document.getElementById("age").value = "";
    renderEmployees();
}
function deleteEmployee(id) {
    employees = employees.filter(emp => emp.id !== id);
    renderEmployees();
}
