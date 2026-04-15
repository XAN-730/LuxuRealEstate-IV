"use client"

import * as React from "react"
import { useFormContext } from "react-hook-form"
import { Upload, X, Image as ImageIcon, Loader2, Star } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import { createClient } from "@/lib/supabase/client"
import { toast } from "sonner"

interface ImageUploadProps {
  name?: string
  label?: string
  description?: string
  maxFiles?: number
}

export function ImageUpload({
  name = "images",
  label = "Property Images",
  description = "Drag & drop images or click to select (max 10 images). At least one image is required.",
  maxFiles = 10,
}: ImageUploadProps) {
  const { control, watch, setValue } = useFormContext()
  const [isDragging, setIsDragging] = React.useState(false)
  const [isUploading, setIsUploading] = React.useState(false)
  
  const images = watch(name) || []

  const handleUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return
    
    // Initialize client only when needed to avoid crashes on load
    const supabase = createClient()
    if (!supabase) {
      toast.error("Supabase client not initialized. Check your environment variables.")
      return
    }

    if (images.length + files.length > maxFiles) {
      toast.error(`You can only upload up to ${maxFiles} images.`)
      return
    }

    setIsUploading(true)
    const newImages = [...images]

    try {
      for (const file of Array.from(files)) {
        const fileExt = file.name.split(".").pop()
        const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`
        const filePath = `${fileName}`

        const { error } = await supabase.storage
          .from("properties")
          .upload(filePath, file)

        if (error) throw error

        const { data: { publicUrl } } = supabase.storage
          .from("properties")
          .getPublicUrl(filePath)

        newImages.push(publicUrl)
      }

      setValue(name, newImages, { shouldValidate: true })
      toast.success("Images uploaded successfully.")
    } catch (error: any) {
      toast.error(`Error uploading images: ${error.message}`)
    } finally {
      setIsUploading(false)
    }
  }

  const setMainImage = React.useCallback((index: number) => {
    const newImages = [...images]
    const mainImage = newImages.splice(index, 1)[0]
    newImages.unshift(mainImage)
    setValue(name, newImages)
    toast.success("Main image updated.")
  }, [images, name, setValue])

  const removeImage = React.useCallback(async (index: number) => {
    const urlToRemove = images[index]
    const newImages = [...images]
    newImages.splice(index, 1)
    setValue(name, newImages)

    try {
      const supabase = createClient()
      const fileName = urlToRemove.split("/").pop()
      if (fileName && supabase) {
        await supabase.storage.from("properties").remove([fileName])
      }
    } catch (error) {
      console.error("Error deleting image from storage:", error)
    }
  }, [images, name, setValue])

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const onDragLeave = () => {
    setIsDragging(false)
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    handleUpload(e.dataTransfer.files)
  }

  const onFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleUpload(e.target.files)
  }

  return (
    <FormField
      control={control}
      name={name}
      render={() => (
        <FormItem className="space-y-4">
          <FormLabel>{label}</FormLabel>
          <FormControl>
            <div className="space-y-4">
              <div
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                className={cn(
                  "border-muted-foreground/25 hover:bg-accent/50 group relative flex h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed transition-colors",
                  isDragging && "border-primary bg-accent/50",
                  isUploading && "pointer-events-none opacity-50"
                )}
              >
                <div className="flex flex-col items-center justify-center gap-1 text-center">
                  <div className="bg-muted rounded-full p-2">
                    {isUploading ? (
                      <Loader2 className="text-muted-foreground h-6 w-6 animate-spin" />
                    ) : (
                      <Upload className="text-muted-foreground h-6 w-6" />
                    )}
                  </div>
                  <div className="text-sm font-medium">
                    {isUploading ? "Uploading images..." : "Drag & drop images"}
                  </div>
                  <div className="text-muted-foreground text-xs">
                    or click to select
                  </div>
                </div>
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={onFileSelect}
                  className="absolute inset-0 cursor-pointer opacity-0"
                  disabled={images.length >= maxFiles || isUploading}
                />
              </div>

              {images.length > 0 && (
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
                  {images.map((url: string, index: number) => (
                    <div
                      key={url}
                      className={cn(
                        "group relative aspect-square overflow-hidden rounded-lg border",
                        index === 0 && "ring-primary border-primary ring-2"
                      )}
                    >
                      <img
                        src={url}
                        alt={`Property image ${index + 1}`}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                      {index === 0 && (
                        <div className="bg-primary text-primary-foreground absolute top-2 left-2 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase">
                          Main
                        </div>
                      )}
                      <div className="absolute top-2 right-2 flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        {index !== 0 && (
                          <button
                            type="button"
                            onClick={() => setMainImage(index)}
                            aria-label={`Set image ${index + 1} as main`}
                            className="bg-background/90 text-foreground hover:bg-background rounded-full p-1.5 shadow-sm transition-colors"
                          >
                            <Star className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          aria-label={`Remove image ${index + 1}`}
                          className="bg-destructive/90 text-destructive-foreground hover:bg-destructive rounded-full p-1.5 shadow-sm transition-colors"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </FormControl>
          <FormDescription>{description}</FormDescription>
          <FormMessage />
        </FormItem>
      )}
    />
  )
}
