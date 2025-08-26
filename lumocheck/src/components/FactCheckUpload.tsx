import React, { useState, useCallback } from 'react'
import { Upload, FileText, Image, Video, Mic, Link, Shield, Search, AlertCircle, CheckCircle } from 'lucide-react'
import { Button } from './ui/button'
import { Textarea } from './ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'

interface FactCheckUploadProps {
  onSubmit?: (data: { content: string; type: string; file?: File }) => void
}

export function FactCheckUpload({ onSubmit }: FactCheckUploadProps) {
  const [content, setContent] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState<File | null>(null)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleSubmit = () => {
    if (content.trim() || file) {
      onSubmit?.({
        content: content.trim(),
        type: file ? file.type : 'text',
        file: file || undefined
      })
    }
  }

  const removeFile = () => {
    setFile(null)
  }

  const getFileIcon = (fileType: string) => {
    if (fileType.startsWith('image/')) return <Image className="w-5 h-5" />
    if (fileType.startsWith('video/')) return <Video className="w-5 h-5" />
    if (fileType.startsWith('audio/')) return <Mic className="w-5 h-5" />
    return <FileText className="w-5 h-5" />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="p-4 bg-blue-100 rounded-full">
            <Shield className="w-10 h-10 text-blue-600" />
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-2 text-primary">Comprehensive Fact Verification</h1>
        <p className="text-muted-foreground text-lg">
          Submit claims, articles, or media files for AI-powered verification with source analysis
        </p>
      </div>

      {/* Main Input Card */}
      <Card className="border-2 classic-shadow-lg">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardTitle className="flex items-center">
            <Search className="w-5 h-5 mr-2" />
            Enter Content for Verification
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Text Input */}
          <div>
            <label className="block font-medium mb-3">
              Text Content or Claim
            </label>
            <Textarea
              placeholder="Paste the claim, article text, or statement you want to fact-check..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-32 border-2 border-border focus:border-primary bg-input-background resize-none"
            />
            <div className="flex items-center justify-between mt-2">
              <span className="text-sm text-muted-foreground">
                {content.length} characters
              </span>
              {content.length > 0 && (
                <Badge className="bg-blue-100 text-blue-800">
                  Ready for analysis
                </Badge>
              )}
            </div>
          </div>

          {/* File Upload Area */}
          <div>
            <label className="block font-medium mb-3">
              Or Upload File
            </label>
            <div
              className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
                dragActive
                  ? 'border-primary bg-primary/5 scale-105'
                  : file
                  ? 'border-green-300 bg-green-50'
                  : 'border-gray-300 hover:border-primary hover:bg-accent'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <input
                type="file"
                onChange={handleFileChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png,.gif,.mp4,.mov,.mp3,.wav,image/*,video/*,audio/*,application/*"
              />
              
              {!file ? (
                <>
                  <div className="flex justify-center mb-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Upload className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <div className="text-center">
                    <h3 className="font-semibold text-lg mb-2">Drop files here to analyze</h3>
                    <p className="text-muted-foreground mb-4">
                      Support for documents, images, videos, and audio files
                    </p>
                    <div className="flex justify-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <FileText className="w-4 h-4" />
                        <span>PDF, DOC</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Image className="w-4 h-4" />
                        <span>JPG, PNG</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Video className="w-4 h-4" />
                        <span>MP4, MOV</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Mic className="w-4 h-4" />
                        <span>MP3, WAV</span>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex items-center justify-center space-x-3">
                  <div className="flex items-center space-x-2 bg-white rounded-lg p-3 border classic-shadow">
                    {getFileIcon(file.type)}
                    <div className="text-left">
                      <div className="font-medium text-sm">{file.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </div>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      removeFile()
                    }}
                    className="border-red-200 text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg border border-green-200">
              <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <div className="font-medium text-green-800">Source Verification</div>
                <div className="text-sm text-green-700">Cross-references with trusted databases</div>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg border border-blue-200">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <div className="font-medium text-blue-800">AI Detection</div>
                <div className="text-sm text-blue-700">Identifies AI-generated content</div>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-purple-50 rounded-lg border border-purple-200">
              <Search className="w-5 h-5 text-purple-600 mt-0.5" />
              <div>
                <div className="font-medium text-purple-800">Deep Analysis</div>
                <div className="text-sm text-purple-700">Comprehensive fact-checking</div>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-4 bg-orange-50 rounded-lg border border-orange-200">
              <Link className="w-5 h-5 text-orange-600 mt-0.5" />
              <div>
                <div className="font-medium text-orange-800">Credible Sources</div>
                <div className="text-sm text-orange-700">Links to authoritative references</div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <Button 
              onClick={handleSubmit}
              disabled={!content.trim() && !file}
              size="lg"
              className="px-12 h-12 text-base bg-primary hover:bg-primary/90 classic-shadow"
            >
              <Shield className="w-5 h-5 mr-2" />
              Start Comprehensive Verification
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-2 classic-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center text-blue-600">
              <Shield className="w-5 h-5 mr-2" />
              Advanced Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Our AI analyzes claims against multiple verified databases and provides confidence scores with detailed explanations.
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 classic-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center text-green-600">
              <CheckCircle className="w-5 h-5 mr-2" />
              Source Credibility
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Each verification includes credibility ratings for sources and links to authoritative references for further reading.
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 classic-shadow">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center text-purple-600">
              <AlertCircle className="w-5 h-5 mr-2" />
              AI Detection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Automatically detects AI-generated content and provides warnings about potential synthetic media or text.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}