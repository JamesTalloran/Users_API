const express = require("express")
const cors = require("cors")
const userRouter = require("./routes/userRoutes")
const mongooseDB = require("./config/db")
const app = express()

app.use(cors({
    origin: "http://localhost:5173"
}))

app.use(express.json())
mongooseDB()
app.use("/api", userRouter)

app.get("/", (req, res) => {res.send("Welcome to Users DataBase!")})

app.use((req, res) => {res.status(404).send("Not found!")})
const PORT = process.env.PORT || 8800

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})