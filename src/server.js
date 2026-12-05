const express = require('express')

const app = express()

app.use(express.json())

app.get("/", (req, res) => {
    res.send("КТ3 APP")
})

app.get("/health", (req, res) => {
    res.json({"status": "OK"})
})
//pon pupunya
module.exports = app