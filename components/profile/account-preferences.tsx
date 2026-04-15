"use client"

import * as React from "react"
import { Bell, Mail, Lock, Shield, ArrowRight, Save, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { UserPreferences, UserProfile } from "@/lib/user-types"
import { Separator } from "@/components/ui/separator"
import { toast } from "sonner"

interface AccountPreferencesProps {
  profile: UserProfile;
  preferences: UserPreferences;
  onUpdatePreferences: (prefs: Partial<UserPreferences>) => Promise<void>;
  onChangeEmail: (email: string) => Promise<void>;
}

export function AccountPreferences({ 
  profile, 
  preferences, 
  onUpdatePreferences,
  onChangeEmail 
}: AccountPreferencesProps) {
  const [email, setEmail] = React.useState(profile.email)
  const [localPrefs, setLocalPrefs] = React.useState(preferences)
  const [isSaving, setIsSaving] = React.useState(false)

  const handleToggle = async (key: keyof UserPreferences, value: boolean) => {
    const updated = { ...localPrefs, [key]: value }
    setLocalPrefs(updated)
    try {
      await onUpdatePreferences({ [key]: value })
    } catch (error) {
      setLocalPrefs(localPrefs) // Rollback
    }
  }

  const handleEmailChange = async () => {
    if (email === profile.email) return
    setIsSaving(true)
    try {
      await onChangeEmail(email)
      toast.success("Email update initiated. Please check your inbox.")
    } catch (error) {
      toast.error("Failed to update email.")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      {/* Account Settings */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="size-10 rounded-2xl bg-slate-100 flex items-center justify-center">
            <Shield className="size-5 text-slate-600" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-slate-900 text-center md:text-left">
            Account Security
          </h2>
        </div>

        <div className="grid gap-6 p-8 rounded-[2.5rem] border bg-white shadow-sm">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-semibold text-slate-700 ml-1">Email Address</Label>
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
                <Input 
                  id="email"
                  type="email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 rounded-xl border-slate-200 focus:ring-primary/20"
                />
              </div>
              <Button 
                onClick={handleEmailChange} 
                disabled={email === profile.email || isSaving}
                className="h-12 px-8 rounded-xl font-bold transition-all shadow-md active:scale-95"
              >
                Change
              </Button>
            </div>
            <p className="text-[11px] text-slate-400 ml-1 flex items-center gap-1.5">
              <Info className="size-3" />
              We will send a confirmation link to your new email address.
            </p>
          </div>

          <Separator className="my-2" />

          <div className="flex items-center justify-between py-2">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <Lock className="size-4 text-slate-600" />
                <span className="font-bold text-slate-900">Password</span>
              </div>
              <p className="text-sm text-slate-500">Update your security credentials regularly.</p>
            </div>
            <Button variant="outline" className="rounded-xl h-10 px-5 font-semibold border-slate-200 hover:bg-slate-50">
              Update
            </Button>
          </div>
        </div>
      </section>

      {/* Notification Preferences */}
      <section className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="size-10 rounded-2xl bg-slate-100 flex items-center justify-center">
            <Bell className="size-5 text-slate-600" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-slate-900">
            Notification Preferences
          </h2>
        </div>

        <div className="grid gap-0 p-2 rounded-[2.5rem] border bg-white shadow-sm divide-y divide-slate-50">
          <PreferenceToggle 
            title="New Property Alerts"
            description="Get notified when a property matching your interest is listed."
            checked={localPrefs.new_property_alerts}
            onCheckedChange={(v) => handleToggle('new_property_alerts', v)}
          />
          <PreferenceToggle 
            title="Visit Reminders"
            description="Receive reminders for your scheduled property tours."
            checked={localPrefs.visit_reminders}
            onCheckedChange={(v) => handleToggle('visit_reminders', v)}
          />
          <PreferenceToggle 
            title="Marketing & Updates"
            description="Receive news about LuxeEstate features and curated collections."
            checked={localPrefs.marketing_emails}
            onCheckedChange={(v) => handleToggle('marketing_emails', v)}
          />
        </div>
      </section>

      {/* Footer link */}
      <div className="text-center pt-4 pb-10">
        <Button variant="link" className="text-slate-500 font-semibold hover:text-primary transition-colors gap-2">
          View all account settings
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}

interface PreferenceToggleProps {
  title: string;
  description: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

function PreferenceToggle({ title, description, checked, onCheckedChange }: PreferenceToggleProps) {
  return (
    <div className="flex items-center justify-between p-6 hover:bg-slate-50/50 transition-colors rounded-2xl">
      <div className="space-y-1 pr-8">
        <Label className="text-base font-bold text-slate-900 leading-none">{title}</Label>
        <p className="text-sm text-slate-500">{description}</p>
      </div>
      <Switch 
        checked={checked} 
        onCheckedChange={onCheckedChange}
        className="data-[state=checked]:bg-primary"
      />
    </div>
  )
}
