// import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarHeader } from "@/components/ui/sidebar";
// import { redirect } from "next/navigation"

// export default function Home() {
//   redirect("/admin")
//   // return (
//   //   <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
//   //     <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
//   //         <div className="flex justify-center items-center">
//   //           <h1 className="font-semibold text-2xl">ORDER MANAGEMENT SYSTEM</h1>
//   //         </div>
//   //     </main>
//   //   </div>
//   // );
// }

"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Shield, Bike, Package, Truck, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function Home() {
  const router = useRouter()
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  // useEffect(() => {
  //   // Check if already logged in
  //   // const adminLoggedIn = localStorage.getItem("adminLoggedIn")
  //   // if (adminLoggedIn === "true") {
  //   // Optionally redirect to admin
  //   // router.push("/admin")
  //   // }
  //   const token = localStorage.getItem("token")
  //   if (token) {
  //     router.push("/admin")
  //   }
  //   setIsLoggedIn(true)
  // }, [router, setIsLoggedIn])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-600/10 p-3 rounded-full mb-4">
            <Package className="w-12 h-12 text-blue-400" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            <span className="text-blue-400">ORDIFY</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Manage your orders and deliveries efficiently
          </p>
        </div>

        {/* Login Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">

          {/* Admin Login Card */}
          <Card className="bg-gray-800/50 border-gray-700 hover:border-blue-500 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-blue-600/20 p-3 rounded-full">
                  <Shield className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                  <CardTitle className="text-white text-2xl">Admin Panel</CardTitle>
                  <CardDescription className="text-gray-400">
                    Manage orders, delivery boys & more
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-300 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Create & Manage Orders
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Add Delivery Boys
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> View Dashboard Stats
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Track All Deliveries
                </li>
              </ul>
              {isLoggedIn ? (
                <Link href="/admin">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Go to Dashboard
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              ) : (
                <Link href="/admin/login">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Login as Admin
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          {/* Delivery Boy Login Card */}
          <Card className="bg-gray-800/50 border-gray-700 hover:border-green-500 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-green-600/20 p-3 rounded-full">
                  <Bike className="w-8 h-8 text-green-400" />
                </div>
                <div>
                  <CardTitle className="text-white text-2xl">Delivery Boy</CardTitle>
                  <CardDescription className="text-gray-400">
                    Manage your assigned deliveries
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-300 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> View Assigned Orders
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Accept Deliveries
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Update Status
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-400">✓</span> Track Daily Progress
                </li>
              </ul>
              <Link href="/delivery-boy/login">
                <Button className="w-full bg-green-600 hover:bg-green-700">
                  Login as Delivery Boy
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500 text-sm">
          <p>© 2026 ORDIFY Order Management System. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}