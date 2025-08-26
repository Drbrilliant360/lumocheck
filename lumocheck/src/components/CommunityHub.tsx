import React, { useState } from 'react'
import { ChevronUp, ChevronDown, MessageSquare, Award, TrendingUp, Users, Calendar } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Textarea } from './ui/textarea'

interface Comment {
  id: string
  author: string
  avatar?: string
  content: string
  votes: number
  timeAgo: string
}

interface Thread {
  id: string
  claim: string
  communityScore: number
  agreePercentage: number
  disagreePercentage: number
  commentsCount: number
  topComments: Comment[]
  timeAgo: string
  category: string
}

interface LeaderboardUser {
  id: string
  name: string
  avatar?: string
  score: number
  badge: string
  verifiedClaims: number
}

export function CommunityHub() {
  const [threads] = useState<Thread[]>([
    {
      id: '1',
      claim: 'Electric vehicles produce zero emissions throughout their lifecycle',
      communityScore: 72,
      agreePercentage: 28,
      disagreePercentage: 72,
      commentsCount: 156,
      timeAgo: '2 hours ago',
      category: 'Environment',
      topComments: [
        {
          id: '1',
          author: 'Dr. Sarah Chen',
          content: 'This is misleading. While EVs produce zero direct emissions, manufacturing batteries has significant environmental impact.',
          votes: 89,
          timeAgo: '1 hour ago'
        },
        {
          id: '2',
          author: 'Mike Rodriguez',
          content: 'Agreed with Dr. Chen. We need to consider the full lifecycle including mining and electricity generation.',
          votes: 45,
          timeAgo: '45 minutes ago'
        }
      ]
    },
    {
      id: '2',
      claim: 'Drinking 8 glasses of water daily is medically necessary for everyone',
      communityScore: 45,
      agreePercentage: 35,
      disagreePercentage: 65,
      commentsCount: 89,
      timeAgo: '4 hours ago',
      category: 'Health',
      topComments: [
        {
          id: '3',
          author: 'Prof. Lisa Park',
          content: 'The 8x8 rule lacks scientific evidence. Water needs vary greatly based on activity, climate, and individual factors.',
          votes: 67,
          timeAgo: '2 hours ago'
        }
      ]
    },
    {
      id: '3',
      claim: 'Artificial intelligence will replace most human jobs by 2030',
      communityScore: 58,
      agreePercentage: 42,
      disagreePercentage: 58,
      commentsCount: 234,
      timeAgo: '6 hours ago',
      category: 'Technology',
      topComments: [
        {
          id: '4',
          author: 'Alex Thompson',
          content: 'While AI will automate many tasks, it will also create new job categories. History shows technology evolution creates more jobs than it destroys.',
          votes: 124,
          timeAgo: '3 hours ago'
        }
      ]
    }
  ])

  const [leaderboard] = useState<LeaderboardUser[]>([
    {
      id: '1',
      name: 'Dr. Sarah Chen',
      score: 2456,
      badge: 'Expert Contributor',
      verifiedClaims: 89
    },
    {
      id: '2',
      name: 'Prof. Lisa Park',
      score: 2134,
      badge: 'Fact-Check Master',
      verifiedClaims: 76
    },
    {
      id: '3',
      name: 'Alex Thompson',
      score: 1987,
      badge: 'Truth Seeker',
      verifiedClaims: 65
    },
    {
      id: '4',
      name: 'Mike Rodriguez',
      score: 1654,
      badge: 'Verified Expert',
      verifiedClaims: 54
    }
  ])

  const [expandedThreads, setExpandedThreads] = useState<Set<string>>(new Set())
  const [newComment, setNewComment] = useState('')

  const toggleThread = (threadId: string) => {
    const newExpanded = new Set(expandedThreads)
    if (newExpanded.has(threadId)) {
      newExpanded.delete(threadId)
    } else {
      newExpanded.add(threadId)
    }
    setExpandedThreads(newExpanded)
  }

  const VoteButton = ({ votes, type }: { votes: number; type: 'up' | 'down' }) => (
    <Button variant="ghost" size="sm" className="flex items-center space-x-1">
      {type === 'up' ? (
        <ChevronUp className="w-4 h-4" />
      ) : (
        <ChevronDown className="w-4 h-4" />
      )}
      <span className="text-xs">{votes}</span>
    </Button>
  )

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-medium mb-2">Community Hub</h1>
        <p className="text-muted-foreground">
          Join the discussion and help verify claims with the community
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Discussion Threads */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-medium">Active Discussions</h2>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <TrendingUp className="w-4 h-4 mr-2" />
                Trending
              </Button>
              <Button variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                Recent
              </Button>
            </div>
          </div>

          {threads.map((thread) => (
            <Card key={thread.id} className="overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Badge variant="outline">{thread.category}</Badge>
                      <span className="text-sm text-muted-foreground">{thread.timeAgo}</span>
                    </div>
                    <CardTitle className="text-base leading-relaxed">
                      {thread.claim}
                    </CardTitle>
                  </div>
                  <div className="text-center ml-4">
                    <div className="text-2xl font-medium">{thread.communityScore}%</div>
                    <div className="text-xs text-muted-foreground">Community Score</div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                {/* Community Voting */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="flex items-center justify-between p-2 bg-green-50 rounded-lg">
                    <span className="text-sm">Agree</span>
                    <span className="font-medium text-green-700">{thread.agreePercentage}%</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-red-50 rounded-lg">
                    <span className="text-sm">Disagree</span>
                    <span className="font-medium text-red-700">{thread.disagreePercentage}%</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    <VoteButton votes={Math.floor(thread.agreePercentage * 10)} type="up" />
                    <VoteButton votes={Math.floor(thread.disagreePercentage * 10)} type="down" />
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleThread(thread.id)}
                    className="flex items-center space-x-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>{thread.commentsCount} comments</span>
                  </Button>
                </div>

                {/* Comments (when expanded) */}
                {expandedThreads.has(thread.id) && (
                  <div className="mt-4 pt-4 border-t">
                    <div className="space-y-3 mb-4">
                      {thread.topComments.map((comment) => (
                        <div key={comment.id} className="flex space-x-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={comment.avatar} />
                            <AvatarFallback>{comment.author[0]}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-1">
                              <span className="font-medium text-sm">{comment.author}</span>
                              <span className="text-xs text-muted-foreground">{comment.timeAgo}</span>
                            </div>
                            <p className="text-sm mb-2">{comment.content}</p>
                            <div className="flex items-center space-x-2">
                              <VoteButton votes={comment.votes} type="up" />
                              <Button variant="ghost" size="sm" className="text-xs">
                                Reply
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Add Comment */}
                    <div className="border-t pt-3">
                      <Textarea
                        placeholder="Add your perspective to this discussion..."
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        className="mb-2"
                      />
                      <Button size="sm">Post Comment</Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Leaderboard Sidebar */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Award className="w-5 h-5 mr-2" />
                Top Contributors
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leaderboard.map((user, index) => (
                  <div key={user.id} className="flex items-center space-x-3">
                    <div className="text-center w-8">
                      <span className="font-medium text-sm">#{index + 1}</span>
                    </div>
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.badge}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-xs">{user.score} pts</span>
                        <span className="text-xs text-muted-foreground">•</span>
                        <span className="text-xs text-muted-foreground">{user.verifiedClaims} verified</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Community Stats */}
          <Card className="mt-4">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Community Stats
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm">Active Members</span>
                  <span className="font-medium">12,456</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Claims Verified</span>
                  <span className="font-medium">3,789</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">This Week</span>
                  <span className="font-medium">234</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}