"use client"

import { useFormContext } from "react-hook-form"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PropertyFormValues } from "@/lib/validations/property"

const AMENITIES_LIST = [
  { id: "swimming-pool", label: "Swimming Pool" },
  { id: "gym", label: "Gym" },
  { id: "parking", label: "Parking" },
  { id: "security", label: "Security" },
  { id: "ac", label: "Air Conditioning" },
  { id: "heating", label: "Central Heating" },
  { id: "laundry", label: "Laundry" },
  { id: "internet", label: "Internet" },
  { id: "balcony", label: "Balcony" },
  { id: "garden", label: "Garden" },
]

export function AmenitiesSection() {
  const { control } = useFormContext<PropertyFormValues>()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Amenities</CardTitle>
      </CardHeader>
      <CardContent>
        <FormField
          control={control}
          name="amenities"
          render={({ field }) => (
            <FormItem>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {AMENITIES_LIST.map((item) => (
                  <div key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                    <Checkbox
                      id={item.id}
                      checked={field.value?.includes(item.label)}
                      onCheckedChange={(checked) => {
                        const currentValues = field.value || []
                        return checked
                          ? field.onChange([...currentValues, item.label])
                          : field.onChange(
                              currentValues.filter(
                                (value) => value !== item.label
                              )
                            )
                      }}
                    />
                    <label
                      htmlFor={item.id}
                      className="text-sm font-normal cursor-pointer leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                    >
                      {item.label}
                    </label>
                  </div>
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  )
}
