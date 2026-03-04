const express = require("express")
const router = express.Router()
const supabase = require("../config/supabase")

router.post("/", async (req, res) => {

  const { name, email, message } = req.body

  const { data, error } = await supabase
    .from("contact_messages")
    .insert([{ name, email, message }])

  if (error) {
    return res.status(500).json({ error: error.message })
  }

  res.json({ message: "Message sent successfully" })
})

module.exports = router