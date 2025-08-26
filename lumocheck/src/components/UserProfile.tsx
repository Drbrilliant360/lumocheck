import React, { useState } from 'react'
import { User, Settings, Bell, Shield, Moon, Sun, Download, Share2, Bookmark, CheckCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Switch } from './ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Badge } from './ui/badge'
import { Progress } from './ui/progress'
import { Label } from './ui/label'

interface UserStats {
  verifiedClaims: number
  savedArticles: number
  communityScore: number
  accuracy: number
  level: string
  nextLevelProgress: number
}

interface Verification {
  id: string
  claim: string
  result: 'true' | 'false' | 'misleading'
  date: string
  confidence: number
}

interface SavedArticle {
  id: string
  title: string
  category: string
  savedDate: string
  truthScore: number
}

export function UserProfile() {
  const [darkMode, setDarkMode] = useState(false)
  const [notifications, setNotifications] = useState({
    email: true,
    push: false,
    community: true,
    weekly: true
  })

  const [userStats] = useState<UserStats>({
    verifiedClaims: 47,
    savedArticles: 23,
    communityScore: 1847,
    accuracy: 89,
    level: 'Truth Seeker',
    nextLevelProgress: 73
  })

  const [recentVerifications] = useState<Verification[]>([
    {
      id: '1',
      claim: 'Electric vehicles produce zero emissions',
      result: 'misleading',
      date: '2 days ago',
      confidence: 78
    },
    {
      id: '2',
      claim: 'COVID vaccines alter human DNA',
      result: 'false',
      date: '5 days ago',
      confidence: 96
    },
    {
      id: '3',
      claim: 'Climate change is primarily caused by human activity',
      result: 'true',
      date: '1 week ago',
      confidence: 94
    }
  ])

  const [savedArticles] = useState<SavedArticle[]>([
    {
      id: '1',
      title: 'Understanding AI Content Detection Methods',
      category: 'Technology',
      savedDate: '3 days ago',
      truthScore: 92
    },
    {
      id: '2',
      title: 'Vaccine Misinformation: Common Myths Debunked',
      category: 'Health',
      savedDate: '1 week ago',
      truthScore: 88
    },
    {
      id: '3',
      title: 'Social Media Algorithm Bias Research',
      category: 'Technology',
      savedDate: '2 weeks ago',
      truthScore: 83
    }
  ])

  const getResultColor = (result: string) => {
    switch (result) {
      case 'true':
        return 'bg-green-100 text-green-800'
      case 'false':
        return 'bg-red-100 text-red-800'
      case 'misleading':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    // In a real app, this would update the theme
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-medium mb-2">Profile & Settings</h1>
        <p className="text-muted-foreground">
          Manage your account, view your contributions, and customize your experience
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Overview */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader className="text-center">
              <Avatar className="w-20 h-20 mx-auto mb-4">
                <AvatarImage src="/placeholder-avatar.jpg" />
                <AvatarFallback className="text-xl">JD</AvatarFallback>
              </Avatar>
              <CardTitle>John Doe</CardTitle>
              <p className="text-sm text-muted-foreground">john.doe@example.com</p>
              <Badge className="mt-2">{userStats.level}</Badge>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Reputation Score */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Community Score</span>
                  <span className="font-medium">{userStats.communityScore}</span>
                </div>
                <Progress value={(userStats.communityScore / 2500) * 100} className="h-2" />
              </div>

              {/* Level Progress */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Next Level Progress</span>
                  <span className="font-medium">{userStats.nextLevelProgress}%</span>
                </div>
                <Progress value={userStats.nextLevelProgress} className="h-2" />
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                <div className="text-center">
                  <div className="text-2xl font-medium">{userStats.verifiedClaims}</div>
                  <div className="text-xs text-muted-foreground">Verified Claims</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-medium">{userStats.accuracy}%</div>
                  <div className="text-xs text-muted-foreground">Accuracy Rate</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="verifications" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="verifications">My Verifications</TabsTrigger>
              <TabsTrigger value="saved">Saved Articles</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* My Verifications Tab */}
            <TabsContent value="verifications" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Recent Fact-Checks</h3>
                <Button variant="outline" size="sm">
                  <Download className="w-4 h-4 mr-2" />
                  Export
                </Button>
              </div>
              
              <div className="space-y-3">
                {recentVerifications.map((verification) => (
                  <Card key={verification.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <p className="font-medium mb-2 line-clamp-2">
                            {verification.claim}
                          </p>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <span>{verification.date}</span>
                            <span>•</span>
                            <span>Confidence: {verification.confidence}%</span>
                          </div>
                        </div>
                        <div className="ml-4 flex flex-col items-end space-y-2">
                          <Badge className={getResultColor(verification.result)}>
                            {verification.result.toUpperCase()}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            <Share2 className="w-3 h-3 mr-1" />
                            Share
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Saved Articles Tab */}
            <TabsContent value="saved" className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-medium">Saved Articles ({savedArticles.length})</h3>
                <Button variant="outline" size="sm">
                  <Bookmark className="w-4 h-4 mr-2" />
                  Manage
                </Button>
              </div>
              
              <div className="space-y-3">
                {savedArticles.map((article) => (
                  <Card key={article.id}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-medium mb-2">{article.title}</h4>
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <Badge variant="outline">{article.category}</Badge>
                            <span>Saved {article.savedDate}</span>
                            <span>•</span>
                            <span>Truth Score: {article.truthScore}%</span>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm">
                          Read Article
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              {/* Appearance Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    Appearance
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Dark Mode</Label>
                      <p className="text-sm text-muted-foreground">
                        Switch between light and dark themes
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Sun className="w-4 h-4" />
                      <Switch
                        checked={darkMode}
                        onCheckedChange={toggleDarkMode}
                      />
                      <Moon className="w-4 h-4" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notification Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Bell className="w-5 h-5 mr-2" />
                    Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Receive updates via email
                      </p>
                    </div>
                    <Switch
                      checked={notifications.email}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, email: checked})
                      }
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Push Notifications</Label>
                      <p className="text-sm text-muted-foreground">
                        Browser push notifications
                      </p>
                    </div>
                    <Switch
                      checked={notifications.push}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, push: checked})
                      }
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Community Updates</Label>
                      <p className="text-sm text-muted-foreground">
                        Notifications about community activity
                      </p>
                    </div>
                    <Switch
                      checked={notifications.community}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, community: checked})
                      }
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label>Weekly Summary</Label>
                      <p className="text-sm text-muted-foreground">
                        Weekly digest of fact-checks and articles
                      </p>
                    </div>
                    <Switch
                      checked={notifications.weekly}
                      onCheckedChange={(checked) => 
                        setNotifications({...notifications, weekly: checked})
                      }
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Privacy Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Shield className="w-5 h-5 mr-2" />
                    Privacy
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Profile Visibility</Label>
                    <p className="text-sm text-muted-foreground">
                      Control who can see your profile and contributions
                    </p>
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm">Public</Button>
                      <Button variant="outline" size="sm">Community Only</Button>
                      <Button variant="outline" size="sm">Private</Button>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t">
                    <Button variant="destructive" size="sm">
                      Delete Account
                    </Button>
                    <p className="text-xs text-muted-foreground mt-2">
                      This action cannot be undone
                    </p>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}