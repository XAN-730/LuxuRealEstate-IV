"use server"

import { revalidatePath } from "next/cache"
import { createClient } from "@/lib/supabase/server"
import { createVisit, getAgentAvailability } from "@/lib/visits"
import { VisitInput } from "@/lib/visits-types"

export async function createVisitAction(visitData: VisitInput) {
  try {
    const supabase = await createClient()
    const { success, error, data } = await createVisit(visitData, supabase)
    
    if (success) {
      revalidatePath("/saved") // Revalidate user's saved/visits page if it exists
      revalidatePath(`/properties/${visitData.propertyId}`)
      return { success: true, data }
    }
    
    return { success: false, error: error?.message || "Failed to book visit" }
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred"
    console.error("Create Visit Action Error:", e)
    return { success: false, error: errorMessage }
  }
}

export async function checkAvailabilityAction(agentId: string, date: string) {
  try {
    const supabase = await createClient()
    const { success, error, bookedSlots } = await getAgentAvailability(agentId, date, supabase)
    
    if (success) {
      return { success: true, bookedSlots }
    }
    
    return { success: false, error: error?.message || "Failed to check availability" }
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred"
    console.error("Check Availability Action Error:", e)
    return { success: false, error: errorMessage }
  }
}
