const express = require('express');
const UserController = require('../controllers/UserController');
const authenticateJWT = require('../middlewares/authenticateJWT');

const router = express.Router();

router.post('/register', UserController.register);
router.post('/login', UserController.login);
router.put('/edit-profile', authenticateJWT, UserController.editProfile);

module.exports = router;