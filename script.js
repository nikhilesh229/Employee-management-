
let employees = JSON.parse(localStorage.getItem("employees")) || [];
let editId = null;

function saveData() {
    localStorage.setItem("employees", JSON.stringify(employees));
}

function showForm() {
    document.getElementById("formBox").style.display = "block";
    document.getElementById("formBox").scrollIntoView({
        behavior: "smooth"
    });
}

function hideForm() {
    document.getElementById("formBox").style.display = "none";
    document.getElementById("employeeForm").reset();
    editId = null;
    document.getElementById("formTitle").innerText = "＋ Add New Employee";
}

document.getElementById("employeeForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let employee = {
        id: editId || Date.now(),
        name: document.getElementById("name").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value,
        department: document.getElementById("department").value,
        designation: document.getElementById("designation").value.trim(),
        salary: Number(document.getElementById("salary").value)
    };

    if (editId) {
        employees = employees.map(emp =>
            emp.id === editId ? employee : emp
        );
    } else {
        employees.push(employee);
    }

    saveData();
    renderEmployees();
    hideForm();
});

function renderEmployees() {
    const list = document.getElementById("employeeList");
    const search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    const filtered = employees.filter(emp =>
        emp.name.toLowerCase().includes(search) ||
        emp.email.toLowerCase().includes(search) ||
        emp.department.toLowerCase().includes(search)
    );

    document.getElementById("emptyMessage").style.display =
        filtered.length ? "none" : "block";

    filtered.forEach(emp => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        const name = document.createElement("div");
        name.className = "employee-name";
        name.textContent = emp.name;

        const id = document.createElement("div");
        id.className = "employee-id";
        id.textContent = "ID: " + String(emp.id).slice(-6);

        nameCell.append(name, id);
        row.appendChild(nameCell);

        [
            emp.email,
            emp.department,
            emp.designation,
            "₹" + emp.salary.toLocaleString("en-IN")
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        const status = document.createElement("span");
        status.className = "status";
        status.textContent = "● Active";
        statusCell.appendChild(status);
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");

        const edit = document.createElement("button");
        edit.className = "edit-btn";
        edit.textContent = "Edit";
        edit.onclick = () => editEmployee(emp.id);

        const remove = document.createElement("button");
        remove.className = "delete-btn";
        remove.textContent = "Delete";
        remove.onclick = () => deleteEmployee(emp.id);

        actionCell.append(edit, remove);
        row.appendChild(actionCell);

        list.appendChild(row);
    });

    document.getElementById("total").textContent = employees.length;
    document.getElementById("active").textContent = employees.length;

    document.getElementById("departments").textContent =
        new Set(employees.map(emp => emp.department)).size;
}

function editEmployee(id) {
    const emp = employees.find(emp => emp.id === id);

    if (!emp) return;

    editId = id;

    document.getElementById("name").value = emp.name;
    document.getElementById("email").value = emp.email;
    document.getElementById("phone").value = emp.phone;
    document.getElementById("department").value = emp.department;
    document.getElementById("designation").value = emp.designation;
    document.getElementById("salary").value = emp.salary;

    document.getElementById("formTitle").innerText = "✎ Update Employee";

    showForm();
}

function deleteEmployee(id) {
    if (confirm("Are you sure you want to delete this employee?")) {
        employees = employees.filter(emp => emp.id !== id);
        saveData();
        renderEmployees();
    }
}

document.getElementById("search").addEventListener("input", renderEmployees);

renderEmployees();
