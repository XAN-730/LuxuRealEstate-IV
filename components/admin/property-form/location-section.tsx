"use client"

import { useFormContext } from "react-hook-form"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PropertyFormValues } from "@/lib/validations/property"
import { MapPin } from "lucide-react"

export function LocationSection() {
  const { control } = useFormContext<PropertyFormValues>()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Location</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <FormField
          control={control}
          name="address"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Property Address</FormLabel>
              <div className="relative">
                <MapPin className="absolute left-2.5 top-2.5 size-4 text-muted-foreground" />
                <FormControl>
                  <Input className="pl-9" placeholder="Enter full address" {...field} />
                </FormControl>
              </div>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="aspect-video w-full rounded-md bg-muted flex items-center justify-center border-2 border-dashed border-muted-foreground/20">
          <div className="text-center">
            <MapPin className="mx-auto size-8 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground font-medium">Map Placeholder</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Interactive map integration coming soon</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
