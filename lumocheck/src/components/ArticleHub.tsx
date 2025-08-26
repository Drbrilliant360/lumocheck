import React, { useState } from 'react'
import { Filter, BookOpen, Clock, TrendingUp, ExternalLink, CheckCircle, AlertTriangle, XCircle } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Input } from './ui/input'
import { ImageWithFallback } from './figma/ImageWithFallback'

interface Article {
  id: string
  title: string
  summary: string
  truthScore: number
  status: 'true' | 'false' | 'misleading'
  category: string
  readTime: string
  publishedAt: string
  image: string
  url: string
  trending?: boolean
}

export function ArticleHub() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const categories = ['All', 'Politics', 'Health', 'Tech', 'Finance', 'Environment', 'Science']

  const [articles] = useState<Article[]>([
    {
      id: '1',
      title: 'COVID-19 Vaccine Effectiveness: Latest Research Findings',
      summary: 'Comprehensive analysis of recent studies on vaccine effectiveness against new variants, including breakthrough infection rates and long-term immunity.',
      truthScore: 92,
      status: 'true',
      category: 'Health',
      readTime: '8 min',
      publishedAt: '2 hours ago',
      image: 'medical research laboratory',
      url: '#',
      trending: true
    },
    {
      id: '2',
      title: 'Electric Vehicle Environmental Impact: Full Lifecycle Analysis',
      summary: 'Detailed examination of EV environmental impact from manufacturing to disposal, including battery production and electricity grid considerations.',
      truthScore: 78,
      status: 'misleading',
      category: 'Environment',
      readTime: '12 min',
      publishedAt: '5 hours ago',
      image: 'electric car charging station',
      url: '#'
    },
    {
      id: '3',
      title: 'AI Job Displacement: Separating Fact from Fiction',
      summary: 'Analysis of AI impact on employment, examining historical data and expert predictions about job creation vs. elimination.',
      truthScore: 71,
      status: 'misleading',
      category: 'Tech',
      readTime: '10 min',
      publishedAt: '1 day ago',
      image: 'artificial intelligence robot workplace',
      url: '#'
    },
    {
      id: '4',
      title: 'Climate Change Data: Debunking Common Misconceptions',
      summary: 'Scientific review of climate data addressing frequently circulated misinformation and providing accurate context.',
      truthScore: 95,
      status: 'true',
      category: 'Environment',
      readTime: '15 min',
      publishedAt: '2 days ago',
      image: 'climate change data visualization',
      url: '#',
      trending: true
    },
    {
      id: '5',
      title: 'Cryptocurrency Environmental Claims: Fact vs. Fiction',
      summary: 'Investigation into cryptocurrency energy consumption claims and the accuracy of environmental impact statements.',
      truthScore: 34,
      status: 'false',
      category: 'Finance',
      readTime: '7 min',
      publishedAt: '3 days ago',
      image: 'cryptocurrency mining facility',
      url: '#'
    },
    {
      id: '6',
      title: 'Social Media Algorithm Bias: Research Breakdown',
      summary: 'Examination of studies on social media algorithmic bias and their implications for information distribution.',
      truthScore: 83,
      status: 'true',
      category: 'Tech',
      readTime: '11 min',
      publishedAt: '4 days ago',
      image: 'social media algorithm visualization',
      url: '#'
    }
  ])

  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const trendingArticles = articles.filter(article => article.trending)

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'true':
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case 'false':
        return <XCircle className="w-4 h-4 text-red-600" />
      case 'misleading':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'true':
        return 'bg-green-100 text-green-800'
      case 'false':
        return 'bg-red-100 text-red-800'
      case 'misleading':
        return 'bg-yellow-100 text-yellow-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'true':
        return 'VERIFIED'
      case 'false':
        return 'FALSE'
      case 'misleading':
        return 'MISLEADING'
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-medium mb-2">Article Hub</h1>
        <p className="text-muted-foreground">
          Explore fact-checked articles and in-depth analysis on trending topics
        </p>
      </div>

      {/* Trending Section */}
      {trendingArticles.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-medium mb-4 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Trending Fact-Checked Articles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trendingArticles.map((article) => (
              <Card key={article.id} className="group hover:shadow-lg transition-all duration-200 cursor-pointer">
                <div className="aspect-video overflow-hidden rounded-t-lg">
                  <ImageWithFallback
                    src={`https://via.placeholder.com/600x300?text=${encodeURIComponent(article.image)}`}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{article.category}</Badge>
                    <div className="flex items-center space-x-1">
                      {getStatusIcon(article.status)}
                      <Badge className={getStatusColor(article.status)}>
                        {getStatusText(article.status)}
                      </Badge>
                    </div>
                  </div>
                  <h3 className="font-medium mb-2 line-clamp-2">{article.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{article.summary}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-3 h-3" />
                      <span>{article.readTime}</span>
                    </div>
                    <span>Truth Score: {article.truthScore}%</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex-1 max-w-md">
          <Input
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-muted-foreground" />
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <Card key={article.id} className="group hover:shadow-lg transition-all duration-200 hover:scale-[1.02] cursor-pointer">
            <div className="aspect-video overflow-hidden rounded-t-lg">
              <ImageWithFallback
                src={`https://via.placeholder.com/400x200?text=${encodeURIComponent(article.image)}`}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
            </div>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between mb-2">
                <Badge variant="outline" className="text-xs">
                  {article.category}
                </Badge>
                <div className="flex items-center space-x-1">
                  {getStatusIcon(article.status)}
                  <span className="text-xs font-medium">{article.truthScore}%</span>
                </div>
              </div>
              <CardTitle className="text-base leading-tight line-clamp-2">
                {article.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                {article.summary}
              </p>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{article.readTime}</span>
                  </div>
                  <span>•</span>
                  <span>{article.publishedAt}</span>
                </div>
                
                <Button size="sm" variant="ghost" className="h-8 px-2">
                  <BookOpen className="w-3 h-3 mr-1" />
                  Read
                  <ExternalLink className="w-3 h-3 ml-1" />
                </Button>
              </div>

              <div className="mt-3 pt-3 border-t">
                <Badge className={`${getStatusColor(article.status)} text-xs`}>
                  {getStatusText(article.status)}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredArticles.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-medium mb-2">No articles found</h3>
          <p className="text-muted-foreground">
            Try adjusting your search criteria or category filter
          </p>
        </div>
      )}
    </div>
  )
}