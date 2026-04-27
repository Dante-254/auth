const express = require('express')
const path = require('path')
const bcrypt = require('bcrypt')
const collection = require('./config')

const app = express()

// EJS as view engine
app.set('view engine', 'ejs')

app.get("/", (req, res) => {res.render('login')})
app.use(express.static("public"))

app.get("/signup", (req, res) => {res.render('signup')})

app.listen(8880, () => {
    console.log('Running on port 8880')
})