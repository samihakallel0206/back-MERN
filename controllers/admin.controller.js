const User = require("../models/User");
//la recherche de tous les utilisateurs
exports.getAllUsers = async (req, res) => {
  try {
    const listUsers = await User.find();
    res.status(200).json({ msg: "La liste des utilisateurs est:", listUsers });
  } catch (error) {
    res
      .status(400)
      .json({ msg: "Impossible de trouver les utilisateur!", error });
  }
};

//la suppression d'un utilisateur
exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const userToDel = await User.findByIdAndDelete(id);
    if (!userToDel) {
      return res.status(400).json({ msg: "User Not found" });
    }
    res
      .status(200)
      .json({
        msg: "suppression de l'utilisateur  faite avec succès!",
        userToDel,
      });
  } catch (error) {
    res
      .status(400)
      .json({ msg: "Impossible de supprimer l' utilisateur!", error });
  }
};
