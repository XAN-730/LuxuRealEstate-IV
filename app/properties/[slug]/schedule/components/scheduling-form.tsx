"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Property } from "@/lib/types"
import { VisitInput } from "@/lib/visits-types"
import { createVisitAction, checkAvailabilityAction } from "@/lib/actions/visits"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar as CalendarIcon, Clock, MessageSquare, AlertCircle, CheckCircle2 } from "lucide-react"
import { toast } from "sonner"

interface SchedulingFormProps {
  property: Property
}

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30", 
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30", 
  "15:00", "15:30", "16:00", "16:30", "17:00"
]

export function SchedulingForm({ property }: SchedulingFormProps) {
  const router = useRouter()
  const [date, setDate] = useState<string>("")
  const [selectedTime, setSelectedTime] = useState<string>("")
  const [message, setMessage] = useState<string>("")
  const [bookedSlots, setBookedSlots] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [checkingAvailability, setCheckingAvailability] = useState(false)

  const agent = property.agent

  useEffect(() => {
    if (date && agent?.id) {
      const checkAvailability = async () => {
        setCheckingAvailability(true)
        const result = await checkAvailabilityAction(agent.id, date)
        if (result.success && result.bookedSlots) {
          // Normalize time strings from DB (might be HH:MM:SS) to HH:MM
          const normalized = result.bookedSlots.map(t => t.substring(0, 5))
          setBookedSlots(normalized)
        }
        setCheckingAvailability(false)
      }
      checkAvailability()
    }
  }, [date, agent?.id])

  const today = new Date().toISOString().split('T')[0]
  const oneYearFromNow = new Date()
  oneYearFromNow.setFullYear(oneYearFromNow.getFullYear() + 1)
  const maxDate = oneYearFromNow.toISOString().split('T')[0]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!date || !selectedTime || !agent?.id) {
      toast.error("Please select a date and time")
      return
    }

    // Additional date validation
    if (date < today) {
      toast.error("You cannot schedule a visit in the past")
      return
    }

    if (date > maxDate) {
      toast.error("You can only schedule visits up to one year in advance")
      return
    }

    setLoading(true)
    
    const visitData: VisitInput = {
      propertyId: property.id,
      agentId: agent.id,
      visitDate: date,
      visitTime: selectedTime,
      message: message.trim() || undefined
    }

    const result = await createVisitAction(visitData)

    if (result.success) {
      toast.success("Visit scheduled successfully!")
      router.push(`/properties/${property.slug}`)
      router.refresh()
    } else {
      toast.error(result.error || "Failed to schedule visit")
    }
    
    setLoading(false)
  }

  if (!agent) {
    return (
      <Card className="border-destructive/50 bg-destructive/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-5 w-5" />
            No Agent Assigned
          </CardTitle>
          <CardDescription>
            This property currently has no assigned agent. Please contact support to schedule a viewing.
          </CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Select Date & Time</CardTitle>
            <CardDescription>
              Choose a convenient time for your property viewing.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="date" className="flex items-center gap-2">
                <CalendarIcon className="h-4 w-4" />
                Viewing Date
              </Label>
              <Input 
                id="date" 
                type="date" 
                min={today}
                max={maxDate}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value)
                  setSelectedTime("") // Reset time when date changes
                }}
                required
              />
            </div>

            {date && (
              <div className="space-y-3">
                <Label className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  Available Time Slots
                </Label>
                {checkingAvailability ? (
                  <div className="flex items-center gap-2 text-sm text-muted-foreground animate-pulse">
                    <Clock className="h-4 w-4 animate-spin" />
                    Checking agent availability...
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                    {TIME_SLOTS.map((slot) => {
                      const isBooked = bookedSlots.includes(slot)
                      return (
                        <Button
                          key={slot}
                          type="button"
                          variant={selectedTime === slot ? "default" : "outline"}
                          size="sm"
                          disabled={isBooked}
                          className="w-full"
                          onClick={() => setSelectedTime(slot)}
                        >
                          {slot}
                        </Button>
                      )
                    })}
                  </div>
                )}
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="message" className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Message to Agent (Optional)
              </Label>
              <textarea
                id="message"
                placeholder="Let the agent know if you have specific interests or questions..."
                className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button 
              className="w-full" 
              onClick={handleSubmit} 
              disabled={loading || !date || !selectedTime || checkingAvailability}
            >
              {loading ? "Booking..." : "Schedule Viewing"}
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Property Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="aspect-video relative overflow-hidden rounded-md">
              <img 
                src={property.images[0] || "/placeholder-property.jpg"} 
                alt={property.title}
                className="object-cover w-full h-full"
              />
            </div>
            <div>
              <h3 className="font-semibold leading-none tracking-tight">{property.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{property.location}</p>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold">
                ${property.price.toLocaleString()}
                {property.status === "For Rent" && <span className="text-sm font-normal text-muted-foreground">/mo</span>}
              </span>
              <Badge variant="secondary">{property.status}</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Real Estate Agent</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={agent.avatar_url || ""} alt={agent.full_name || ""} />
              <AvatarFallback>{agent.full_name?.charAt(0) || "A"}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{agent.full_name}</p>
              <p className="text-sm text-muted-foreground">Certified Agent</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
