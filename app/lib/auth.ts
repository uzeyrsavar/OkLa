import { supabase } from "./supabase"

// 🔹 Login
export async function login(email: string, password: string) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) throw error

    return data.user
  } catch (err: any) {
    console.error("Login Error:", err.message)
    return null
  }
}

// 🔹 Register (Ad Soyad Destekli)
export async function register(
  email: string,
  password: string,
  firstName: string,
  lastName: string
) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          first_name: firstName,
          last_name: lastName,
          full_name: `${firstName} ${lastName}`,
        },
      },
    })

    if (error) throw error

    return data.user
  } catch (err: any) {
    console.error("Register Error:", err.message)
    return null
  }
}

// 🔹 Google Login
export async function loginOnGoogle() {
  try {
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) throw error

    return data
  } catch (err: any) {
    console.error("Google Auth Error:", err.message)
    return null
  }
}

// 🔹 Current User
export async function getCurrentUser() {
  const { data, error } = await supabase.auth.getUser()
  if (error) return null
  return data.user
}
