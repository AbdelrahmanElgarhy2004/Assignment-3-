const express = require("express");
const fs = require("node:fs/promises");
const app = express();
app.use(express.json());

//Create an API that adds a new user to your users stored in a JSON file.
app.post("/user", async (req, res) => {
  let data = await fs.readFile("./users.json", { encoding: "utf-8" });
  data = JSON.parse(data);
  let body = req.body;
  const userExist = data.find((user) => user.email === body.email);

  if (userExist) {
    return res.send({ message: "Email already exists", success: false });
  }

  data.push(body);

  await fs.writeFile("./users.json", JSON.stringify(data, null, 2));

  return res.send({
    message: "User added successfully",
    success: true,
  });
});

//Create an API that updates an existing user by ID.
app.patch("/user/:id", async (req, res) => {
  let data = await fs.readFile("./users.json", { encoding: "utf-8" });
  data = JSON.parse(data);
  let body = req.body;
  const id = req.params.id;
  const user = data.find((item) => item.id == id);

  if (!user) {
    return res.send({ message: "User ID not found" });
  }

  Object.assign(user, body);
  await fs.writeFile("./users.json", JSON.stringify(data, null, 2));

  return res.send({
    message: "User updated successfully",
    success: true,
  });
});

// Create an API that deletes a User by ID.
app.delete("/user/:id", async (req, res) => {
  let data = await fs.readFile("./users.json", { encoding: "utf-8" });
  data = JSON.parse(data);
  const id = req.params.id;
  const user = data.find((item) => item.id == id);

  if (!user) {
    return res.send({
      message: "User ID not found",
      success: false,
    });
  }

  data = data.filter((item) => item.id != id);
  await fs.writeFile("./users.json", JSON.stringify(data, null, 2));

  return res.send({
    message: "User deleted successfully",
    success: true,
  });
});

// Create an API that gets a user by their name.
// app.get("/user/:getByName", async (req, res) => {
//   let data = await fs.readFile("./users.json", { encoding: "utf-8" });

//   data = JSON.parse(data);
//   const getByName = req.params.getByName;

//   const user = data.find(
//     (item) => item.name.toLowerCase() == getByName.toLowerCase(),
//   );

//   if (!user) {
//     return res.send({
//       message: "User name not found",
//       success: false,
//     });
//   }

//   return res.send({
//     user,
//   });
// });

// Create an API that gets all users from the JSON file.
app.get("/user", async (req, res) => {
  let data = await fs.readFile("./users.json", { encoding: "utf-8" });
  data = JSON.parse(data);
  return res.send(data);
});

//Create an API that gets all users from the JSON file.
app.get("/user/filter", async (req, res) => {
  let data = await fs.readFile("./users.json", {
    encoding: "utf-8",
  });

  data = JSON.parse(data);

  const minAge = Number(req.query.minAge);

  const users = data.filter((item) => item.age >= minAge);

  if (users.length === 0 ) {
    return res.send({
      message: "no user found",
      success: false,
    });
  }

  return res.send({
    users,
  });
});

//Create an API that gets User by ID.
app.get("/user/:id", async (req, res) => {
  let data = await fs.readFile("./users.json", { encoding: "utf-8" });
  data = JSON.parse(data);
  const id = req.params.id;
  const user = data.find((item) => item.id == id);

  if (!user) {
    return res.send({
      message: "User not found",
      success: false,
    });
  }

  return res.send(user);
});

app.listen(3000, () => {
  console.log("Server run successfully on port 3000");
});
