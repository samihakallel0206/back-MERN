const jwt = require("jsonwebtoken");
const User = require("../models/User");

const isAdmin = async (req, res, next) => {
  try {
    //token
    const token = req.headers["authorization"];
    if (!token) {
      return res.status(400).json({ msg: "Pas de token!" });
    }
    //le token correspond à un user de ma collection
    const decode = jwt.decode(token, process.env.SECRET_KEY);
    const foundUser = await User.findOne({ _id: decode.id });
    if (!foundUser) {
      return res.status(400).json({ msg: "utilisateur Introuvable!" });
    }
    //verification que c'est l'admin
    if (!foundUser.isAdmin) {
      return res.status(400).json({ msg: "Not Admin!!! " });
    }
    req.user = foundUser;
    next();
  } catch (error) {
    res.status(400).json({ msg: "Impossible de vérifier", error });
  }
};

module.exports = isAdmin