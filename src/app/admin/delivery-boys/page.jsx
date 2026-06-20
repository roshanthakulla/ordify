"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Loader2, Plus, Edit, Trash2 } from "lucide-react"

export default function DeliveryBoysPage() {
  const { toast } = useToast()
  const [boys, setBoys] = useState([])
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)
  const [editOpen, setEditOpen] = useState(false)
  const [editingBoy, setEditingBoy] = useState(null)
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    phone: "",
    password: "",
  })

  useEffect(() => {
    fetchBoys()
  }, [])

  async function fetchBoys() {
    try {
      const res = await fetch("/api/delivery-boys")
      const data = await res.json()
      if (data.success) {
        setBoys(data.data)
      }
    } catch (error) {
      console.error("Error:", error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    try {
      const res = await fetch("/api/delivery-boys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
      const data = await res.json()
      if (data.success) {
        toast({ title: "Success ✅", description: "Delivery boy added successfully" })
        setOpen(false)
        fetchBoys()
        setFormData({ name: "", code: "", phone: "", password: "" })
      } else {
        toast({ title: "Error ❌", description: data.error, variant: "destructive" })
      }
    } catch (error) {
      toast({ title: "Error ❌", description: "Something went wrong", variant: "destructive" })
    }
  }

  async function handleDelete(id) {
    if (!confirm("Are you sure you want to delete this delivery boy?")) return
    
    try {
      const res = await fetch(`/api/delivery-boys/${id}`, {
        method: "DELETE",
      })
      const data = await res.json()
      if (data.success) {
        toast({ title: "Deleted ✅", description: "Delivery boy removed" })
        fetchBoys()
      } else {
        toast({ title: "Error ❌", description: data.error, variant: "destructive" })
      }
    } catch (error) {
      toast({ title: "Error ❌", description: "Something went wrong", variant: "destructive" })
    }
  }

  // Edit button click
  function handleEditClick(boy) {
    setEditingBoy(boy)
    setFormData({
      name: boy.name,
      code: boy.code,
      phone: boy.phone,
      password: "", // Password empty rakho, update nahi karna
    })
    setEditOpen(true)
  }

  async function handleEditSubmit(e) {
    e.preventDefault()
    try {
      const updateData = {
        name: formData.name,
        code: formData.code,
        phone: formData.phone,
      }
      // Agar password diya hai toh update karo
      if (formData.password) {
        updateData.password = formData.password
      }

      const res = await fetch(`/api/delivery-boys/${editingBoy._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      })
      const data = await res.json()
      if (data.success) {
        toast({ title: "Updated ✅", description: "Delivery boy updated" })
        setEditOpen(false)
        fetchBoys()
        setFormData({ name: "", code: "", phone: "", password: "" })
      } else {
        toast({ title: "Error ❌", description: data.error, variant: "destructive" })
      }
    } catch (error) {
      toast({ title: "Error ❌", description: "Something went wrong", variant: "destructive" })
    }
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="text-center py-10">Loading...</div>
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Delivery Boys</h1>
        
        {/* Add Button */}
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-green-600 hover:bg-green-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Delivery Boy
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Delivery Boy</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label>Name *</Label>
                <Input 
                  name="name" 
                  value={formData.name} 
                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                  placeholder="Enter full name"
                  required 
                />
              </div>
              <div>
                <Label>Code *</Label>
                <Input 
                  name="code" 
                  value={formData.code} 
                  onChange={(e) => setFormData({...formData, code: e.target.value})} 
                  placeholder="e.g., DEL001"
                  required 
                />
                <p className="text-xs text-gray-400 mt-1">Unique code for login</p>
              </div>
              <div>
                <Label>Phone *</Label>
                <Input 
                  name="phone" 
                  value={formData.phone} 
                  onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                  placeholder="9876543210"
                  required 
                />
              </div>
              <div>
                <Label>Password *</Label>
                <Input 
                  name="password" 
                  type="password"
                  value={formData.password} 
                  onChange={(e) => setFormData({...formData, password: e.target.value})} 
                  placeholder="Enter password"
                  required 
                />
              </div>
              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                Create Delivery Boy
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* List Table */}
      <Card>
        <CardHeader>
          <CardTitle>Delivery Boys List</CardTitle>
        </CardHeader>
        <CardContent>
          {boys.length === 0 ? (
            <div className="text-center py-10 text-gray-500">
              No delivery boys found. Click <span className="font-semibold">"Add Delivery Boy"</span> to create one.
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Deliveries</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-center">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {boys.map((boy) => (
                  <TableRow key={boy._id}>
                    <TableCell className="font-mono font-bold">{boy.code}</TableCell>
                    <TableCell>{boy.name}</TableCell>
                    <TableCell>{boy.phone}</TableCell>
                    <TableCell>{boy.totalDeliveries || 0}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded text-xs ${
                        boy.isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                      }`}>
                        {boy.isActive ? "Active" : "Inactive"}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <div className="flex justify-center gap-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditClick(boy)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button 
                          variant="destructive" 
                          size="sm"
                          onClick={() => handleDelete(boy._id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Delivery Boy</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmit} className="space-y-4">
            <div>
              <Label>Name *</Label>
              <Input 
                name="name" 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                required 
              />
            </div>
            <div>
              <Label>Code *</Label>
              <Input 
                name="code" 
                value={formData.code} 
                onChange={(e) => setFormData({...formData, code: e.target.value})} 
                required 
              />
            </div>
            <div>
              <Label>Phone *</Label>
              <Input 
                name="phone" 
                value={formData.phone} 
                onChange={(e) => setFormData({...formData, phone: e.target.value})} 
                required 
              />
            </div>
            <div>
              <Label>Password (Leave blank to keep current)</Label>
              <Input 
                name="password" 
                type="password"
                value={formData.password} 
                onChange={(e) => setFormData({...formData, password: e.target.value})} 
                placeholder="Enter new password to change"
              />
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Update Delivery Boy
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}