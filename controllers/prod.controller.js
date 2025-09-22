const Product = require("../models/Product");
// rajouter un prod
exports.addProduct = async (req, res) => {
  try {
    const newProd = new Product({ ...req.body, addedBy: req.user.id });
    await newProd.save();
    res.status(200).json({ msg: "Produit rajoutée avec succes", newProd });
  } catch (error) {
    res
      .status(400)
      .json({ msg: "Echec, impossible de rajouter ce prod", error });
  }
};
//voir tous les prod
exports.allProduct = async (req, res) => {
  try {
    const listProd = await Product.find();
    res.status(200).json({ msg: "liste de tous les produits:", listProd });
  } catch (error) {
    res
      .status(400)
      .json({ msg: "Echec, impossible de voir les produits", error });
  }
};
//voir les détails d'un seul prod
exports.getOneProd = async (req, res) => {
  try {
    const { id } = req.params;
    // console.log(id);
    const prodToGet = await Product.findById(id);
    if (!prodToGet) {
      return res.status(404).json({ msg: "Produit non trouvé!!!" });
    }
    res.status(200).json({ msg: "Le produit recherché est", prodToGet });
  } catch (error) {
    res
      .status(400)
      .json({ msg: "Echec, impossible de voir le produits", error });
  }
};
//voir mes produits
exports.getMyProd = async (req, res) => {
  try {
    const myProdList = await Product.find({ addedBy: req.user._id });
    res.status(200).json({ msg: "List de vos produits", myProdList });
  } catch (error) {
    res
      .status(400)
      .json({ msg: "Echec, impossible de voir vos produits", error });
  }
};
//mettre à jour un produit
exports.updateProd = async (req, res) => {
  try {
    //on récupère le id dans la partie dynamique: params
    const { id } = req.params;
    // console.log(id)
    // recherche du produit
    const prodToUpdate = await Product.findById(id);
    // console.log(prodToUpdate)
    //on trouve pas
    if (!prodToUpdate) {
      return res.status(404).json({ msg: "Produit non trouvé!!" });
    }
    // -?est ce qu'il le droit
    if (prodToUpdate.addedBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ msg: "Pas le droit de modifier!!" });
    }
    //on trouve le produit et le user a le droit de la changer
    const prodToChange = req.body;
    //la mise à jour dans la BD
    const prodToEdit = await Product.findByIdAndUpdate(id, prodToChange, {
      new: true,
    });
    //la response
    res.status(200).json({ msg: "produit mis à jour avec succès", prodToEdit });
  } catch (error) {
    res
      .status(400)
      .json({ msg: "Echec, impossible de mettre à jour ce produit", error });
  }
};
//la suppression d'un produit
exports.deleteProd = async (req, res) => {
  try {
    const { id } = req.params;
    const prodToFind = await Product.findById(id);
    if (!prodToFind) {
      return res.status(404).json({ msg: "Produit introuvable!!" });
    }
    if (prodToFind.addedBy.toString() !== req.user._id.toString()) {
      return res.status(401).json({ msg: "Pas le droit de supprimer!!" });
    }
    const prodToDelete = await Product.findByIdAndDelete(id);
    res.status(200).json({ msg: "Suppression faite avec succès!!" });
  } catch (error) {
    res
      .status(400)
      .json({ msg: "Echec, impossible de supprimer ce produit", error });
  }
};
