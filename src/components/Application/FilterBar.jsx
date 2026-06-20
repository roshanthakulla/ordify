"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, X } from "lucide-react"

export function FilterBar({ onFilter }) {
  const [filters, setFilters] = useState({
    search: "",
    dealer: "",
    status: "",
  })

  const handleChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilter?.(newFilters)
  }

  const handleSearch = (e) => {
    if (e.key === "Enter") {
      handleChange("search", e.target.value)
    }
  }

  const clearFilters = () => {
    setFilters({ search: "", dealer: "", status: "" })
    onFilter?.({ search: "", dealer: "", status: "" })
  }

  return (
    <div className="space-y-3 p-4 border rounded-lg bg-white">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Search by Order ID, Customer Name, Phone..."
            className="pl-9"
            value={filters.search}
            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            onKeyDown={handleSearch}
          />
        </div>

        {/* Status Filter */}
        <Select value={filters.status} onValueChange={(v) => handleChange("status", v)}>
          <SelectTrigger>
            <SelectValue placeholder="All Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="delivery_allotted">Delivery Allotted</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
          </SelectContent>
        </Select>

        {/* Dealer Filter */}
        <Select value={filters.dealer} onValueChange={(v) => handleChange("dealer", v)}>
          <SelectTrigger>
            <SelectValue placeholder="All Dealers" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="">All Dealers</SelectItem>
            <SelectItem value="SAIANSHI ASSOCIATES">SAIANSHI ASSOCIATES</SelectItem>
            <SelectItem value="Test Dealer">Test Dealer</SelectItem>
          </SelectContent>
        </Select>

        {/* Clear Button */}
        {(filters.search || filters.dealer || filters.status) && (
          <Button variant="outline" onClick={clearFilters} className="gap-2">
            <X className="h-4 w-4" />
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  )
}