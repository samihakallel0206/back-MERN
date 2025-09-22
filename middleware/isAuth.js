const jwt = require("jsonwebtoken");
const User = require("../models/User");

const isAuth = async (req, res, next) => {
  try {
    // token existe ?
    const token = req.headers["authorization"];
    if (!token) {
      return res.status(400).json({ errors: [{ msg: "No Token" }] });
    }
    //   dans le cas ou il ya un token
    const decode = jwt.verify(token, process.env.SECRET_KEY);
    //je cherche dans la BD la personne avec le id du decode
    const foundUser = await User.findOne({ _id: decode.id });
    //le cas ou il n'existe pas
    if (!foundUser) {
     return res.status(400).json({ errors: [{ msg: "User not found" }] });
    }
    //trouver
    req.user = foundUser;
    next();
  } catch (error) {
    res.status(400).json({ errors: [{ msg: "Can't verify!!!" }] , error});
  }
};

module.exports = isAuth