import React, { useState } from 'react'
import { Layout } from './components/Layout'
import { FactCheckUpload } from './components/FactCheckUpload'
import { FastAIChecker } from './components/FastAIChecker'
import { DigitalLiteracyQuiz } from './components/DigitalLiteracyQuiz'
import { AIResultsCard } from './components/AIResultsCard'
import { CommunityHub } from './components/CommunityHub'
import { ArticleHub } from './components/ArticleHub'
import { UserProfile } from './components/UserProfile'
import { Button } from './components/ui/button'
import { Toaster } from './components/ui/sonner'
import { Plus, Zap, Users, Brain } from 'lucide-react'

interface AnalysisResult {
  claim: string
  truthScore: number
  status: 'true' | 'false' | 'misleading'
  sources: Array<{
    title: string
    url: string
    credibility: number
    domain: string
  }>
  aiGenerated: boolean
  analysisTime: string
  confidence: number
}

export default function App() {
  const [activeTab, setActiveTab] = useState('fact-check')
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [showResults, setShowResults] = useState(false)

  const handleFactCheckSubmit = (data: { content: string; type: string; file?: File }) => {
    // Simulate comprehensive AI analysis with mock data
    const mockResult: AnalysisResult = {
      claim: data.content || (data.file ? `Analysis of ${data.file.name}` : 'Uploaded content'),
      truthScore: Math.floor(Math.random() * 40) + 60, // Random score between 60-100
      status: Math.random() > 0.6 ? 'true' : Math.random() > 0.3 ? 'misleading' : 'false',
      sources: [
        {
          title: 'Reuters International Fact Check Database',
          url: 'https://reuters.com/fact-check',
          credibility: 94,
          domain: 'reuters.com'
        },
        {
          title: 'PubMed Scientific Literature Database',
          url: 'https://pubmed.ncbi.nlm.nih.gov',
          credibility: 97,
          domain: 'pubmed.ncbi.nlm.nih.gov'
        },
        {
          title: 'Associated Press Fact Check Division',
          url: 'https://apnews.com/hub/ap-fact-check',
          credibility: 92,
          domain: 'apnews.com'
        },
        {
          title: 'World Health Organization Database',
          url: 'https://who.int',
          credibility: 96,
          domain: 'who.int'
        },
        {
          title: 'Snopes Fact-Checking Service',
          url: 'https://snopes.com',
          credibility: 87,
          domain: 'snopes.com'
        }
      ],
      aiGenerated: Math.random() > 0.7, // 30% chance of being AI generated
      analysisTime: 'just now',
      confidence: Math.floor(Math.random() * 20) + 80 // Random confidence between 80-100
    }

    setAnalysisResult(mockResult)
    setShowResults(true)
  }

  const handleNewFactCheck = () => {
    setShowResults(false)
    setAnalysisResult(null)
  }

  const handleTabChange = (tab: string) => {
    setActiveTab(tab)
    // Reset results when switching tabs
    if (tab !== 'fact-check') {
      setShowResults(false)
      setAnalysisResult(null)
    }
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'fact-check':
        if (showResults && analysisResult) {
          return (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-primary">Verification Results</h2>
                <Button 
                  onClick={handleNewFactCheck}
                  variant="outline"
                  className="border-2"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  New Analysis
                </Button>
              </div>
              <AIResultsCard {...analysisResult} />
            </div>
          )
        }
        return <FactCheckUpload onSubmit={handleFactCheckSubmit} />
      
      case 'fast-check':
        return <FastAIChecker />
      
      case 'quiz':
        return <DigitalLiteracyQuiz />
      
      case 'articles':
        return <ArticleHub />
      
      case 'community':
        return <CommunityHub />
      
      case 'settings':
        return <UserProfile />
      
      default:
        return <FactCheckUpload onSubmit={handleFactCheckSubmit} />
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-right" />
      <Layout activeTab={activeTab} onTabChange={handleTabChange}>
        {renderContent()}
        
        {/* Floating Action Buttons */}
        <div className="fixed bottom-8 right-8 flex flex-col space-y-3">
          {/* Quiz FAB */}
          {activeTab !== 'quiz' && (
            <Button
              onClick={() => setActiveTab('quiz')}
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-full p-4 classic-shadow-lg hover:scale-110 transition-all duration-200"
              aria-label="Digital Literacy Quiz"
            >
              <Brain className="w-6 h-6" />
            </Button>
          )}
          
          {/* Fast Check FAB */}
          {activeTab !== 'fast-check' && (
            <Button
              onClick={() => setActiveTab('fast-check')}
              className="bg-green-600 hover:bg-green-700 text-white rounded-full p-4 classic-shadow-lg hover:scale-110 transition-all duration-200"
              aria-label="Fast AI Check"
            >
              <Zap className="w-6 h-6" />
            </Button>
          )}
          
          {/* New Fact Check FAB */}
          {(showResults || activeTab !== 'fact-check') && (
            <Button
              onClick={() => {
                setActiveTab('fact-check')
                handleNewFactCheck()
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full p-4 classic-shadow-lg hover:scale-110 transition-all duration-200"
              aria-label="New comprehensive fact check"
            >
              <Plus className="w-6 h-6" />
            </Button>
          )}
        </div>

        {/* Quick Access Menu */}
        {activeTab === 'fact-check' && !showResults && (
          <div className="fixed bottom-8 left-8">
            <div className="bg-card border-2 border-border rounded-lg p-4 classic-shadow-lg">
              <h4 className="font-semibold mb-2 text-primary">Quick Actions</h4>
              <div className="space-y-2">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('fast-check')}
                >
                  <Zap className="w-4 h-4 mr-2 text-green-600" />
                  Fast Check (3s)
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('quiz')}
                >
                  <Brain className="w-4 h-4 mr-2 text-purple-600" />
                  Take Digital Quiz
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="w-full justify-start"
                  onClick={() => setActiveTab('community')}
                >
                  <Users className="w-4 h-4 mr-2 text-orange-600" />
                  Ask Community
                </Button>
              </div>
            </div>
          </div>
        )}
      </Layout>
    </div>
  )
}