const express = require("express");
require("dotenv").config();

const app = express();

app.use(express.json());

const connectDB = require("./config/connectDB");
connectDB();

//pour l'authentification
app.use("/api/user", require("./routes/auth.route"));
// le middleware qui prend en charge les routes de l'admin
app.use("/api/admin", require("./routes/admin.route"));
//le middleware qui prend en charge les routes des produits
app.use("/api/product", require("./routes/product.route"));


//middleware  pour le déploiement
app.use((req, res) => {
  res.send("API is running!!")
})

const PORT = process.env.PORT || 5000;
app.listen(PORT, (err) =>
  err
    ? console.log(err)
    : console.log(`the server is running on http://localhost:${PORT} 👌`)
);
