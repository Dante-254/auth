const express = require('express')
const bcrypt = require('bcrypt')
const collection = require('./config')

const app = express()

// EJS as view engine
app.set('view engine', 'ejs')

app.use(express.static("public"))
app.use(express.urlencoded({ extended: true }))

app.get("/", (req, res) => {
    res.render('login')
})

app.get("/signup", (req, res) => {
    res.render('signup')
})

app.post("/signup", async (req, res) => {
    try {
        const username = typeof req.body.username === 'string'
            ? req.body.username.trim()
            : ''
        const password = req.body.password

        if (!username || !password) {
            return res.status(400).send("Username and password are required.")
        }

        const existingUser = await collection.findOne({ username })
        if (existingUser) {
            return res.status(409).send("A user with that name already exists.")
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        await collection.create({ username, password: hashedPassword })

        res.render('home', { username })
    } catch (error) {
        console.error("Signup error:", error)
        res.status(500).send("Unable to create account.")
    }
})

app.post("/login", async (req, res) => {
    try {
        const username = typeof req.body.username === 'string'
            ? req.body.username.trim()
            : ''
        const password = req.body.password

        if (!username || !password) {
            return res.status(400).send("Username and password are required.")
        }

        const user = await collection.findOne({ username })
        if (!user) {
            return res.status(401).send("Invalid username or password.")
        }

        const passwordMatches = await bcrypt.compare(password, user.password)
        if (!passwordMatches) {
            return res.status(401).send("Invalid username or password.")
        }

        res.render('home', { username: user.username })
    } catch (error) {
        console.error("Login error:", error)
        res.status(500).send("Unable to log in.")
    }
})

app.listen(8880, () => {
    console.log('Running on port 8880')
})