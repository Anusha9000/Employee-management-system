let employees =
JSON.parse(localStorage.getItem("employees")) || [];

displayEmployees();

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

    let employee = {
        id: employees.length > 0
            ? employees[employees.length - 1].id + 1
            : 1,
        name: name,
        age: age,
        department: department,
        salary: salary
    };

    employees.push(employee);

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    clearForm();
    displayEmployees();
}

function displayEmployees() {

    let table =
    document.getElementById("employeeTable");

    table.innerHTML = "";

    employees.forEach(function(emp) {

        table.innerHTML += `
        <tr>
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.age}</td>
            <td>${emp.department}</td>
            <td>₹${emp.salary}</td>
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

    document.getElementById("empCount").innerText =
    "Total Employees: " + employees.length;
}

function deleteEmployee(id) {

    if (
        !confirm(
            "Are you sure you want to delete this employee?"
        )
    ) {
        return;
    }

    employees =
    employees.filter(function(emp) {
        return emp.id !== id;
    });

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    displayEmployees();
}

function editEmployee(id) {

    let employee =
    employees.find(function(emp) {
        return emp.id === id;
    });

    document.getElementById("empName").value =
    employee.name;

    document.getElementById("empAge").value =
    employee.age;

    document.getElementById("empDepartment").value =
    employee.department;

    document.getElementById("empSalary").value =
    employee.salary;

    employees =
    employees.filter(function(emp) {
        return emp.id !== id;
    });

    localStorage.setItem(
        "employees",
        JSON.stringify(employees)
    );

    displayEmployees();
}

function searchEmployee() {

    let searchValue =
    document.getElementById("search")
    .value.toLowerCase();

    let rows =
    document.querySelectorAll("#employeeTable tr");

    rows.forEach(function(row) {

        let employeeName =
        row.children[1]
        .textContent
        .toLowerCase();

        if (
            employeeName.includes(searchValue)
        ) {
            row.style.display = "";
        }
        else {
            row.style.display = "none";
        }
    });
}

function clearForm() {

    document.getElementById("empName").value = "";
    document.getElementById("empAge").value = "";
    document.getElementById("empDepartment").value = "";
    document.getElementById("empSalary").value = "";
}