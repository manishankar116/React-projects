const express = require('express');
const app = express();
const cors = require('cors');
const passport = require('passport')
//const { session } = require('passport');
const DBmodal = require('./Database');
const bodyparser = require('body-parser');
const session = require('express-session');
const localStategy = require('passport-local').Strategy;
app.use(bodyparser.json());
const jwt = require('jsonwebtoken')
app.use(cors());

app.use(session({
    secret: 'jnsjdfbhsdbvjhsdfbuyhdsfgbeyhwrfgeyifrb',
    resave: false,
    saveUninitialized: false
  }));
  
  // Initialize Passport.js middleware
  app.use(passport.initialize());
  app.use(passport.session());

app.post('/newUser',  passport.authenticate('session', { session: false }), async(req, res) => {
  
  const token = jwt.sign({id : req.body.username}, 'dfjndfjhhwgef5sdvhwv6e');
  console.log(token);
   await DBmodal.create({name : req.body.username, password : req.body.password})
    .then(() => console.log('Saved to database successfully'))
    .catch((err) => console.log('error occured'))
})

app.listen(4000, () => console.log('Server started'))

