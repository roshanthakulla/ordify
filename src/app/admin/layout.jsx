"use client";

import { useEffect, useState } from "react"
import { useRouter, usePathname } from "next/navigation"
// import { Sidebar } from "@/components/Sidebar"
import { Loader2 } from "lucide-react"
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AdminSlidebar from "@/components/Application/AdminSlidebar";
export default function AdminLayout({ children }) {
  const router = useRouter()
  const pathname = usePathname()
  const [loading, setLoading] = useState(true)

  // Check if on login page
  const isLoginPage = pathname === "/admin/login"


useEffect(() => {
  const token = localStorage.getItem("token")
  
  if (!isLoginPage && !token) { 
    router.push("/admin/login")
  } else if (isLoginPage && token) {
    router.push("/admin")
  }

  setLoading(false)
}, [router, isLoginPage])

  if (loading && !isLoginPage) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  // If on login page, show only children (no sidebar)
  if (isLoginPage) {
    return <>{children}</>
  }

  // If not logged in, don't show sidebar
  const isLoggedIn = localStorage.getItem("adminLoggedIn") === "true"
  if (!isLoggedIn) {
    return <>{children}</>
  }
  return (
  <SidebarProvider>
      <AdminSlidebar />

      <SidebarInset>
        {children}
      </SidebarInset>
    </SidebarProvider>
  );
}
