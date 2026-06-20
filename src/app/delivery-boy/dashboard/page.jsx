"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import {
  Package,
  CheckCircle,
  Clock,
  MapPin,
  Phone,
  User,
  LogOut,
  Loader2,
} from "lucide-react"

export default function DeliveryBoyDashboard() {
  const router = useRouter()
  const { toast } = useToast()
  const [deliveryBoy, setDeliveryBoy] = useState(null)
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(null)

  // Check login status
  useEffect(() => {
     const stored = localStorage.getItem("deliveryBoy")
    if (!stored) {
      router.push("/delivery-boy/login")
      return
    }
    setDeliveryBoy(JSON.parse(stored))
  }, [router])

  // Fetch orders
  useEffect(() => {
    if (deliveryBoy) {
      fetchOrders()
    }
  }, [deliveryBoy])

  async function fetchOrders() {
    try {
      const res = await fetch(`/api/orders?deliveryBoyId=${deliveryBoy.id}`)
      const data = await res.json()
      if (data.success) {
        setOrders(data.data)
      }
    } catch (error) {
      console.error("Error fetching orders:", error)
    } finally {
      setLoading(false)
    }
  }

  async function updateOrderStatus(orderId, status, deliveryBoyId) {
    setUpdating(orderId)
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, deliveryBoyId }),
      })
      const data = await res.json()

      if (data.success) {
        toast({
          title: "Success ✅",
          description: `Order status updated to ${status}`,
        })
        fetchOrders() // Refresh orders
      } else {
        toast({
          title: "Error ❌",
          description: data.error || "Failed to update",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error ❌",
        description: "Something went wrong",
        variant: "destructive",
      })
    } finally {
      setUpdating(null)
    }
  }

  function handleLogout() {
    localStorage.removeItem("deliveryBoy")
    router.push("/delivery-boy/login")
    toast({
      title: "Logged Out ✅",
      description: "You have been logged out successfully",
    })
  }

  const pendingOrders = orders.filter((o) => o.status === "pending")
  const allottedOrders = orders.filter((o) => o.status === "delivery_allotted")
  const completedOrders = orders.filter((o) => o.status === "completed")

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Package className="w-6 h-6 text-blue-600" />
            <h1 className="text-xl font-bold">Delivery Boy Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-bold">{deliveryBoy?.name}</p>
              <p className="text-xs text-gray-500">{deliveryBoy?.email}</p>
            </div>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Pending Orders</p>
                  <p className="text-3xl font-bold text-yellow-600">{pendingOrders.length}</p>
                </div>
                <Clock className="w-10 h-10 text-yellow-500 opacity-50" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Allotted Orders</p>
                  <p className="text-3xl font-bold text-blue-600">{allottedOrders.length}</p>
                </div>
                <Package className="w-10 h-10 text-blue-500 opacity-50" />
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Completed</p>
                  <p className="text-3xl font-bold text-green-600">{completedOrders.length}</p>
                </div>
                <CheckCircle className="w-10 h-10 text-green-500 opacity-50" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders Tabs */}
        <Tabs defaultValue="pending" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="pending">
              Pending ({pendingOrders.length})
            </TabsTrigger>
            <TabsTrigger value="allotted">
              Allotted ({allottedOrders.length})
            </TabsTrigger>
            <TabsTrigger value="completed">
              Completed ({completedOrders.length})
            </TabsTrigger>
          </TabsList>

          {/* Pending Orders */}
          <TabsContent value="pending" className="space-y-4">
            {pendingOrders.length === 0 ? (
              <Card>
                <CardContent className="py-10 text-center text-gray-500">
                  No pending orders
                </CardContent>
              </Card>
            ) : (
              pendingOrders.map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  action="Accept Order"
                  actionColor="bg-yellow-600"
                  onAction={() =>
                    updateOrderStatus(order._id, "delivery_allotted", deliveryBoy.id)
                  }
                  updating={updating === order._id}
                />
              ))
            )}
          </TabsContent>

          {/* Allotted Orders */}
          <TabsContent value="allotted" className="space-y-4">
            {allottedOrders.length === 0 ? (
              <Card>
                <CardContent className="py-10 text-center text-gray-500">
                  No allotted orders
                </CardContent>
              </Card>
            ) : (
              allottedOrders.map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  action="Mark as Delivered"
                  actionColor="bg-green-600"
                  onAction={() =>
                    updateOrderStatus(order._id, "completed", deliveryBoy.id)
                  }
                  updating={updating === order._id}
                />
              ))
            )}
          </TabsContent>

          {/* Completed Orders */}
          <TabsContent value="completed" className="space-y-4">
            {completedOrders.length === 0 ? (
              <Card>
                <CardContent className="py-10 text-center text-gray-500">
                  No completed orders
                </CardContent>
              </Card>
            ) : (
              completedOrders.map((order) => (
                <OrderCard
                  key={order._id}
                  order={order}
                  action="Completed ✓"
                  actionColor="bg-gray-400"
                  disabled
                />
              ))
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

// Order Card Component
function OrderCard({ order, action, actionColor, onAction, updating, disabled }) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-bold text-lg">{order.orderId}</h3>
              <Badge variant="outline">{order.status}</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-gray-400" />
                <span>{order.customerName}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>{order.customerPhone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span className="truncate">{order.customerAddress}</span>
              </div>
            </div>
            <Separator className="my-2" />
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">
                Order Date: {new Date(order.orderDate).toLocaleDateString()}
              </span>
              <span className="font-bold text-lg">₹{order.amount.toLocaleString()}</span>
            </div>
          </div>
          <Button
            className={`${actionColor} text-white whitespace-nowrap`}
            onClick={onAction}
            disabled={disabled || updating}
          >
            {updating && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            {action}
          </Button>
        </div>
      </CardContent>
    </Card>
  )
} 
