const express = require('express')
const bodyParser = require('body-parser')
const bcrypt = require('bcrypt');
const cors = require('cors');
app.use(cors());


const app = express()
app.use(bodyParser.urlencoded({ extended: false }))
app.use(bodyParser.json())


const port = 3000

const  users = [];
module.exports = { users };


app.post('/register', async (req, res) => {
    if (Object.keys(req.body).length === 0){
        return res.status(400).send('invalid')
    } 
    
    const {name, email, password} = req.body;

    const hashPass = await bcrypt.hash(password, 10);
    users.push({name, email, password: hashPass})
    return res.send('Succesfull')
    
});

app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const foundUser = users.find(user => user.email === email);
    
    console.log(foundUser)
    if (!foundUser) {
        return res.status(401).send("Invalid");
    }

    const passwordMatch = await bcrypt.compare(password, foundUser.password);
    
    if (passwordMatch) {
        return res.send("Login successfull");
    } else {
        return res.status(401).send("Invalid Email or Pass");
    }
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
  });
  