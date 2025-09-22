const express = require('express')
const { getAllUsers, deleteUser } = require('../controllers/admin.controller')
const isAdmin = require('../middleware/isAdmin')

const router = express.Router()
// ceci est un test de ma route
// router.get('/test', (req, res) => {
//     res.status(200).json({msg:"Hello admin routes!"})
// } )
//route pour afficher à tous les users
router.get('/all', isAdmin, getAllUsers)
//route pour supprimer un utilisateur
router.delete('/:id', isAdmin, deleteUser)

module.exports = router