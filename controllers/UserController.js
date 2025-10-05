const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User} = require('../models/associations')
const { Op } = require('sequelize')
const upload = require('../middlewares/multer')
const sharp = require('sharp');

const jwtSecret = 'test-secret';

     async function register(req, res) {
        if (Object.keys(req.body).length === 0) {
            return res.status(400).send('Invalid request');
        }
    
        const { name, email, password } = req.body;
    
        if (!password) {
            return res.status(400).json({
                error: 'Password is reqired'
            })
        }
        
        try {
            
            const checkEmail = await User.findOne({ where: { email: req.body.email }});
            if (checkEmail) {
                return res.status(400).json({error: 'Email already taken'});
            }
    
        const hashPass = await bcrypt.hash(password, 10);
    
            await User.create({ name, email, password: hashPass });
            return res.status(201).json('Successful registration');
        } catch (error) {
            return res.status(500).json('Error registering user');
    
        }
    
    };

    async function login(req, res) {
        const { email, password } = req.body;

    const user = await User.findOne({ where: { email }, raw: true })
    if (!user) {
      return res.status(401).json('Invalid email or password');
    }
  
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json('Invalid email or password');
    }

    delete user.password
    const token = jwt.sign({
        data: {
            id: user.id,
            name: user.name,
            email: user.email
        },
    }, jwtSecret, { expiresIn: '5h' });
    return res.status(200).json({ user, token });
    };
     


    async function editProfile(req, res) {
    upload(req, res, async (err) => {
        if (err) {
        return res.status(500).json({ error: err.message });
        }

        const { name, email, password } = req.body;
        const userId = req.user.id;

        try {
        const user = await User.findOne({ where: { id: userId } });
        if (!user) {
            return res.status(404).json('User not found');
        }

        const checkEmail = await User.findOne({ where: { email, id: { [Op.not]: userId } } });
        if (checkEmail) {
            return res.status(422).json({ error: 'Email exists' });
        }

        const updatedData = { name, email };

        if (password) {
            const hashPass = await bcrypt.hash(password, 10);
            updatedData.password = hashPass;
        }

        if (req.file) {
            updatedData.profilePicture = `/uploads/${req.file.filename}`;
        }

        await User.update(updatedData, { where: { id: userId } });
        return res.status(200).json('Profile updated');
        } catch (error) {
        console.error(error);
        return res.status(500).json('Error updating profile');
        }
    });
    }



module.exports = {
    register,
    login,
    editProfile
};



