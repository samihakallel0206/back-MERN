const express = require("express");
const { register, login } = require("../controllers/auth.controller");
const isAuth = require("../middleware/isAuth");
const { registerValidation, validation, loginValidation } = require("../middleware/validator");

const router = express.Router();

// router.get('/', (req, res) => {
//     res.status(200).json({msg:"Test de ma route user"})
// })

//pour enregister un nouveau utilisateur: Sign_up
router.post("/register", registerValidation(), validation, register);
//pour se connecter au compte user : Sign_in
router.post("/login", loginValidation(), validation, login);
// current pour identifier le user connecté avec le middleware
router.get('/current', isAuth, (req, res) => {
    res.json(req.user)
})

module.exports = router;
