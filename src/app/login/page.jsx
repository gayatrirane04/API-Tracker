"use client"
import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabaseClient"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")
  const [user, setUser] = useState(null)

  // check if already logged in
  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    getUser()
  }, [])

  const handleSignUp = async () => {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) setMessage(`Signup failed: ${error.message}`)
    else setMessage("Signup successful! Check your email for confirmation.")
  }

  const handleLogin = async () => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMessage(`Login failed: ${error.message}`)
    else {
      setMessage("Login successful!")
      setUser(data.user)
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    setUser(null)
    setMessage("You have been logged out.")
  }

  return (
    <div className="flex flex-col gap-2 max-w-sm mx-auto mt-20">
      {!user ? (
        <>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2"
          />
          <button onClick={handleSignUp} className="bg-blue-500 text-white p-2 rounded">
            Sign Up
          </button>
          <button onClick={handleLogin} className="bg-green-500 text-white p-2 rounded">
            Login
          </button>
        </>
      ) : (
        <>
          <p>Welcome {user.email}</p>
          <button onClick={handleLogout} className="bg-red-500 text-white p-2 rounded">
            Logout
          </button>
        </>
      )}
      {message && <p>{message}</p>}
    </div>
  )
}
