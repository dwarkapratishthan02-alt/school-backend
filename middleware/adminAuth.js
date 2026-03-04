const supabase = require("../config/supabase")

async function adminAuth(req, res, next) {
  try {
    const token = req.headers.authorization

    if (!token) {
      return res.status(401).json({ error: "No token provided" })
    }

    // remove "Bearer "
    const jwt = token.replace("Bearer ", "")

    // verify user
    const { data: userData, error: userError } = await supabase.auth.getUser(jwt)

    if (userError || !userData.user) {
      return res.status(401).json({ error: "Invalid token" })
    }

    const userId = userData.user.id

    // check if admin in profiles table
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", userId)
      .single()

    if (profileError) {
      return res.status(500).json({ error: profileError.message })
    }

    if (profile.role !== "admin") {
      return res.status(403).json({ error: "Admin access required" })
    }

    req.user = userData.user

    next()
  } catch (err) {
    res.status(500).json({ error: "Server error" })
  }
}

module.exports = adminAuth