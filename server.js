const express = require("express");
const app = express();
const port = 3000;
const userRoutes = require("./routes/userRoutes");
const articleRoutes = require("./routes/articleRoutes");

// app.set("view engine", "ejs");
app.use(express.json());
app.use("/users", userRoutes);
app.use("/articles", articleRoutes);
// app.get("/", (req, res) => {
//   res.send("Hello World!");
// });

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
