"use server"

import { revalidatePath } from "next/cache"
import { deleteProperty as deleteFromDb } from "@/lib/properties"
import { createClient } from "@/lib/supabase/server"

export async function deletePropertyAction(id: string) {
  try {
    const supabase = await createClient()
    const { success, error } = await deleteFromDb(id, supabase)
    
    if (success) {
      revalidatePath("/admin/properties")
      return { success: true }
    }
    
    return { success: false, error: error?.message || "Failed to delete property" }
  } catch (e: unknown) {
    const errorMessage = e instanceof Error ? e.message : "An unexpected error occurred"
    console.error("Delete Action Error:", e)
    return { success: false, error: errorMessage }
  }
}
