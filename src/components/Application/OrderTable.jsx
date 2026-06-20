"use client"

import Link from "next/link"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { StatusBadge } from "./StatusBadge"
import { Edit, Eye } from "lucide-react"

export function OrderTable({ orders }) {
  if (!orders || orders.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-2">📦 No orders found</div>
        <p className="text-sm text-gray-500">
          Try changing your filters or create a new order
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-md border overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">Sr No.</TableHead>
            <TableHead>Order</TableHead>
            <TableHead>Customer</TableHead>
            <TableHead>Dealer</TableHead>
            <TableHead>Order Date</TableHead>
            <TableHead>Ordered By</TableHead>
            <TableHead>Delivery Boy</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
            <TableHead className="w-24 text-center">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order, idx) => (
            <TableRow key={order._id}>
              <TableCell>{idx + 1}</TableCell>
              <TableCell className="font-medium">{order.orderId}</TableCell>
              <TableCell>
                <div>{order.customerName}</div>
                <div className="text-xs text-gray-500">
                  ({order.customerPhone})
                </div>
              </TableCell>
              <TableCell>{order.dealer}</TableCell>
              <TableCell>
                {new Date(order.orderDate).toLocaleDateString("en-GB")}
              </TableCell>
              <TableCell>{order.orderedBy}</TableCell>
              <TableCell>
                {order.deliveredByName ? (
                  <span className="text-green-600 font-medium">
                    {order.deliveredByName} ✓
                  </span>
                ) : order.deliveryBoyId?.name ? (
                  <span>{order.deliveryBoyId.name}</span>
                ) : (
                  <span className="text-gray-400">Not Assigned</span>
                )}
              </TableCell>
              <TableCell>
                <StatusBadge status={order.status} />
              </TableCell>
              <TableCell className="text-right font-medium">
                ₹{order.amount.toLocaleString("en-IN")}
              </TableCell>
              <TableCell className="text-center">
                <Link href={`/admin/orders/edit/${order._id}`}>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <Edit className="h-4 w-4" />
                  </Button>
                </Link>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}