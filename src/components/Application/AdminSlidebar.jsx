
"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  ShoppingCart,
  Package,
  Users,
  Target,
  Repeat,
  FileText,
  Settings,
  BarChart3,
  Bike,
  LayoutDashboard,
  LogOut,
  Shield,
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { Button } from "../ui/button"

const menuItems = [
   { label: "Dashboard", icon: LayoutDashboard, href: "/admin" },
   { label: "Admin Users", icon: Shield, href: "/admin/admins" },
  { label: "POS", icon: ShoppingCart, href: "#" },
  { label: "Item Master", icon: Package, href: "#" },
  { label: "Customer (CRM)", icon: Users, href: "#" },
  { label: "Follow-Up", icon: Repeat, href: "#" },
  { label: "Order", icon: FileText, href: "/admin/orders" },
  { label: "Reports", icon: BarChart3, href: "#" },
  { label: "Settings", icon: Settings, href: "#" },
  { label: "Delivery Boys", icon: Bike, href: "/admin/delivery-boys" },
]

const AdminSidebar =() =>{
  const router = useRouter()
  const pathname = usePathname()
  const { toast } = useToast()

  function handleLogout() {
    localStorage.removeItem("adminLoggedIn")
    localStorage.removeItem("adminData")
    toast({ title: "Logged Out ✅", description: "You have been logged out" })
    router.push("/admin/login")
  }

    let adminName = "ADMIN"
  if (typeof window !== "undefined") {
    const adminData = localStorage.getItem("adminData")
    if (adminData) {
      try {
        const data = JSON.parse(adminData)
        adminName = data.name || "ADMIN"
      } catch (e) {}
    }
  }

  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-4 flex flex-col">
      <div className="text-2xl font-bold mb-8 text-center">ORDIFY</div>
      
      <div className="mb-6 flex items-center gap-3 p-3 bg-gray-800 rounded-lg">
        <Avatar className="h-10 w-10">
          <AvatarFallback className="bg-blue-600"> {adminName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="text-xs text-gray-400">Welcome,</p>
          <p className="font-semibold"> {adminName}</p>
        </div>
      </div>

      <nav className="space-y-1 flex-1">
        {menuItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg transition text-sm ${
                isActive 
                  ? "bg-blue-600 text-white" 
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </Link>
          )
        })}
      </nav>
      <Button 
        variant="ghost" 
        className="mt-4 text-red-400 hover:text-red-300 hover:bg-red-950 justify-start gap-3"
        onClick={handleLogout}
      >
        <LogOut className="w-4 h-4" />
        Logout
      </Button>
    </aside>
  )
}

export default AdminSidebar