"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Loader2, ArrowLeft, Trash2 } from "lucide-react"
import Link from "next/link"

export default function EditOrderPage() {
  const router = useRouter()
  const params = useParams()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [deliveryBoys, setDeliveryBoys] = useState([])
  const [order, setOrder] = useState(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    customerAddress: "",
    amount: "",
    dealer: "",
    orderedBy: "",
    deliveryBoyId: "",
    items: "",
    notes: "",
    status: "",
  })

  useEffect(() => {
    fetchOrder()
    fetchDeliveryBoys()
  }, [])

  async function fetchOrder() {
    try {
      const res = await fetch(`/api/orders/${params.id}`)
      const data = await res.json()
      if (data.success) {
        setOrder(data.data)
        setFormData({
          customerName: data.data.customerName || "",
          customerPhone: data.data.customerPhone || "",
          customerAddress: data.data.customerAddress || "",
          amount: data.data.amount || "",
          dealer: data.data.dealer || "",
          orderedBy: data.data.orderedBy || "",
          deliveryBoyId: data.data.deliveryBoyId?._id || data.data.deliveryBoyId || "",
          items: Array.isArray(data.data.items) ? data.data.items.join(", ") : (data.data.items || ""),
          notes: data.data.notes || "",
          status: data.data.status || "pending",
        })
      } else {
        toast({ title: "Error ❌", description: "Order not found", variant: "destructive" })
        router.push("/admin/orders")
      }
    } catch (error) {
      console.error("Error:", error)
      toast({ title: "Error ❌", description: "Something went wrong", variant: "destructive" })
    } finally {
      setFetching(false)
    }
  }

  async function fetchDeliveryBoys() {
    try {
      const res = await fetch("/api/delivery-boys")
      const data = await res.json()
      if (data.success) {
        setDeliveryBoys(data.data)
      }
    } catch (error) {
      console.error("Error fetching delivery boys:", error)
    }
  }

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch(`/api/orders/${params.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: formData.customerName,
          customerPhone: formData.customerPhone,
          customerAddress: formData.customerAddress,
          amount: parseFloat(formData.amount),
          dealer: formData.dealer,
          orderedBy: formData.orderedBy || "Admin",
          deliveryBoyId: formData.deliveryBoyId || null,
          items: formData.items ? formData.items.split(",").map(i => i.trim()) : [],
          notes: formData.notes,
          status: formData.status,
        }),
      })

      const result = await res.json()

      if (result.success) {
        toast({ title: "Success ✅", description: "Order updated successfully!" })
        router.push("/admin/orders")
      } else {
        toast({ title: "Error ❌", description: result.error, variant: "destructive" })
      }
    } catch (error) {
      toast({ title: "Error ❌", description: "Something went wrong", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  async function handleDelete() {
    setLoading(true)
    try {
      const res = await fetch(`/api/orders/${params.id}`, { method: "DELETE" })
      const result = await res.json()
      if (result.success) {
        toast({ title: "Deleted ✅", description: "Order deleted successfully!" })
        router.push("/admin/orders")
      } else {
        toast({ title: "Error ❌", description: result.error, variant: "destructive" })
      }
    } catch (error) {
      toast({ title: "Error ❌", description: "Something went wrong", variant: "destructive" })
    } finally {
      setLoading(false)
    }
  }

  if (fetching) {
    return (
      <div className="p-6">
        <div className="text-center py-10">Loading order details...</div>
      </div>
    )
  }

  return (
   <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">

  {/* HEADER */}
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    
    <div className="flex items-center gap-3">
      <Link href="/admin/orders">
        <Button variant="outline" size="icon">
          <ArrowLeft className="w-4 h-4" />
        </Button>
      </Link>

      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Edit Order</h1>
        <p className="text-sm text-muted-foreground">
          Order ID: {order?.orderId}
        </p>
      </div>
    </div>

    {/* DELETE SECTION */}
    {!showDeleteConfirm ? (
      <Button
        variant="destructive"
        onClick={() => setShowDeleteConfirm(true)}
        className="w-full md:w-auto"
      >
        <Trash2 className="w-4 h-4 mr-2" />
        Delete Order
      </Button>
    ) : (
      <div className="flex flex-col md:flex-row items-start md:items-center gap-2 border p-3 rounded-lg bg-red-50">
        <span className="text-sm text-red-600 font-medium">
          Confirm delete?
        </span>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowDeleteConfirm(false)}
          >
            Cancel
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={loading}
          >
            {loading ? "Deleting..." : "Yes, Delete"}
          </Button>
        </div>
      </div>
    )}
  </div>

  {/* MAIN CARD */}
  <Card className="shadow-lg rounded-2xl">
    <CardContent className="p-6 space-y-8">
      
      <form onSubmit={handleSubmit} className="space-y-8">

        {/* CUSTOMER INFO */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            👤 Customer Info
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Customer Name *</Label>
              <Input
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                placeholder="Enter full name"
                required
              />
            </div>

            <div className="space-y-1">
              <Label>Phone Number *</Label>
              <Input
                name="customerPhone"
                value={formData.customerPhone}
                onChange={handleChange}
                placeholder="Enter phone number"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label>Address *</Label>
            <Textarea
              name="customerAddress"
              value={formData.customerAddress}
              onChange={handleChange}
              placeholder="Full delivery address"
              required
            />
          </div>
        </div>

        {/* ORDER DETAILS */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold flex items-center gap-2">
            📦 Order Details
          </h3>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Dealer *</Label>
              <Input
                name="dealer"
                value={formData.dealer}
                onChange={handleChange}
                placeholder="Dealer name"
                required
              />
            </div>

            <div className="space-y-1">
              <Label>Amount (₹) *</Label>
              <Input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Enter amount"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <Label>Ordered By</Label>
              <Input
                name="orderedBy"
                value={formData.orderedBy}
                onChange={handleChange}
                placeholder="Your name"
              />
            </div>

            {/* STATUS WITH COLOR */}
            <div className="space-y-1">
              <Label>Status</Label>
              <Select
                value={formData.status}
                onValueChange={(v) =>
                  setFormData({ ...formData, status: v })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="pending">🟡 Pending</SelectItem>
                  <SelectItem value="delivery_allotted">
                    🚚 Delivery Allotted
                  </SelectItem>
                  <SelectItem value="completed">
                    ✅ Completed
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* DELIVERY BOY */}
          <div className="space-y-1">
            <Label>Assign Delivery Boy</Label>
            <Select
              value={formData.deliveryBoyId || "none"}
              onValueChange={(v) =>
                setFormData({
                  ...formData,
                  deliveryBoyId: v === "none" ? "" : v,
                })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select delivery boy" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="none">
                  None (Assign later)
                </SelectItem>

                {deliveryBoys.map((boy) => (
                  <SelectItem key={boy._id} value={boy._id}>
                    {boy.name} • {boy.code}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* ITEMS */}
          <div className="space-y-1">
            <Label>Items</Label>
            <Textarea
              name="items"
              value={formData.items}
              onChange={handleChange}
              placeholder="Milk, Paneer, Curd..."
            />
          </div>

          {/* NOTES */}
          <div className="space-y-1">
            <Label>Notes</Label>
            <Textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Special instructions..."
            />
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col md:flex-row gap-3 pt-4">
          <Button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 w-full md:w-auto"
          >
            {loading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {loading ? "Updating..." : "Update Order"}
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/admin/orders")}
            className="w-full md:w-auto"
          >
            Cancel
          </Button>
        </div>

      </form>
    </CardContent>
  </Card>
</div>
  )
}
