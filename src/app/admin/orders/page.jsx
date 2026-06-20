"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { OrderTable } from "@/components/Application/OrderTable" 
import { FilterBar } from "@/components/Application/FilterBar" 
import { Skeleton } from "@/components/ui/skeleton"

export default function OrdersPage() {
  const [orders, setOrders] = useState([])
  const [filteredOrders, setFilteredOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ search: "", dealer: "", status: "" })

  useEffect(() => {
    fetchOrders()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [orders, filters])

  async function fetchOrders() {
    try {
      const res = await fetch("/api/orders")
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

  function applyFilters() {
    let filtered = [...orders]

    // Search filter (Order ID, Customer Name, Phone)
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filtered = filtered.filter(
        (order) =>
          order.orderId?.toLowerCase().includes(searchTerm) ||
          order.customerName?.toLowerCase().includes(searchTerm) ||
          order.customerPhone?.includes(searchTerm)
      )
    }

    // Status filter
    if (filters.status) {
      filtered = filtered.filter((order) => order.status === filters.status)
    }

    // Dealer filter
    if (filters.dealer) {
      filtered = filtered.filter((order) => order.dealer === filters.dealer)
    }

    setFilteredOrders(filtered)
  }

  if (loading) {
    return (
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-32" />
          <Skeleton className="h-10 w-32" />
        </div>
        <Skeleton className="h-20 w-full" />
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-40" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-96 w-full" />
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold tracking-tight">Order</h1>
        <Link href="/admin/orders/new">
          <Button className="bg-green-600 hover:bg-green-700">
            + NEW ORDER
          </Button>
        </Link>
      </div>
      
      {/* Filters */}
      <FilterBar onFilter={setFilters} />
      
      {/* Orders Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex justify-between items-center">
            <CardTitle>Order List</CardTitle>
            <span className="text-sm text-gray-500">
              Total: {filteredOrders.length} orders
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <OrderTable orders={filteredOrders} />
        </CardContent>
      </Card>
    </div>
  )
}