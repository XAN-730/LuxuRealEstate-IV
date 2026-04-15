"use client"

import * as React from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProfileHeader } from "@/components/profile/profile-header"
import { ProfileTabs } from "@/components/profile/profile-tabs"
import { SavedPropertiesGrid } from "@/components/profile/saved-properties-grid"
import { UpcomingVisitsList } from "@/components/profile/upcoming-visits-list"
import { AccountPreferences } from "@/components/profile/account-preferences"
import { AvatarUpload } from "@/components/profile/avatar-upload"
import { TabsContent } from "@/components/ui/tabs"
import { createClient } from "@/lib/supabase/client"
import { getProfileData, updateProfileAvatar, updateUserPreferences, FullProfileData } from "@/lib/profile"
import { getFavorites, toggleFavorite, FavoriteProperty } from "@/lib/favorites"
import { getUserVisits } from "@/lib/visits"
import { Visit } from "@/lib/visits-types"
import { UserPreferences } from "@/lib/user-types"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { Loader2 } from "lucide-react"

export default function ProfilePage() {
  const [activeTab, setActiveTab] = React.useState("saved")
  const [data, setData] = React.useState<FullProfileData | null>(null)
  const [favorites, setFavorites] = React.useState<FavoriteProperty[]>([])
  const [visits, setVisits] = React.useState<Visit[]>([])
  const [isLoading, setIsLoading] = React.useState(true)
  const [isDataLoading, setIsDataLoading] = React.useState(true)
  const [isAvatarModalOpen, setIsAvatarModalOpen] = React.useState(false)
  const [userId, setUserId] = React.useState<string | null>(null)
  
  const supabase = createClient()

  React.useEffect(() => {
    async function init() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        window.location.href = "/login?next=/profile"
        return
      }
      setUserId(user.id)
      await loadAllData(user.id)
    }
    init()
  }, [])

  async function loadAllData(uid: string) {
    setIsLoading(true)
    try {
      const [profileRes, favoritesRes, visitsRes] = await Promise.all([
        getProfileData(uid, supabase),
        getFavorites(uid, supabase),
        getUserVisits(supabase)
      ])

      if (profileRes) setData(profileRes)
      setFavorites(favoritesRes)
      if (visitsRes.success && visitsRes.data) {
        setVisits(visitsRes.data)
      }
    } catch (error) {
      console.error("Error loading profile data:", error)
      toast.error("Failed to load your profile information")
    } finally {
      setIsLoading(false)
      setIsDataLoading(false)
    }
  }

  const handleRemoveFavorite = async (propertyId: string) => {
    if (!userId) return
    try {
      const { success } = await toggleFavorite(userId, propertyId, true, supabase)
      if (success) {
        setFavorites(prev => prev.filter(p => p.id !== propertyId))
        if (data) {
          setData({
            ...data,
            counters: { ...data.counters, saved: Math.max(0, data.counters.saved - 1) }
          })
        }
        toast.success("Property removed from favorites")
      }
    } catch (error) {
      toast.error("Failed to remove from favorites")
    }
  }

  const handleUpdatePreferences = async (prefs: Partial<UserPreferences>) => {
    if (!userId) return
    try {
      const { success } = await updateUserPreferences(userId, prefs, supabase)
      if (success && data) {
        setData({
          ...data,
          preferences: { ...data.preferences, ...prefs }
        })
        toast.success("Preferences updated")
      }
    } catch (error) {
      toast.error("Failed to update preferences")
      throw error
    }
  }

  const handleChangeEmail = async (newEmail: string) => {
    const { error } = await supabase.auth.updateUser({ email: newEmail })
    if (error) throw error
  }

  const handleAvatarSuccess = async (url: string) => {
    if (!userId) return
    try {
      const { success } = await updateProfileAvatar(userId, url, supabase)
      if (success && data) {
        setData({
          ...data,
          profile: { ...data.profile, avatar_url: url }
        })
      }
    } catch (error) {
      toast.error("Failed to update profile with new avatar")
    }
  }

  if (isDataLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <Loader2 className="size-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-slate-500 font-medium">Curating your experience...</p>
        </div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="text-center max-w-md">
            <h1 className="text-2xl font-bold mb-4">Unable to load profile</h1>
            <p className="text-muted-foreground mb-8">
              We encountered an issue while fetching your profile information. This might be due to a session timeout or a temporary database error.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={() => window.location.reload()} variant="default">
                Try Again
              </Button>
              <Button onClick={() => window.location.href = "/"} variant="outline">
                Return Home
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1 bg-slate-50/30">
        <ProfileHeader 
          profile={data.profile} 
          counters={data.counters} 
          onAvatarEdit={() => setIsAvatarModalOpen(true)}
        />

        <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab}>
          <TabsContent value="saved" className="mt-0 focus-visible:ring-0">
            <SavedPropertiesGrid 
              favorites={favorites} 
              isLoading={isLoading} 
              onRemove={handleRemoveFavorite} 
            />
          </TabsContent>
          
          <TabsContent value="visits" className="mt-0 focus-visible:ring-0">
            <UpcomingVisitsList 
              visits={visits} 
              isLoading={isLoading} 
              onReschedule={(v) => toast.info(`Rescheduling for ${v.property?.title}`)} 
            />
          </TabsContent>
          
          <TabsContent value="preferences" className="mt-0 focus-visible:ring-0">
            <AccountPreferences 
              profile={data.profile} 
              preferences={data.preferences} 
              onUpdatePreferences={handleUpdatePreferences}
              onChangeEmail={handleChangeEmail}
            />
          </TabsContent>
        </ProfileTabs>
      </main>

      <Footer />

      {userId && (
        <AvatarUpload 
          userId={userId} 
          isOpen={isAvatarModalOpen} 
          onClose={() => setIsAvatarModalOpen(false)} 
          onSuccess={handleAvatarSuccess}
        />
      )}
    </div>
  )
}
