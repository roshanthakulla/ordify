"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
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
import { useToast } from "@/hooks/use-toast"
import { Loader2, Bike, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function DeliveryBoyLogin() {
  const router = useRouter()
  const { toast } = useToast()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)

    // Simple login - Direct API call se verify karo
    try {
      const res = await fetch("/api/delivery-boys")
      const data = await res.json()

      if (data.success) {
        const boy = data.data.find(
          (b) => b.code === formData.code && b.password === formData.password
        )

        if (boy) {
          // Store delivery boy info in localStorage
          localStorage.setItem(
            "deliveryBoy",
            JSON.stringify({
              id: boy._id,
              name: boy.name,
              code: boy.code,
            })
          )

          toast({
            title: "Login Successful",
            description: `Welcome ${boy.name}!`,
          })

          router.push("/delivery-boy/dashboard")
        } else {
          toast({
            title: "Login Failed",
            description: "Invalid Code or password",
            variant: "destructive",
          })
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
           {/* Back to Home Button */}
          <Link href="/" className="absolute left-4 top-4">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-gray">
              <ArrowLeft className="w-4 h-4 mr-1" />
              Back
            </Button>
          </Link>
          <div className="flex justify-center mb-4">
            <div className="bg-blue-100 p-3 rounded-full">
              <Bike className="w-8 h-8 text-blue-600" />
            </div>
          </div>
          <CardTitle className="text-2xl">Delivery Boy Login</CardTitle>
          <CardDescription>
            Enter your Code and password to access your deliveries
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Code</Label>
              <Input
                id="code"
                name="code"
                placeholder="Enter your code"
                value={formData.code}
                onChange={handleChange}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" disabled={loading}>
              {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {loading ? "Logging in..." : "Login"}
            </Button>
          </form>

        </CardContent>
      </Card>
    </div>
  )
}