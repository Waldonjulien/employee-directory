import express from "express";
import employees from "#db/employees";
const app = express();
app.use((req, res, next) => {
  console.log(req.ip);
  next();
});

app.get("/", (req, res, next) => {
  res.status(200).send("Hello employees!");
});

app.get("/employees", (req, res, next) => {
  res.status(200).json(employees);
});

app.get("/employees/random", (req, res, next) => {
  if (!employees.length) {
    res.status(404).send("No employees found");
  } else {
    const randomEmployee = employees[Math.floor(Math.random() * employees.length)];
    res.status(200).json(randomEmployee);
  }
});

app.get("/employees/:id", (req, res) => {
  const { id } = req.params;
  const employee = employees.find((employee) => employee.id === parseInt(id));

  if (!employee) {
    res.status(404).send("There is no employee with that ID");
  } else {
    res.status(200).json(employee);
  }
});

export default app;
