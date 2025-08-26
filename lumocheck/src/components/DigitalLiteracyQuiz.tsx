import React, { useState } from 'react'
import { CheckCircle, XCircle, AlertTriangle, Brain, Shield, Users, Target, TrendingUp, ArrowRight, ArrowLeft, RotateCcw } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { Progress } from './ui/progress'
import { Badge } from './ui/badge'

interface Question {
  id: number
  category: 'AI Literacy' | 'Misinformation Detection' | 'Online Safety' | 'Platform Awareness' | 'Information Integrity'
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
}

interface QuizResult {
  totalQuestions: number
  correctAnswers: number
  categoryScores: Record<string, { correct: number; total: number }>
  recommendations: string[]
  level: string
  strengths: string[]
  improvements: string[]
}

const questions: Question[] = [
  // AI Literacy (6 questions)
  {
    id: 1,
    category: 'AI Literacy',
    question: 'What is the primary concern with AI-generated content in news and media?',
    options: [
      'It\'s too expensive to produce',
      'It can spread misinformation at scale',
      'It takes too long to create',
      'It only works in English'
    ],
    correctAnswer: 1,
    explanation: 'AI can generate convincing but false content quickly and at scale, making it a significant tool for spreading misinformation.',
    difficulty: 'Medium'
  },
  {
    id: 2,
    category: 'AI Literacy',
    question: 'Which of these is a reliable way to detect AI-generated text?',
    options: [
      'Check for perfect grammar',
      'Look for repetitive patterns and inconsistent facts',
      'Count the number of words',
      'Check the font type'
    ],
    correctAnswer: 1,
    explanation: 'AI-generated text often shows repetitive patterns, factual inconsistencies, and may lack authentic personal experiences.',
    difficulty: 'Hard'
  },
  {
    id: 3,
    category: 'AI Literacy',
    question: 'What should you do before sharing AI-generated content?',
    options: [
      'Share it immediately',
      'Verify the information from multiple reliable sources',
      'Add emojis to make it more engaging',
      'Change the font'
    ],
    correctAnswer: 1,
    explanation: 'Always verify AI-generated content against multiple reliable sources before sharing to prevent spreading misinformation.',
    difficulty: 'Easy'
  },
  {
    id: 4,
    category: 'AI Literacy',
    question: 'How can deepfakes impact information integrity?',
    options: [
      'They make videos load faster',
      'They can create false evidence and manipulate public opinion',
      'They improve video quality',
      'They reduce file sizes'
    ],
    correctAnswer: 1,
    explanation: 'Deepfakes can create convincing but false video evidence, potentially manipulating public opinion and undermining trust in authentic media.',
    difficulty: 'Medium'
  },
  {
    id: 5,
    category: 'AI Literacy',
    question: 'What is "AI hallucination" in the context of information?',
    options: [
      'When AI becomes self-aware',
      'When AI generates false or nonsensical information confidently',
      'When AI processes images',
      'When AI translates languages'
    ],
    correctAnswer: 1,
    explanation: 'AI hallucination refers to when AI systems generate false, misleading, or nonsensical information while presenting it confidently as fact.',
    difficulty: 'Hard'
  },
  {
    id: 6,
    category: 'AI Literacy',
    question: 'Which approach helps young people become more AI-literate?',
    options: [
      'Avoiding all AI technology',
      'Learning to identify, understand, and critically evaluate AI-generated content',
      'Using AI without questions',
      'Only trusting human-created content'
    ],
    correctAnswer: 1,
    explanation: 'AI literacy involves understanding how AI works, recognizing AI-generated content, and critically evaluating its reliability and potential biases.',
    difficulty: 'Medium'
  },

  // Misinformation Detection (6 questions)
  {
    id: 7,
    category: 'Misinformation Detection',
    question: 'What\'s the difference between misinformation and disinformation?',
    options: [
      'There is no difference',
      'Misinformation is false information shared without intent to harm, disinformation is deliberately false',
      'Misinformation is about health, disinformation is about politics',
      'Misinformation is newer than disinformation'
    ],
    correctAnswer: 1,
    explanation: 'Misinformation is false information shared without malicious intent, while disinformation is deliberately created and shared to deceive.',
    difficulty: 'Medium'
  },
  {
    id: 8,
    category: 'Misinformation Detection',
    question: 'Which is the LEAST reliable way to verify information?',
    options: [
      'Checking multiple credible news sources',
      'Looking at the number of likes or shares',
      'Consulting fact-checking websites',
      'Verifying with official sources'
    ],
    correctAnswer: 1,
    explanation: 'The number of likes or shares doesn\'t indicate accuracy - false information can go viral just as easily as true information.',
    difficulty: 'Easy'
  },
  {
    id: 9,
    category: 'Misinformation Detection',
    question: 'What should you look for when evaluating a news source?',
    options: [
      'Colorful graphics and animations',
      'Author credentials, publication date, and source citations',
      'Number of advertisements',
      'Website loading speed'
    ],
    correctAnswer: 1,
    explanation: 'Credible sources provide author information, recent publication dates, proper citations, and transparent methodology.',
    difficulty: 'Easy'
  },
  {
    id: 10,
    category: 'Misinformation Detection',
    question: 'Why do echo chambers contribute to misinformation spread?',
    options: [
      'They make information louder',
      'They reinforce existing beliefs without exposing users to different perspectives',
      'They use better technology',
      'They have more users'
    ],
    correctAnswer: 1,
    explanation: 'Echo chambers reinforce existing beliefs and biases, making people less likely to question information that confirms their views.',
    difficulty: 'Medium'
  },
  {
    id: 11,
    category: 'Misinformation Detection',
    question: 'What is "confirmation bias" in information consumption?',
    options: [
      'Preferring confirmed facts',
      'The tendency to seek information that confirms existing beliefs',
      'Confirming sources before sharing',
      'Bias toward confirmation emails'
    ],
    correctAnswer: 1,
    explanation: 'Confirmation bias leads people to seek, interpret, and remember information that confirms their pre-existing beliefs while ignoring contradictory evidence.',
    difficulty: 'Hard'
  },
  {
    id: 12,
    category: 'Misinformation Detection',
    question: 'Which technique is commonly used to make false information seem credible?',
    options: [
      'Using simple language',
      'Mixing true facts with false claims',
      'Using short sentences',
      'Adding timestamps'
    ],
    correctAnswer: 1,
    explanation: 'Mixing truthful information with false claims makes the false parts seem more credible by association with known facts.',
    difficulty: 'Hard'
  },

  // Online Safety (6 questions)
  {
    id: 13,
    category: 'Online Safety',
    question: 'What is the most effective way to respond to online hate speech?',
    options: [
      'Engage in arguments with the perpetrator',
      'Report it to platform moderators and support the target',
      'Share it to expose the perpetrator',
      'Ignore it completely'
    ],
    correctAnswer: 1,
    explanation: 'Reporting hate speech and supporting targets is most effective. Engaging often escalates the situation, while ignoring allows it to continue.',
    difficulty: 'Medium'
  },
  {
    id: 14,
    category: 'Online Safety',
    question: 'Which groups are most commonly targeted by online hate speech?',
    options: [
      'Tech professionals',
      'Marginalized communities based on race, religion, gender, sexuality, or disability',
      'Social media influencers',
      'Online gamers'
    ],
    correctAnswer: 1,
    explanation: 'Online hate speech disproportionately targets marginalized communities, often amplifying offline discrimination and prejudice.',
    difficulty: 'Easy'
  },
  {
    id: 15,
    category: 'Online Safety',
    question: 'What is "doxing" and why is it dangerous?',
    options: [
      'Creating fake documents',
      'Publishing private information to enable harassment or threats',
      'Medical documentation',
      'Digital boxing matches'
    ],
    correctAnswer: 1,
    explanation: 'Doxing involves publishing private information (addresses, phone numbers) to enable others to harass, threaten, or harm the target in real life.',
    difficulty: 'Medium'
  },
  {
    id: 16,
    category: 'Online Safety',
    question: 'How can bystanders help combat online harassment?',
    options: [
      'Join in to defend themselves',
      'Report the harassment and publicly support the target',
      'Screenshot and share the harassment',
      'Create fake accounts to argue back'
    ],
    correctAnswer: 1,
    explanation: 'Bystanders can help by reporting harassment, publicly supporting targets, and not amplifying the harassment through shares or screenshots.',
    difficulty: 'Medium'
  },
  {
    id: 17,
    category: 'Online Safety',
    question: 'What makes online harassment particularly harmful to young people?',
    options: [
      'They use social media more',
      'It can impact mental health, education, and social development during critical years',
      'They have more followers',
      'They\'re online more hours per day'
    ],
    correctAnswer: 1,
    explanation: 'Online harassment during formative years can significantly impact mental health, academic performance, and healthy social development.',
    difficulty: 'Hard'
  },
  {
    id: 18,
    category: 'Online Safety',
    question: 'Which privacy setting helps protect against harassment?',
    options: [
      'Making all posts public',
      'Limiting who can contact you and see your information',
      'Using your real name everywhere',
      'Accepting all friend requests'
    ],
    correctAnswer: 1,
    explanation: 'Limiting contact and visibility settings helps control who can interact with you and access your personal information.',
    difficulty: 'Easy'
  },

  // Platform Awareness (6 questions)
  {
    id: 19,
    category: 'Platform Awareness',
    question: 'How do social media algorithms typically determine what content you see?',
    options: [
      'Randomly',
      'Based on engagement, personal data, and predicted interests',
      'Chronologically only',
      'By popularity globally'
    ],
    correctAnswer: 1,
    explanation: 'Algorithms use engagement metrics, personal data, browsing history, and predicted interests to curate personalized content feeds.',
    difficulty: 'Medium'
  },
  {
    id: 20,
    category: 'Platform Awareness',
    question: 'What is "platform dominance" in digital media?',
    options: [
      'Platforms with the best features',
      'When few large companies control most online information and communication',
      'Platforms that load fastest',
      'The most popular platforms'
    ],
    correctAnswer: 1,
    explanation: 'Platform dominance refers to a few large tech companies controlling most digital communication, potentially limiting competition and user choice.',
    difficulty: 'Hard'
  },
  {
    id: 21,
    category: 'Platform Awareness',
    question: 'Why might algorithmic content curation be problematic?',
    options: [
      'It\'s too slow',
      'It can create filter bubbles and limit exposure to diverse viewpoints',
      'It uses too much battery',
      'It\'s too expensive'
    ],
    correctAnswer: 1,
    explanation: 'Algorithms can create filter bubbles by showing similar content, limiting exposure to diverse perspectives and potentially reinforcing biases.',
    difficulty: 'Medium'
  },
  {
    id: 22,
    category: 'Platform Awareness',
    question: 'What data do social media platforms typically collect about users?',
    options: [
      'Only what users explicitly post',
      'Posts, interactions, location, browsing behavior, and device information',
      'Only profile pictures',
      'Just friend lists'
    ],
    correctAnswer: 1,
    explanation: 'Platforms collect extensive data including posts, interactions, location data, browsing behavior, device info, and often data from partner sites.',
    difficulty: 'Easy'
  },
  {
    id: 23,
    category: 'Platform Awareness',
    question: 'How can users gain more control over their social media experience?',
    options: [
      'Use only one platform',
      'Adjust privacy settings, diversify sources, and critically evaluate recommendations',
      'Post more frequently',
      'Follow only friends'
    ],
    correctAnswer: 1,
    explanation: 'Users can control their experience by adjusting privacy settings, diversifying information sources, and critically evaluating algorithmic recommendations.',
    difficulty: 'Medium'
  },
  {
    id: 24,
    category: 'Platform Awareness',
    question: 'What is the "attention economy" in social media?',
    options: [
      'Paying for social media access',
      'Platforms competing for user time and attention to generate ad revenue',
      'Educational content about attention',
      'Time limits on posts'
    ],
    correctAnswer: 1,
    explanation: 'The attention economy refers to platforms competing for user engagement time, which they monetize through advertising and data collection.',
    difficulty: 'Hard'
  },

  // Information Integrity (6 questions)
  {
    id: 25,
    category: 'Information Integrity',
    question: 'What does "information integrity" mean?',
    options: [
      'Information that\'s interesting',
      'Accurate, reliable, and trustworthy information',
      'Information from official sources only',
      'Information that\'s easy to understand'
    ],
    correctAnswer: 1,
    explanation: 'Information integrity refers to the accuracy, reliability, completeness, and trustworthiness of information throughout its lifecycle.',
    difficulty: 'Easy'
  },
  {
    id: 26,
    category: 'Information Integrity',
    question: 'Which practice best supports information integrity online?',
    options: [
      'Sharing information quickly',
      'Fact-checking before sharing and citing reliable sources',
      'Using emotional language',
      'Adding personal opinions'
    ],
    correctAnswer: 1,
    explanation: 'Fact-checking information and citing reliable sources before sharing helps maintain information integrity and prevents misinformation spread.',
    difficulty: 'Easy'
  },
  {
    id: 27,
    category: 'Information Integrity',
    question: 'Why is source transparency important for information integrity?',
    options: [
      'It makes articles longer',
      'It allows readers to verify information and assess credibility',
      'It increases website traffic',
      'It improves search rankings'
    ],
    correctAnswer: 1,
    explanation: 'Source transparency allows readers to trace information back to its origin, verify claims, and assess the credibility of the sources.',
    difficulty: 'Medium'
  },
  {
    id: 28,
    category: 'Information Integrity',
    question: 'What role do fact-checkers play in maintaining information integrity?',
    options: [
      'They create news stories',
      'They verify claims and provide accurate information to counter false narratives',
      'They moderate social media comments',
      'They design websites'
    ],
    correctAnswer: 1,
    explanation: 'Fact-checkers research and verify claims, providing accurate information and corrections to help maintain information integrity in public discourse.',
    difficulty: 'Medium'
  },
  {
    id: 29,
    category: 'Information Integrity',
    question: 'How can young people contribute to information integrity?',
    options: [
      'Only consuming news from one source',
      'Developing critical thinking skills and promoting media literacy',
      'Avoiding all online information',
      'Sharing everything they find interesting'
    ],
    correctAnswer: 1,
    explanation: 'Young people can contribute by developing critical thinking skills, practicing media literacy, and helping others learn to evaluate information.',
    difficulty: 'Medium'
  },
  {
    id: 30,
    category: 'Information Integrity',
    question: 'What is the long-term impact of poor information integrity on society?',
    options: [
      'Faster internet speeds',
      'Erosion of trust, polarization, and poor decision-making',
      'More creative content',
      'Improved technology'
    ],
    correctAnswer: 1,
    explanation: 'Poor information integrity leads to decreased trust in institutions, increased polarization, and poor individual and collective decision-making.',
    difficulty: 'Hard'
  }
]

