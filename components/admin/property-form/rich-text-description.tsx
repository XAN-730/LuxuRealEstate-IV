"use client"

import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import { useFormContext } from "react-hook-form"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PropertyFormValues } from "@/lib/validations/property"
import { useEffect } from "react"
import { 
  Bold, 
  Italic, 
  List, 
  ListOrdered, 
  Heading2, 
  Quote 
} from "lucide-react"

export function RichTextDescription() {
  const { control, setValue, watch } = useFormContext<PropertyFormValues>()
  const description = watch("description")

  const editor = useEditor({
    extensions: [StarterKit],
    content: description,
    immediatelyRender: false,
    editorProps: {
      attributes: {
        class: "min-h-[200px] w-full px-3 py-2 text-sm focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ProseMirror",
      },
    },
    onUpdate: ({ editor }) => {
      setValue("description", editor.getHTML(), {
        shouldValidate: true,
        shouldDirty: true,
      })
    },
  })

  useEffect(() => {
    if (editor && description !== editor.getHTML()) {
      editor.commands.setContent(description || "", false)
    }
  }, [description, editor])

  if (!editor) {
    return null
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Property Description</CardTitle>
      </CardHeader>
      <CardContent>
        <FormField
          control={control}
          name="description"
          render={() => (
            <FormItem>
              <FormLabel className="sr-only">Description</FormLabel>
              <FormControl>
                <div className="flex flex-col rounded-md border border-input">
                  <div className="flex flex-wrap gap-1 p-1 border-b bg-muted/50">
                    <button
                      type="button"
                      onClick={() => editor.chain().focus().toggleBold().run()}
                      className={`p-1.5 rounded-md hover:bg-accent ${editor.isActive('bold') ? 'bg-accent text-accent-foreground' : ''}`}
                      title="Bold"
                    >
                      <Bold className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => editor.chain().focus().toggleItalic().run()}
                      className={`p-1.5 rounded-md hover:bg-accent ${editor.isActive('italic') ? 'bg-accent text-accent-foreground' : ''}`}
                      title="Italic"
                    >
                      <Italic className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                      className={`p-1.5 rounded-md hover:bg-accent ${editor.isActive('heading', { level: 2 }) ? 'bg-accent text-accent-foreground' : ''}`}
                      title="Heading 2"
                    >
                      <Heading2 className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => editor.chain().focus().toggleBulletList().run()}
                      className={`p-1.5 rounded-md hover:bg-accent ${editor.isActive('bulletList') ? 'bg-accent text-accent-foreground' : ''}`}
                      title="Bullet List"
                    >
                      <List className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => editor.chain().focus().toggleOrderedList().run()}
                      className={`p-1.5 rounded-md hover:bg-accent ${editor.isActive('orderedList') ? 'bg-accent text-accent-foreground' : ''}`}
                      title="Ordered List"
                    >
                      <ListOrdered className="size-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => editor.chain().focus().toggleBlockquote().run()}
                      className={`p-1.5 rounded-md hover:bg-accent ${editor.isActive('blockquote') ? 'bg-accent text-accent-foreground' : ''}`}
                      title="Blockquote"
                    >
                      <Quote className="size-4" />
                    </button>
                  </div>
                  <EditorContent editor={editor} />
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </CardContent>
    </Card>
  )
}
