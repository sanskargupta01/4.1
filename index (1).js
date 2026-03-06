const fs = require("fs");
const readline = require("readline");

// File to store data
const FILE = "employees.json";

// Load employees
let employees = [];
if (fs.existsSync(FILE)) {
    employees = JSON.parse(fs.readFileSync(FILE));
}

// Save employees
function saveData() {
    fs.writeFileSync(FILE, JSON.stringify(employees, null, 2));
}

// Create readline interface
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Menu
function menu() {
    console.log("\n--- Employee Management System ---");
    console.log("1. Add Employee");
    console.log("2. View Employees");
    console.log("3. Update Employee");
    console.log("4. Delete Employee");
    console.log("5. Search Employee by Name");
    console.log("6. Search Employee by ID");
    console.log("7. Exit"); 

    rl.question("Enter your choice: ", (choice) => {
        switch (choice) {
            case "1": addEmployee(); break;
            case "2": viewEmployees(); break;
            case "3": updateEmployee(); break;
            case "4": deleteEmployee(); break;
            case "5": searchEmployee(); break;
            case "6": searchEmployeeById(); break;
            case "7":
                console.log("Exiting program... ");
                rl.close();
                break;
            default:
                console.log("Invalid choice!");
                menu();
        }
    });
}

// Add employee
function addEmployee() {
    rl.question("Enter ID: ", (id) => {
        rl.question("Enter Name: ", (name) => {
            rl.question("Enter Salary: ", (salary) => {

                if (!id || !name || isNaN(salary)) {
                    console.log("Invalid input!");
                    return menu();
                }

                employees.push({ id, name, salary: Number(salary) });
                saveData();
                console.log("Employee Added!");
                menu();
            });
        });
    });
}

// View employees
function viewEmployees() {
    console.log("\nEmployee List:");
    console.table(employees);
    menu();
}

// Update employee
function updateEmployee() {
    rl.question("Enter ID to update: ", (id) => {
        let emp = employees.find(e => e.id === id);

        if (!emp) {
            console.log("Employee not found!");
            return menu();
        }

        rl.question("Enter new Name: ", (name) => {
            rl.question("Enter new Salary: ", (salary) => {

                if (!name || isNaN(salary)) {
                    console.log("Invalid input!");
                    return menu();
                }

                emp.name = name;
                emp.salary = Number(salary);
                saveData();
                console.log("Employee Updated!");
                menu();
            });
        });
    });
}

// Delete employee
function deleteEmployee() {
    rl.question("Enter ID to delete: ", (id) => {
        employees = employees.filter(e => e.id !== id);
        saveData();
        console.log("Employee Deleted!");
        menu();
    });
}

// Search employee by name
function searchEmployee() {
    rl.question("Enter name to search: ", (searchName) => {

        let results = employees.filter(e =>
            e.name.toLowerCase().includes(searchName.toLowerCase())
        );

        if (results.length === 0) {
            console.log("No employee found!");
        } else {
            console.log("\nSearch Results:");
            console.table(results); 
        }

        menu();
    });
}

// Search employee by ID
function searchEmployeeById() {
    rl.question("Enter ID to search: ", (id) => {

        let emp = employees.find(e => e.id === id);

        if (!emp) {
            console.log("Employee not found!");
        } else {
            console.log("\nEmployee Found:");
            console.table([emp]);
        }

        menu();
    });
}

// Start program
menu();