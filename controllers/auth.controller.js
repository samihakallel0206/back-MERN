const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

//controlleur pour faire le sign_up d'un nouveau utilisateur
exports.register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const foundUser = await User.findOne({ email });
    //verification que l'email n'existe pas dans ma BD
    if (foundUser) {
      return res
        .status(400)
        .json({ errors: [{ msg: "Email should be unique!" }] });
    }
    //dans le cas où user n'existe pas encore
    // const newUser = new User({ ...req.body });
    //pour crypter le mot de passe
    const saltRound = 10;
    const hashPassword = await bcrypt.hash(password, saltRound);
    //construire le doc et enregister dans la BD
    const newUser = new User({ name, email, password: hashPassword });
    await newUser.save();
    //on creé le token associé à l'user, le développeur avec une durée
    const token = jwt.sign(
      {
        id: newUser._id,
      },
      process.env.SECRET_KEY,
      { expiresIn: "2h" }
    );
    //response
    res.status(201).json({
      success: [{ msg: "Registered successfully!!" }],
      user: newUser,
      token,
    });
  } catch (error) {
    res.status(400).json({ errors: [{ msg: "Can't register" }], error });
  }
};
//controlleur pour se connecter
exports.login = async (req, res) => {
  try {
    //la requete pour se connecter
    const { email, password } = req.body;
    //je verifie est ce que l'email existe
    const foundUser = await User.findOne({ email });
    //email erroné ou n'existe pas
    if (!foundUser) {
      return res.status(404).json({ errors: [{ msg: "Bad Credentials1!!" }] });
    }
    // decryptage du mot de passe
    const checkPassword = await bcrypt.compare(password, foundUser.password);
    if (!checkPassword) {
      return res.status(401).json({ errors: [{ msg: "Bad Credentials2!!" }] });
    }
    //token
    const token = jwt.sign({ id: foundUser._id }, process.env.SECRET_KEY, {
      expiresIn: "2h",
    });
    res
      .status(200)
      .json({
        success: [{ msg: "Login successfully" }],
        user: foundUser,
        token,
      });
  } catch (error) {
    res.status(400).json({ errors: [{ msg: "Can't connect" }], error });
  }
};
