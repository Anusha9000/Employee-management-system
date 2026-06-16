let employees =
JSON.parse(localStorage.getItem("employees")) || [];

let editId = null;

displayEmployees();

/* Add / Update Employee */

function addEmployee() {

    let name =
    document.getElementById("empName").value.trim();

    let age =
    document.getElementById("empAge").value;

    let department =
    document.getElementById("empDepartment").value;

    let salary =
    document.getElementById("empSalary").value;

    if (
        name === "" ||
        age === "" ||
        department === "" ||
        salary === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    if (editId !== null) {

        let employee =
        employees.find(emp => emp.id === editId);

        employee.name = name;
        employee.age = age;
        employee.department = department;
        employee.salary = salary;

        editId = null;

        document.getElementById("addBtn")
        .innerText = "Add Employee";

    } else {

        let employee = {
            id:
                employees.length > 0
                ? Math.max(...employees.map(emp => emp.id)) + 1
                : 1,
            name: name,
            age: age,
            department: department,
            salary: salary
        };

        employees.push(employee);
    }

    saveData();
    clearForm();
    displayEmployees();
}

/* Display Employees */

function displayEmployees() {

    let table =
    document.getElementById("employeeTable");

    table.innerHTML = "";

    if (employees.length === 0) {

        table.innerHTML = `
            <tr>
                <td colspan="6" class="empty-row">
                    No Employees Found
                </td>
            </tr>
        `;

        updateStats();
        return;
    }

    employees.forEach(function(emp) {

        table.innerHTML += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.age}</td>
                <td>${emp.department}</td>
                <td>₹${Number(emp.salary).toLocaleString()}</td>
                <td>

                    <button
                        class="edit-btn"
                        onclick="editEmployee(${emp.id})">
                        Edit
                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteEmployee(${emp.id})">
                        Delete
                    </button>

                </td>
            </tr>
        `;
    });

    updateStats();
}

/* Edit Employee */

function editEmployee(id) {

    let employee =
    employees.find(emp => emp.id === id);

    document.getElementById("empName").value =
    employee.name;

    document.getElementById("empAge").value =
    employee.age;

    document.getElementById("empDepartment").value =
    employee.department;

    document.getElementById("empSalary").value =
    employee.salary;

    editId = id;

    document.getElementById("addBtn")
    .innerText = "Update Employee";
}

/* Delete Employee */

function deleteEmployee(id) {

    let confirmDelete =
    confirm(
        "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) {
        return;
    }

    employees =
    employees.filter(emp => emp.id !== id);

    saveData();
    displayEmployees();
}

/* Search Employee */

function searchEmployee() {

    let searchValue =
    document.getElementById("search")
    .value
    .toLowerCase();

    let rows =
    document.querySelectorAll("#employeeTable tr");

    rows.forEach(function(row) {

        if (row.children.length > 1) {

            let employeeName =
            row.children[1]
            .textContent
            .toLowerCase();

            if (
                employeeName.includes(searchValue)
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        }
    });
}

/* Department Filter */

function filterDepartment() {

    let department =
    document.getElementById("filterDepartment").value;

    let rows =
    document.querySelectorAll("#employeeTable tr");

    rows.forEach(function(row) {

        if (row.children.length > 3) {

            let rowDepartment =
            row.children[3].textContent;

            if (
                department === "" ||
                rowDepartment === department
            ) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        }
    });
}

/* Sort Employees */

function sortEmployees() {

    employees.sort(function(a, b) {

        return a.name.localeCompare(b.name);

    });

    saveData();
    displayEmployees();
}

/* Statistics */

function updateStats() {

    document.getElementById("empCount")
    .innerText = employees.length;

    let totalSalary = 0;

    employees.forEach(function(emp) {

        totalSalary += Number(emp.salary);

    });

    document.getElementById("salaryTotal")
    .innerText =
    "₹" + totalSalary.toLocaleString();
}

/* Export JSON */

function exportData() {

    let data =
    JSON.stringify(employees, null, 2);

    let blob =
    new Blob(
        [data],
        { type: "application/json" }
    );

    let link =
    document.createElement("a");

    link.href =
    URL.createObjectURL(blob);

    link.download =
    "employees.json";

    link.click();
}

/* Save Local Storage */

function saveData() {

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );
}

/* Clear Form */

function clearForm() {

    document.getElementById("empName").value = "";
    document.getElementById("empAge").value = "";
    document.getElementById("empDepartment").value = "";
    document.getElementById("empSalary").value = "";

    document.getElementById("addBtn")
    .innerText = "Add Employee";

    editId = null;
}