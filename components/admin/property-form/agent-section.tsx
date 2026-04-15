"use client"

import { useFormContext } from "react-hook-form"
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { UserProfile } from "@/lib/user-types"
import { User, Shield } from "lucide-react"

interface AgentSectionProps {
  agents: UserProfile[]
}

export function AgentSection({ agents }: AgentSectionProps) {
  const { control } = useFormContext()

  return (
    <div className="space-y-4 rounded-lg border bg-card p-6 shadow-sm">
      <div className="flex items-center gap-2 border-b pb-4">
        <User className="h-5 w-5 text-primary" />
        <h3 className="font-semibold text-lg">Agent Assignment</h3>
      </div>
      
      <FormField
        control={control}
        name="agentId"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Assign Agent</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select an agent to manage this property" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="">No agent assigned</SelectItem>
                {agents.map((agent) => (
                  <SelectItem key={agent.id} value={agent.id}>
                    <div className="flex items-center gap-2">
                      <span>{agent.full_name}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Shield className="h-3 w-3" />
                        {agent.role}
                      </span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <FormDescription>
              Assigning an agent allows users to contact them directly for viewings.
            </FormDescription>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  )
}
