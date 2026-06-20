// 'use client'
// import { useRouter } from "next/navigation"
// import { Button } from "@/components/ui/button"
// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card"
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form"
// import { Input } from "@/components/ui/input"
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select"
// import { Textarea } from "@/components/ui/textarea"
// import { useToast } from "@/hooks/use-toast"
// import { Loader2, ArrowLeft } from "lucide-react"
// import Link from "next/link"

// import React, { useState } from 'react'

// const NewOrder = () => {

//     const router = useRouter()
//   const { toast } = useToast()
//   const [loading, setLoading] = useState(false)
//   const [deliveryBoys, setDeliveryBoys] = useState([])

//   return (
//     <div className="p-6 space-y-6 max-w-4xl mx-auto">
//         {/* {Header} */}

//         <div className="flex items-center g-4">
// <Link href="/admin/orders">
// <Button variant="ghost" siez="sm">
//     <ArrowLeft className="w-4 h-4 mr-2"/>
//     Back
// </Button>
// </Link>

// <h1 className="text-3xl font-bold tracking-tight">New Order</h1>

//         </div>
// {/* {form card} */}

// <Card>
//     <CardHeader>
//         <CardTitle>Create New Orde</CardTitle>
//         <CardDescription>
//             Fill in the order deatils below. Delivery boy can be assigned now a later.
//         </CardDescription>
//     </CardHeader>

//     <CardContent>
//         <Form {...form}>
// <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
//  {/* Customer Details Section */}
//               <div className="space-y-4">
//                 <h3 className="text-lg font-semibold border-b pb-2">Customer Details</h3>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <FormField
//                     control={form.control}
//                     name="customerName"
//                     rules={{ required: "Customer name is required" }}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Customer Name *</FormLabel>
//                         <FormControl>
//                           <Input placeholder="Enter customer name" {...field} />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                    <FormField
//                     control={form.control}
//                     name="customerPhone"
//                     rules={{ required: "Phone number is required" }}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Phone Number *</FormLabel>
//                         <FormControl>
//                           <Input placeholder="Enter phone number" {...field} />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />
//                 </div>

//                                 <FormField
//                   control={form.control}
//                   name="customerAddress"
//                   rules={{ required: "Address is required" }}
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel>Address *</FormLabel>
//                       <FormControl>
//                         <Textarea placeholder="Enter complete address" {...field} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />
//               </div>


//                     {/* Order Details Section */}
//               <div className="space-y-4">
//                 <h3 className="text-lg font-semibold border-b pb-2">Order Details</h3>
                
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <FormField
//                     control={form.control}
//                     name="dealer"
//                     rules={{ required: "Dealer name is required" }}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Dealer *</FormLabel>
//                         <FormControl>
//                           <Input placeholder="Enter dealer name" {...field} />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   <FormField
//                     control={form.control}
//                     name="amount"
//                     rules={{ required: "Amount is required", min: 0 }}
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Amount (₹) *</FormLabel>
//                         <FormControl>
//                           <Input type="number" step="0.01" placeholder="0.00" {...field} />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />
//                 </div>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <FormField
//                     control={form.control}
//                     name="orderedBy"
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Ordered By</FormLabel>
//                         <FormControl>
//                           <Input placeholder="Your name" {...field} />
//                         </FormControl>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />

//                   <FormField
//                     control={form.control}
//                     name="deliveryBoyId"
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Assign Delivery Boy (Optional)</FormLabel>
//                         <Select onValueChange={field.onChange} value={field.value}>
//                           <FormControl>
//                             <SelectTrigger>
//                               <SelectValue placeholder="Select delivery boy" />
//                             </SelectTrigger>
//                           </FormControl>
//                           <SelectContent>
//                             <SelectItem value="">None (Assign later)</SelectItem>
//                             {deliveryBoys.map((boy) => (
//                               <SelectItem key={boy._id} value={boy._id}>
//                                 {boy.name} - {boy.phone}
//                               </SelectItem>
//                             ))}
//                           </SelectContent>
//                         </Select>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />
//                 </div>

//                                 <FormField
//                   control={form.control}
//                   name="items"
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel>Items (Optional)</FormLabel>
//                       <FormControl>
//                         <Textarea 
//                           placeholder="Enter items separated by commas (e.g., Milk, Paneer, Curd)" 
//                           {...field} 
//                         />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />

//                 <FormField
//                   control={form.control}
//                   name="notes"
//                   render={({ field }) => (
//                     <FormItem>
//                       <FormLabel>Additional Notes (Optional)</FormLabel>
//                       <FormControl>
//                         <Textarea placeholder="Any special instructions..." {...field} />
//                       </FormControl>
//                       <FormMessage />
//                     </FormItem>
//                   )}
//                 />
//               </div>

//               {/* Submit Buttons */}
//               <div className="flex gap-4 pt-4">
//                 <Button type="submit" disabled={loading} className="bg-green-600 hover:bg-green-700">
//                   {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
//                   {loading ? "Creating Order..." : "Create Order"}
//                 </Button>
                
//                 <Button 
//                   type="button" 
//                   variant="outline" 
//                   onClick={() => router.push("/admin/orders")}
//                 >
//                   Cancel
//                 </Button>
//     </div>
//     </form>

//         </Form>
//     </CardContent>
// </Card>

//     </div>
//   )
// }

// export default NewOrder


"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
import { Loader2, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewOrderPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [deliveryBoys, setDeliveryBoys] = useState([])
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
  })

  useEffect(() => {
    fetchDeliveryBoys()
  }, [])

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
      [e.target.name]: e.target.value
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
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
        }),
      })

      const result = await res.json()

      if (result.success) {
        toast({ title: "Success ✅", description: `Order created successfully!` })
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

  return (
   <div className="p-6 md:p-8 max-w-5xl mx-auto space-y-6">
  {/* Header */}
  <div className="flex items-center justify-between">
    <div className="flex items-center gap-3">
      <Link href="/admin/orders">
        <Button variant="outline" size="icon">
          <ArrowLeft className="w-4 h-4" />
        </Button>
      </Link>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Create Order</h1>
        <p className="text-sm text-muted-foreground">
          Add new customer order details
        </p>
      </div>
    </div>
  </div>

  {/* Card */}
  <Card className="shadow-lg border rounded-2xl">
    <CardContent className="p-6 space-y-8">
      
      <form onSubmit={handleSubmit} className="space-y-8">

        {/* CUSTOMER SECTION */}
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
              placeholder="Enter full delivery address"
              required
            />
          </div>
        </div>

        {/* ORDER SECTION */}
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

            <div className="space-y-1">
              <Label>Assign Delivery Boy</Label>
              <Select
                onValueChange={(value) =>
                  setFormData({ ...formData, deliveryBoyId: value })
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select delivery boy" />
                </SelectTrigger>

                <SelectContent>
                  <SelectItem value="none">
                    None (Assign later)
                  </SelectItem>

                  {deliveryBoys.map((boy) => (
                    <SelectItem key={boy._id} value={boy._id}>
                      {boy.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1">
            <Label>Items</Label>
            <Textarea
              name="items"
              value={formData.items}
              onChange={handleChange}
              placeholder="Milk, Paneer, Curd..."
            />
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex flex-col md:flex-row gap-3 pt-4">
          <Button
            type="submit"
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 w-full md:w-auto"
          >
            {loading && (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            )}
            {loading ? "Creating..." : "Create Order"}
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