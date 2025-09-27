"use client"
import {supabase} from "@/lib/supabaseClient"
import {useRouter} from "next/navigation"
import { useEffect ,useState } from "react"

export default function HomePage(){
  const [user,setUser] = useState(null)
  const router = useRouter()
  
  useEffect(()=>{
    supabase.auth.getUser().then(({data})=>{
      if(data?.user) setUser(data.user)
        else router.push("/login")
    })
  },[router])
   
  return <h1>Welcome {user?.email}</h1>
}