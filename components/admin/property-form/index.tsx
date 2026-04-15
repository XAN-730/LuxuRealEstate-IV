"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { Loader2, Save, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Form } from "@/components/ui/form"
import { propertyFormSchema, PropertyFormValues } from "@/lib/validations/property"
import { createProperty } from "@/lib/properties"
import { getUsers } from "@/lib/users"
import { UserProfile } from "@/lib/user-types"

import { BasicInfoSection } from "./basic-info-section"
import { DetailsSection } from "./details-section"
import { LocationSection } from "./location-section"
import { AmenitiesSection } from "./amenities-section"
import { RichTextDescription } from "./rich-text-description"
import { ImageUpload } from "./image-upload"
import { AgentSection } from "./agent-section"

export function AddPropertyForm() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  const [agents, setAgents] = React.useState<UserProfile[]>([])

  React.useEffect(() => {
    setMounted(true)
    
    // Fetch potential agents
    const fetchAgents = async () => {
      try {
        const { data } = await getUsers({ 
          search: "", 
          role: "All", 
          page: 1, 
          pageSize: 100 
        })
        // Filter to only show users who can be agents
        const filteredAgents = data.filter(u => ["Agent", "Broker", "Administrator"].includes(u.role))
        setAgents(filteredAgents)
      } catch (error) {
        console.error("Failed to fetch agents:", error)
      }
    }
    fetchAgents()
  }, [])

  const form = useForm<PropertyFormValues>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: {
      title: "",
      price: 0,
      status: "For Sale",
      category: "House",
      description: "Please enter a detailed description of the property here.",
      address: "",
      area: 0,
      yearBuilt: new Date().getFullYear(),
      beds: 0,
      baths: 0,
      garage: 0,
      amenities: [],
      images: ["https://example.com/placeholder-image.jpg"],
      agentId: "",
      isFeatured: false,
      isDraft: true,
    },
  })

  async function onSubmit(values: PropertyFormValues) {
    setIsSubmitting(true)
    try {
      const { data, error } = await createProperty(values)
      if (error) throw error

      toast.success(values.isDraft ? "Draft saved successfully!" : "Property published successfully!")
      router.push("/admin/properties")
      router.refresh()
    } catch (error: any) {
      toast.error(error.message || "Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!mounted) {
    return null
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 pb-20">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <BasicInfoSection />
            <RichTextDescription />
            <DetailsSection />
            <AmenitiesSection />
            <LocationSection />
            <AgentSection agents={agents} />
          </div>
          <div className="space-y-8">
            <ImageUpload />
            
            <div className="bg-card rounded-lg border p-6 space-y-4 sticky top-24">
              <h3 className="font-semibold text-lg">Actions</h3>
              <div className="flex flex-col gap-3">
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  onClick={() => form.setValue("isDraft", false)}
                  className="w-full"
                >
                  {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
                  Publish Property
                </Button>
                <Button 
                  type="submit" 
                  variant="outline" 
                  disabled={isSubmitting}
                  onClick={() => form.setValue("isDraft", true)}
                  className="w-full"
                >
                  {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                  Save as Draft
                </Button>
                <Button 
                  type="button" 
                  variant="ghost" 
                  disabled={isSubmitting}
                  onClick={() => router.back()}
                  className="w-full"
                >
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </Form>
  )
}
