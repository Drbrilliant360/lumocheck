import React, { useState } from 'react'
import { Zap, Check, X, AlertTriangle, Clock, Search, Shield } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Badge } from './ui/badge'
import { Progress } from './ui/progress'

interface FastCheckResult {
  status: 'checking' | 'true' | 'false' | 'misleading'
  confidence: number
  quickSources: number
  timeToCheck: string
}

export function FastAIChecker() {
  const [inputText, setInputText] = useState('')
  const [isChecking, setIsChecking] = useState(false)
  const [result, setResult] = useState<FastCheckResult | null>(null)

  const handleFastCheck = async () => {
    if (!inputText.trim()) return

    setIsChecking(true)
    setResult({ status: 'checking', confidence: 0, quickSources: 0, timeToCheck: '' })

    // Simulate fast AI checking
    setTimeout(() => {
      const mockResult: FastCheckResult = {
        status: Math.random() > 0.6 ? 'true' : Math.random() > 0.3 ? 'misleading' : 'false',
        confidence: Math.floor(Math.random() * 30) + 70,
        quickSources: Math.floor(Math.random() * 5) + 3,
        timeToCheck: `${(Math.random() * 2 + 0.5).toFixed(1)}s`
      }
      setResult(mockResult)
      setIsChecking(false)
    }, 1500)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'checking':
        return <Clock className="w-5 h-5 text-blue-600 animate-spin" />
      case 'true':
        return <Check className="w-5 h-5 text-green-600" />
      case 'false':
        return <X className="w-5 h-5 text-red-600" />
      case 'misleading':
        return <AlertTriangle className="w-5 h-5 text-yellow-600" />
      default:
        return <Search className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'true':
        return 'bg-green-50 border-green-200 text-green-800'
      case 'false':
        return 'bg-red-50 border-red-200 text-red-800'
      case 'misleading':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      case 'checking':
        return 'bg-blue-50 border-blue-200 text-blue-800'
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'true':
        return 'VERIFIED TRUE'
      case 'false':
        return 'LIKELY FALSE'
      case 'misleading':
        return 'MISLEADING'
      case 'checking':
        return 'CHECKING...'
      default:
        return 'READY TO CHECK'
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 bg-blue-100 rounded-full">
            <Zap className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <h2 className="text-2xl font-semibold mb-2">Fast AI Checker</h2>
        <p className="text-muted-foreground">
          Get instant fact-checking results in seconds
        </p>
      </div>

      {/* Main Checker Card */}
      <Card className="classic-shadow-lg border-2">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardTitle className="flex items-center text-lg">
            <Shield className="w-5 h-5 mr-2 text-blue-600" />
            Quick Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          {/* Input Section */}
          <div className="space-y-4">
            <div className="relative">
              <Input
                placeholder="Enter a claim, statement, or question to verify quickly..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="text-base h-12 pr-24 border-2 border-gray-200 focus:border-blue-400"
                onKeyPress={(e) => e.key === 'Enter' && handleFastCheck()}
              />
              <Button
                onClick={handleFastCheck}
                disabled={!inputText.trim() || isChecking}
                className="absolute right-2 top-2 h-8 px-4 bg-blue-600 hover:bg-blue-700"
              >
                {isChecking ? (
                  <Clock className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-1" />
                    Check
                  </>
                )}
              </Button>
            </div>

            {/* Quick Examples */}
            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-muted-foreground">Quick examples:</span>
              {[
                'Vitamin C prevents colds',
                'Earth is flat',
                'Vaccines cause autism'
              ].map((example) => (
                <Button
                  key={example}
                  variant="outline"
                  size="sm"
                  onClick={() => setInputText(example)}
                  className="text-xs h-7 border-gray-300 hover:border-blue-400"
                >
                  {example}
                </Button>
              ))}
            </div>
          </div>

          {/* Results Section */}
          {result && (
            <div className="mt-6 pt-6 border-t">
              <div className={`p-4 rounded-lg border-2 ${getStatusColor(result.status)}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(result.status)}
                    <span className="font-semibold">{getStatusText(result.status)}</span>
                  </div>
                  {result.status !== 'checking' && (
                    <Badge variant="outline" className="border-current">
                      {result.timeToCheck}
                    </Badge>
                  )}
                </div>

                {result.status === 'checking' ? (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Analyzing claim...</span>
                      <span>Processing</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Confidence Score */}
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span>Confidence Level</span>
                        <span className="font-medium">{result.confidence}%</span>
                      </div>
                      <Progress value={result.confidence} className="h-2" />
                    </div>

                    {/* Quick Stats */}
                    <div className="flex justify-between text-sm">
                      <span>Sources Checked: {result.quickSources}</span>
                      <span>Analysis Time: {result.timeToCheck}</span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        View Details
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1">
                        Deep Analysis
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="text-center p-4 classic-shadow">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Zap className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-semibold mb-2">Lightning Fast</h3>
          <p className="text-sm text-muted-foreground">
            Get results in under 3 seconds
          </p>
        </Card>
        
        <Card className="text-center p-4 classic-shadow">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Shield className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-semibold mb-2">AI Powered</h3>
          <p className="text-sm text-muted-foreground">
            Advanced algorithms check multiple sources
          </p>
        </Card>
        
        <Card className="text-center p-4 classic-shadow">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Search className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="font-semibold mb-2">Instant Verification</h3>
          <p className="text-sm text-muted-foreground">
            Quick preliminary fact-checking
          </p>
        </Card>
      </div>
    </div>
  )
}