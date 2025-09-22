const express = require("express");
const {
  addProduct,
  allProduct,
  getOneProd,
  getMyProd,
  updateProd,
  deleteProd,
} = require("../controllers/prod.controller");
const isAuth = require("../middleware/isAuth");

const router = express.Router();

// un test pour bien commencer
// router.get("/test", (req, res) => res.status(200).json("test route produits"));
// creation d'un produit
router.post("/addProd", isAuth, addProduct);
//lister les produits
router.get("/all", allProduct);
//pour voir mes produits
router.get("/myprod", isAuth, getMyProd);
//pour voir un seul produit
//route dynamique avec la méthode get:::: la mettre en dernier
router.get("/:id", getOneProd);
//modification d'un prod
router.put("/:id", isAuth, updateProd);
//suppression d'un prod
router.delete('/:id', isAuth, deleteProd)

module.exports = router;
