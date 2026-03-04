const express = require("express")
const cors = require("cors")
require("dotenv").config()

const contactRoutes = require("./routes/contact")
const studentRoutes = require("./routes/students")
const adminRoutes = require("./routes/admin")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/contact", contactRoutes)
app.use("/api/students", studentRoutes)
app.use("/api/admin", adminRoutes)

app.get("/", (req, res) => {
  res.send("School Backend Running")
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})