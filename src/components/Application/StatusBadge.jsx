// components/StatusBadge.jsx
import { Badge } from "@/components/ui/badge"

export function StatusBadge({ status }) {
  const variants = {
    pending: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
    delivery_allotted: "bg-blue-100 text-blue-800 hover:bg-blue-100",
    completed: "bg-green-100 text-green-800 hover:bg-green-100"
  }
  
  const labels = {
    pending: "Pending",
    delivery_allotted: "Delivery Allotted",
    completed: "Completed"
  }
  
  return (
    <Badge className={variants[status] || variants.pending}>
      {labels[status] || status}
    </Badge>
  )
}