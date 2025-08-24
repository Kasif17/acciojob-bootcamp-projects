    const empName = document.getElementById("empName");
    const empProfession = document.getElementById("empProfession");
    const empAge = document.getElementById("empAge");
    const addUserBtn = document.getElementById("addUserBtn");
    const formMessage = document.getElementById("formMessage");
    const employeeList = document.getElementById("employeeList");

    let employees = [];
    let idCounter = 1;

    // Render Employees
    function renderEmployees() {
      employeeList.innerHTML = "";
      if (employees.length === 0) {
        employeeList.innerHTML = `<p class="empty-msg">You have 0 Employees</p>`;
        return;
      }

      employees.forEach(emp => {
        const item = document.createElement("div");
        item.classList.add("employee-item");

        item.innerHTML = `
          <div>
            <strong>${emp.id}.</strong> ${emp.name} | ${emp.profession} | ${emp.age} years
          </div>
          <button class="btn btn-delete" onclick="deleteEmployee(${emp.id})">Delete</button>
        `;
        employeeList.appendChild(item);
      });
    }

    // Add Employee
    addUserBtn.addEventListener("click", () => {
      const name = empName.value.trim();
      const profession = empProfession.value.trim();
      const age = empAge.value.trim();

      if (!name || !profession || !age) {
        formMessage.textContent = "Error : Please make sure all the fields are filled before adding in an employee!";
        formMessage.className = "message error";
        return;
      }

      const newEmp = {
        id: idCounter++,
        name,
        profession,
        age
      };

      employees.push(newEmp);
      formMessage.textContent = "Success : Employee Added!";
      formMessage.className = "message success";

      // Reset inputs
      empName.value = "";
      empProfession.value = "";
      empAge.value = "";

      renderEmployees();
    });

    // Delete Employee
    function deleteEmployee(id) {
      employees = employees.filter(emp => emp.id !== id);
      renderEmployees();
    }

    // Initial render
    renderEmployees();