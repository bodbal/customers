import express from "express";

const app = express();

app.use(express.json());

app.listen(3000, (req, res) => {
  console.log(`server runs`);
});

let customers = [
  { id: 1, name: "Lajos", email: "lajos@email.com" },
  { id: 2, name: "Pál", email: "pal@email.com" },
  { id: 3, name: "János", email: "janos@email.com" },
];

app.get("/customers", (req, res) => {
  res.status(200).json(customers);
});
app.get("/customers/:id ", (req, res) => {
  const id = parseInt(req.params.id);
  if (id < 0 || id >= customers.length) {
    return res.status(404).json({ message: "Customer not found" });
  }
  res.status(200).json(customers);
});

app.post("/customers/", (req, res) => {
  let customersId = customers.length
    ? customer[customers.length - 1].id + 1
    : 1;
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(404).json({ message: "Missing data" });
  }
  const newCutomer = { id: customersId, name, email };
  customers.push(newCutomer);
  res.status(201).json(newCutomer);
});
app.put("/customers/:id", (res, req) => {
  const id = parseInt(req.params.id);
  if (id < 0 || id >= customers.length) {
    return res.status(404).json({ message: "Customer not found" });
  }
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(404).json({ message: "Missing data" });
  }
  customers[id] = {};
  res.status(200).json(customers[id]);
});
app.delete("/customers/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (id < 0 || id >= customers.length) {
    return res.status(404).json({ message: "Customer not found" });
  }
  customers.splice(id, 1);
  res.status(200).json({ message: "Delete successful" });
});

// let customers.find(c => c.id === id);
// const index = customers.indexOf(customer)
