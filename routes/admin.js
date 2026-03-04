const express = require("express")
const router = express.Router()
const supabase = require("../config/supabase")

router.get("/messages", async (req, res) => {

  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) {
    return res.status(500).json({ error: error.message })
  }

  res.json(data)
})

module.exports = router