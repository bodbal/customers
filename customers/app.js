import express from "express";

const app = express();

app.use(express.json());

app.listen(3000, (req, res) => {
  console.log(`server runs`);
});

let cutomers = [
  { id: 1, name: "Lajos", email: "lajos@email.com" },
  { id: 2, name: "Pál", email: "pal@email.com" },
  { id: 3, name: "János", email: "janos@email.com" },
];

app.get("/customers", (req, res) => {
  res.json(cutomers);
});
app.get("/customers/:id ", (req, res) => {
  const id = req.params.id;
  if (id < 0 || id >= customers.length) {
    return res.status(404).json({ message: "Customer not found" });
  }
  res.status(200).json(customers);
});

app.post("/cusomers/", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(404).json({ message: "Missing data" });
  }
  const newCutomer = { name, email };
  customer.push(newCutomer);
  res.status(201).json(newCutomer);
});
app.put("/customers/:id", (res, req) => {
  const id = req.params.id;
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
  const id = req.params.id;
  if (id < 0 || id >= customers.length) {
    return res.status(404).json({ message: "Customer not found" });
  }
  customers.splice(id, 1);
  res.status(200).json({ message: "Delete successful" });
});