export function DigitalLiteracyQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(questions.length).fill(-1))
  const [showExplanation, setShowExplanation] = useState(false)
  const [quizCompleted, setQuizCompleted] = useState(false)
  const [results, setResults] = useState<QuizResult | null>(null)

  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers]
    newAnswers[currentQuestion] = answerIndex
    setSelectedAnswers(newAnswers)
    setShowExplanation(true)
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setShowExplanation(false)
    } else {
      calculateResults()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setShowExplanation(selectedAnswers[currentQuestion - 1] !== -1)
    }
  }

  const calculateResults = () => {
    const correctAnswers = selectedAnswers.reduce((count, answer, index) => {
      return count + (answer === questions[index].correctAnswer ? 1 : 0)
    }, 0)

    const categoryScores: Record<string, { correct: number; total: number }> = {}
    
    questions.forEach((question, index) => {
      if (!categoryScores[question.category]) {
        categoryScores[question.category] = { correct: 0, total: 0 }
      }
      categoryScores[question.category].total++
      if (selectedAnswers[index] === question.correctAnswer) {
        categoryScores[question.category].correct++
      }
    })

    const percentage = (correctAnswers / questions.length) * 100
    let level = 'Beginner'
    let recommendations: string[] = []
    let strengths: string[] = []
    let improvements: string[] = []

    if (percentage >= 90) {
      level = 'Digital Literacy Expert'
      recommendations = [
        'Share your knowledge by mentoring others in digital literacy',
        'Stay updated with emerging technologies and threats',
        'Consider contributing to digital literacy education programs'
      ]
    } else if (percentage >= 75) {
      level = 'Advanced Digital Citizen'
      recommendations = [
        'Continue practicing critical evaluation of information',
        'Learn about emerging AI technologies and their implications',
        'Help others develop digital literacy skills'
      ]
    } else if (percentage >= 60) {
      level = 'Developing Digital Citizen'
      recommendations = [
        'Practice identifying misinformation and biased sources',
        'Learn more about privacy settings and online safety',
        'Develop better fact-checking habits'
      ]
    } else {
      level = 'Beginning Digital Citizen'
      recommendations = [
        'Start with basic fact-checking and source evaluation',
        'Learn about online privacy and safety fundamentals',
        'Practice critical thinking when consuming online content'
      ]
    }

    // Analyze strengths and improvements
    Object.entries(categoryScores).forEach(([category, scores]) => {
      const categoryPercentage = (scores.correct / scores.total) * 100
      if (categoryPercentage >= 75) {
        strengths.push(category)
      } else if (categoryPercentage < 50) {
        improvements.push(category)
      }
    })

    const quizResults: QuizResult = {
      totalQuestions: questions.length,
      correctAnswers,
      categoryScores,
      recommendations,
      level,
      strengths,
      improvements
    }

    setResults(quizResults)
    setQuizCompleted(true)
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswers(new Array(questions.length).fill(-1))
    setShowExplanation(false)
    setQuizCompleted(false)
    setResults(null)
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  if (quizCompleted && results) {
    return (
      <div className="space-y-6">
        {/* Results Header */}
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <div className="p-4 bg-blue-100 rounded-full">
              <Target className="w-10 h-10 text-blue-600" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2 text-primary">Quiz Complete!</h1>
          <p className="text-muted-foreground text-lg">
            Here's your personalized digital literacy assessment
          </p>
        </div>

        {/* Overall Score */}
        <Card className="border-2 classic-shadow-lg">
          <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
            <CardTitle className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">
                {results.correctAnswers}/{results.totalQuestions}
              </div>
              <div className="text-xl">{results.level}</div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="mb-4">
              <div className="flex justify-between mb-2">
                <span>Overall Score</span>
                <span className="font-semibold">
                  {Math.round((results.correctAnswers / results.totalQuestions) * 100)}%
                </span>
              </div>
              <Progress 
                value={(results.correctAnswers / results.totalQuestions) * 100} 
                className="h-3"
              />
            </div>
          </CardContent>
        </Card>

        {/* Category Breakdown */}
        <Card className="classic-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Brain className="w-5 h-5 mr-2" />
              Category Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(results.categoryScores).map(([category, scores]) => {
                const percentage = (scores.correct / scores.total) * 100
                return (
                  <div key={category}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{category}</span>
                      <span className="text-sm">
                        {scores.correct}/{scores.total} ({Math.round(percentage)}%)
                      </span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Strengths and Improvements */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {results.strengths.length > 0 && (
            <Card className="classic-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-green-700">
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Your Strengths
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {results.strengths.map((strength, index) => (
                    <Badge key={index} className="bg-green-100 text-green-800 mr-2 mb-2">
                      {strength}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {results.improvements.length > 0 && (
            <Card className="classic-shadow">
              <CardHeader>
                <CardTitle className="flex items-center text-orange-700">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Areas for Growth
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {results.improvements.map((improvement, index) => (
                    <Badge key={index} className="bg-orange-100 text-orange-800 mr-2 mb-2">
                      {improvement}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Recommendations */}
        <Card className="classic-shadow">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Personalized Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {results.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <span>{recommendation}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-center space-x-4">
          <Button onClick={resetQuiz} variant="outline" className="border-2">
            <RotateCcw className="w-4 h-4 mr-2" />
            Retake Quiz
          </Button>
          <Button className="bg-primary hover:bg-primary/90">
            <Users className="w-4 h-4 mr-2" />
            Share Results
          </Button>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const isAnswered = selectedAnswers[currentQuestion] !== -1
  const isCorrect = selectedAnswers[currentQuestion] === question.correctAnswer

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="p-4 bg-purple-100 rounded-full">
            <Brain className="w-10 h-10 text-purple-600" />
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-2 text-primary">Digital Literacy Assessment</h1>
        <p className="text-muted-foreground text-lg">
          Test your knowledge on digital information challenges
        </p>
      </div>

      {/* Progress */}
      <Card className="border-2 classic-shadow">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">Progress</span>
            <span className="text-sm text-muted-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-3" />
        </CardContent>
      </Card>

      {/* Question Card */}
      <Card className="border-2 classic-shadow-lg">
        <CardHeader className="bg-gradient-to-r from-purple-50 to-blue-50">
          <div className="flex items-center justify-between">
            <Badge className="bg-purple-100 text-purple-800">
              {question.category}
            </Badge>
            <Badge variant="outline" className={
              question.difficulty === 'Easy' ? 'border-green-300 text-green-700' :
              question.difficulty === 'Medium' ? 'border-yellow-300 text-yellow-700' :
              'border-red-300 text-red-700'
            }>
              {question.difficulty}
            </Badge>
          </div>
          <CardTitle className="text-xl mt-4">
            {question.question}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {question.options.map((option, index) => {
              let buttonClass = "w-full text-left p-4 border-2 rounded-lg transition-all duration-200 hover:bg-accent"
              
              if (isAnswered) {
                if (index === question.correctAnswer) {
                  buttonClass += " bg-green-50 border-green-300 text-green-800"
                } else if (index === selectedAnswers[currentQuestion]) {
                  buttonClass += " bg-red-50 border-red-300 text-red-800"
                } else {
                  buttonClass += " bg-gray-50 border-gray-200 text-gray-600"
                }
              } else {
                buttonClass += " hover:border-primary"
              }

              return (
                <Button
                  key={index}
                  variant="outline"
                  className={buttonClass}
                  onClick={() => !isAnswered && handleAnswerSelect(index)}
                  disabled={isAnswered}
                >
                  <div className="flex items-center justify-between w-full">
                    <span>{option}</span>
                    {isAnswered && index === question.correctAnswer && (
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    )}
                    {isAnswered && index === selectedAnswers[currentQuestion] && index !== question.correctAnswer && (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                </Button>
              )
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className={`mt-6 p-4 rounded-lg border-l-4 ${
              isCorrect 
                ? 'bg-green-50 border-green-400' 
                : 'bg-red-50 border-red-400'
            }`}>
              <div className="flex items-start space-x-2">
                {isCorrect ? (
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-600 mt-0.5" />
                )}
                <div>
                  <p className="font-medium mb-1">
                    {isCorrect ? 'Correct!' : 'Not quite right.'}
                  </p>
                  <p className="text-sm">{question.explanation}</p>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-6">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="border-2"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Previous
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!isAnswered}
              className="bg-primary hover:bg-primary/90"
            >
              {currentQuestion === questions.length - 1 ? 'Finish Quiz' : 'Next'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}