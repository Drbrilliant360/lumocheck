import React, { useState } from 'react'
import { Search, Bell, Settings, Users, FileText, Shield, User, TrendingUp, Home, Menu, BookOpen, LogOut, LogIn } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from './ui/dropdown-menu'

interface LayoutProps {
  children: React.ReactNode
  activeTab?: string
  onTabChange?: (tab: string) => void
}

export function Layout({ children, activeTab = 'fact-check', onTabChange }: LayoutProps) {
  const [showAuthModal, setShowAuthModal] = useState(false)
  
  const sidebarItems = [
    { id: 'fact-check', label: 'Fact Check', icon: Shield, color: 'text-blue-600' },
    { id: 'fast-check', label: 'Fast Check', icon: TrendingUp, color: 'text-green-600' },
    { id: 'quiz', label: 'Digital Quiz', icon: FileText, color: 'text-purple-600' },
    { id: 'articles', label: 'Articles', icon: BookOpen, color: 'text-indigo-600' },
    { id: 'community', label: 'Community', icon: Users, color: 'text-orange-600' },
    { id: 'settings', label: 'Settings', icon: Settings, color: 'text-gray-600' },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 w-full border-b-2 border-border bg-card classic-shadow">
        <div className="container flex h-16 items-center px-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center classic-shadow">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="font-bold text-xl text-primary">LumoCheck</span>
                <div className="text-xs text-muted-foreground">Fact Verification Platform</div>
              </div>
            </div>
          </div>
          
          <div className="flex-1 mx-8">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search claims, articles, or topics..." 
                className="pl-10 h-10 border-2 border-border focus:border-primary bg-input-background"
              />
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                3
              </Badge>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="w-9 h-9 border-2 border-primary">
                    <AvatarImage src="/placeholder-avatar.jpg" />
                    <AvatarFallback className="bg-primary text-primary-foreground">
                      JD
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <div className="flex flex-col space-y-1 p-2">
                  <p className="text-sm font-medium leading-none">
                    John Doe
                  </p>
                  <p className="text-xs leading-none text-muted-foreground">
                    john.doe@example.com
                  </p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onTabChange?.('settings')}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onTabChange?.('settings')}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Left Sidebar */}
        <aside className="w-64 border-r-2 border-border bg-sidebar min-h-[calc(100vh-4rem)] p-4 classic-shadow">
          <nav className="space-y-2">
            {sidebarItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  className={`w-full justify-start h-11 ${
                    isActive 
                      ? 'bg-primary text-primary-foreground classic-shadow' 
                      : 'hover:bg-accent hover:text-accent-foreground'
                  }`}
                  onClick={() => onTabChange?.(item.id)}
                >
                  <Icon className={`w-5 h-5 mr-3 ${isActive ? 'text-current' : item.color}`} />
                  <span className="font-medium">{item.label}</span>
                  {item.id === 'fast-check' && (
                    <Badge className="ml-auto bg-green-100 text-green-800 text-xs">
                      NEW
                    </Badge>
                  )}
                </Button>
              )
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 bg-background">
          {children}
        </main>

        {/* Right Sidebar */}
        <aside className="w-80 border-l-2 border-border bg-sidebar min-h-[calc(100vh-4rem)] p-4 classic-shadow">
          <div className="space-y-6">
            {/* Trending Topics */}
            <div>
              <h3 className="font-semibold mb-3 flex items-center text-primary">
                <TrendingUp className="w-5 h-5 mr-2" />
                Trending Now
              </h3>
              <div className="space-y-2">
                {[
                  { topic: 'Election Security Claims', count: 247, status: 'hot' },
                  { topic: 'Health Misinformation', count: 189, status: 'rising' },
                  { topic: 'Climate Change Data', count: 156, status: 'stable' },
                  { topic: 'AI Technology News', count: 98, status: 'new' }
                ].map((item, index) => (
                  <div key={index} className="p-3 rounded-lg bg-card border hover:bg-accent cursor-pointer transition-colors classic-shadow">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{item.topic}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-muted-foreground">{item.count}</span>
                        <div className={`w-2 h-2 rounded-full ${
                          item.status === 'hot' ? 'bg-red-500' :
                          item.status === 'rising' ? 'bg-orange-500' :
                          item.status === 'new' ? 'bg-green-500' : 'bg-blue-500'
                        }`}></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-card border rounded-lg p-4 classic-shadow">
              <h3 className="font-semibold mb-3 text-primary">Platform Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Claims Verified Today</span>
                  <span className="font-semibold text-green-600">1,247</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Active Users</span>
                  <span className="font-semibold text-blue-600">8,903</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Accuracy Rate</span>
                  <span className="font-semibold text-purple-600">94.7%</span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h3 className="font-semibold mb-3 text-primary">Recent Verifications</h3>
              <div className="space-y-3">
                {[
                  { claim: 'COVID vaccines contain microchips', status: 'false', time: '2m ago' },
                  { claim: 'Electric cars are 100% emissions-free', status: 'misleading', time: '5m ago' },
                  { claim: 'Drinking water helps weight loss', status: 'true', time: '8m ago' }
                ].map((fact, index) => (
                  <div key={index} className="p-3 rounded-lg bg-card border classic-shadow">
                    <p className="text-sm mb-2 line-clamp-2">{fact.claim}</p>
                    <div className="flex items-center justify-between">
                      <Badge className={`text-xs ${
                        fact.status === 'true' ? 'bg-green-100 text-green-800 border-green-200' :
                        fact.status === 'false' ? 'bg-red-100 text-red-800 border-red-200' :
                        'bg-yellow-100 text-yellow-800 border-yellow-200'
                      }`}>
                        {fact.status.toUpperCase()}
                      </Badge>
                      <span className="text-xs text-muted-foreground">{fact.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      {/* Footer */}
      <footer className="border-t-2 border-border p-4 bg-card classic-shadow">
        <div className="flex justify-center space-x-8 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">About LumoCheck</a>
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Report Misinformation</a>
          <a href="#" className="hover:text-primary transition-colors">API Documentation</a>
        </div>
        <div className="text-center mt-2 text-xs text-muted-foreground">
          © 2024 LumoCheck. Powered by AI fact-checking technology.
        </div>
      </footer>
    </div>
  )
}