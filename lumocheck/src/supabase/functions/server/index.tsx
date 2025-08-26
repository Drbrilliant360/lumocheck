import { Hono } from 'npm:hono'
import { cors } from 'npm:hono/cors'
import { logger } from 'npm:hono/logger'
import { createClient } from 'npm:@supabase/supabase-js@2'
import * as kv from './kv_store.tsx'

const app = new Hono()

// Middleware
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}))
app.use('*', logger(console.log))

// Initialize Supabase client
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') || '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || ''
)

// Storage bucket setup
const initializeStorage = async () => {
  const bucketNames = [
    'make-17183278-factcheck-files',
    'make-17183278-user-avatars',
    'make-17183278-article-media'
  ]

  for (const bucketName of bucketNames) {
    const { data: buckets } = await supabase.storage.listBuckets()
    const bucketExists = buckets?.some(bucket => bucket.name === bucketName)
    
    if (!bucketExists) {
      const { error } = await supabase.storage.createBucket(bucketName, {
        public: false,
        allowedMimeTypes: ['image/*', 'video/*', 'audio/*', 'application/pdf', 'text/*']
      })
      if (error) {
        console.log(`Error creating bucket ${bucketName}:`, error)
      } else {
        console.log(`Created bucket: ${bucketName}`)
      }
    }
  }
}

// Initialize storage on startup
initializeStorage()

// Helper function to get user from token
const getUserFromToken = async (authorization: string | null) => {
  if (!authorization?.startsWith('Bearer ')) {
    return null
  }
  
  const token = authorization.split(' ')[1]
  const { data: { user }, error } = await supabase.auth.getUser(token)
  
  if (error || !user) {
    return null
  }
  
  return user
}

// Routes

// Health check
app.get('/make-server-17183278/health', (c) => {
  return c.json({ status: 'healthy', timestamp: new Date().toISOString() })
})

// User Authentication Routes
app.post('/make-server-17183278/auth/signup', async (c) => {
  try {
    const { email, password, name } = await c.req.json()
    
    if (!email || !password || !name) {
      return c.json({ error: 'Email, password, and name are required' }, 400)
    }

    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: { name },
      // Automatically confirm the user's email since an email server hasn't been configured.
      email_confirm: true
    })

    if (error) {
      console.log('Signup error:', error)
      return c.json({ error: error.message }, 400)
    }

    // Create user profile
    if (data.user) {
      await kv.set(`user_profile:${data.user.id}`, {
        id: data.user.id,
        name,
        email,
        created_at: new Date().toISOString(),
        quiz_scores: [],
        fact_checks_count: 0,
        community_posts: 0
      })
    }

    return c.json({ 
      message: 'User created successfully',
      user: data.user 
    })
  } catch (error) {
    console.log('Signup error:', error)
    return c.json({ error: 'Internal server error during signup' }, 500)
  }
})

// Fact-checking Routes
app.post('/make-server-17183278/fact-check/submit', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'))
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { content, type, claim } = await c.req.json()
    
    if (!content && !claim) {
      return c.json({ error: 'Content or claim is required' }, 400)
    }

    // Generate fact-check ID
    const factCheckId = `factcheck_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    // Simulate AI analysis (in real implementation, this would call external APIs)
    const mockAnalysis = {
      claim: claim || content,
      truthScore: Math.floor(Math.random() * 40) + 60,
      status: Math.random() > 0.6 ? 'true' : Math.random() > 0.3 ? 'misleading' : 'false',
      confidence: Math.floor(Math.random() * 20) + 80,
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
        }
      ],
      aiGenerated: Math.random() > 0.7,
      analysisTime: new Date().toISOString(),
      userId: user.id
    }

    // Store fact-check result
    await kv.set(`factcheck:${factCheckId}`, mockAnalysis)
    await kv.set(`user_factcheck:${user.id}:${factCheckId}`, factCheckId)

    // Update user stats
    const userProfile = await kv.get(`user_profile:${user.id}`) || {}
    userProfile.fact_checks_count = (userProfile.fact_checks_count || 0) + 1
    await kv.set(`user_profile:${user.id}`, userProfile)

    return c.json({
      id: factCheckId,
      ...mockAnalysis
    })
  } catch (error) {
    console.log('Fact-check submission error:', error)
    return c.json({ error: 'Error processing fact-check request' }, 500)
  }
})

app.get('/make-server-17183278/fact-check/:id', async (c) => {
  try {
    const factCheckId = c.req.param('id')
    const result = await kv.get(`factcheck:${factCheckId}`)
    
    if (!result) {
      return c.json({ error: 'Fact-check not found' }, 404)
    }

    return c.json(result)
  } catch (error) {
    console.log('Error retrieving fact-check:', error)
    return c.json({ error: 'Error retrieving fact-check' }, 500)
  }
})

// Quiz Routes
app.post('/make-server-17183278/quiz/submit', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'))
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { score, totalQuestions, categoryScores, level } = await c.req.json()
    
    const quizResult = {
      userId: user.id,
      score,
      totalQuestions,
      categoryScores,
      level,
      timestamp: new Date().toISOString(),
      id: `quiz_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    }

    // Store quiz result
    await kv.set(`quiz_result:${quizResult.id}`, quizResult)
    await kv.set(`user_quiz:${user.id}:${quizResult.id}`, quizResult.id)

    // Update user profile with latest quiz score
    const userProfile = await kv.get(`user_profile:${user.id}`) || {}
    userProfile.quiz_scores = userProfile.quiz_scores || []
    userProfile.quiz_scores.push({
      score,
      level,
      timestamp: quizResult.timestamp
    })
    userProfile.latest_quiz_level = level
    await kv.set(`user_profile:${user.id}`, userProfile)

    return c.json(quizResult)
  } catch (error) {
    console.log('Quiz submission error:', error)
    return c.json({ error: 'Error saving quiz results' }, 500)
  }
})

app.get('/make-server-17183278/quiz/results/:userId', async (c) => {
  try {
    const userId = c.req.param('userId')
    const user = await getUserFromToken(c.req.header('Authorization'))
    
    if (!user || user.id !== userId) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const userProfile = await kv.get(`user_profile:${userId}`)
    return c.json({
      quiz_scores: userProfile?.quiz_scores || [],
      latest_level: userProfile?.latest_quiz_level || 'Not taken'
    })
  } catch (error) {
    console.log('Error retrieving quiz results:', error)
    return c.json({ error: 'Error retrieving quiz results' }, 500)
  }
})

// Community Routes
app.post('/make-server-17183278/community/post', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'))
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const { title, content, category } = await c.req.json()
    
    if (!title || !content) {
      return c.json({ error: 'Title and content are required' }, 400)
    }

    const postId = `post_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    const post = {
      id: postId,
      title,
      content,
      category: category || 'General',
      authorId: user.id,
      authorName: user.user_metadata?.name || 'Anonymous',
      timestamp: new Date().toISOString(),
      votes: 0,
      replies: 0
    }

    await kv.set(`community_post:${postId}`, post)
    await kv.set(`user_post:${user.id}:${postId}`, postId)

    // Update user stats
    const userProfile = await kv.get(`user_profile:${user.id}`) || {}
    userProfile.community_posts = (userProfile.community_posts || 0) + 1
    await kv.set(`user_profile:${user.id}`, userProfile)

    return c.json(post)
  } catch (error) {
    console.log('Community post error:', error)
    return c.json({ error: 'Error creating community post' }, 500)
  }
})

app.get('/make-server-17183278/community/posts', async (c) => {
  try {
    const posts = await kv.getByPrefix('community_post:')
    const sortedPosts = posts
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 20) // Limit to 20 recent posts

    return c.json(sortedPosts)
  } catch (error) {
    console.log('Error retrieving community posts:', error)
    return c.json({ error: 'Error retrieving community posts' }, 500)
  }
})

// File Upload Routes
app.post('/make-server-17183278/upload/fact-check', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'))
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const body = await c.req.formData()
    const file = body.get('file') as File
    
    if (!file) {
      return c.json({ error: 'No file provided' }, 400)
    }

    const fileName = `${user.id}/${Date.now()}_${file.name}`
    const { data, error } = await supabase.storage
      .from('make-17183278-factcheck-files')
      .upload(fileName, file)

    if (error) {
      console.log('File upload error:', error)
      return c.json({ error: 'File upload failed' }, 500)
    }

    // Generate signed URL for access
    const { data: signedUrl } = await supabase.storage
      .from('make-17183278-factcheck-files')
      .createSignedUrl(fileName, 3600) // 1 hour expiry

    return c.json({
      fileName: data.path,
      url: signedUrl?.signedUrl,
      message: 'File uploaded successfully'
    })
  } catch (error) {
    console.log('File upload error:', error)
    return c.json({ error: 'Error uploading file' }, 500)
  }
})

// User Profile Routes
app.get('/make-server-17183278/user/profile', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'))
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const profile = await kv.get(`user_profile:${user.id}`)
    return c.json(profile || {
      id: user.id,
      name: user.user_metadata?.name || 'User',
      email: user.email,
      created_at: new Date().toISOString(),
      quiz_scores: [],
      fact_checks_count: 0,
      community_posts: 0
    })
  } catch (error) {
    console.log('Error retrieving user profile:', error)
    return c.json({ error: 'Error retrieving user profile' }, 500)
  }
})

app.put('/make-server-17183278/user/profile', async (c) => {
  try {
    const user = await getUserFromToken(c.req.header('Authorization'))
    if (!user) {
      return c.json({ error: 'Unauthorized' }, 401)
    }

    const updates = await c.req.json()
    const currentProfile = await kv.get(`user_profile:${user.id}`) || {}
    
    const updatedProfile = {
      ...currentProfile,
      ...updates,
      id: user.id, // Ensure ID doesn't change
      updated_at: new Date().toISOString()
    }

    await kv.set(`user_profile:${user.id}`, updatedProfile)
    return c.json(updatedProfile)
  } catch (error) {
    console.log('Profile update error:', error)
    return c.json({ error: 'Error updating profile' }, 500)
  }
})

// Analytics Routes
app.get('/make-server-17183278/analytics/platform-stats', async (c) => {
  try {
    // Get platform-wide statistics
    const factChecks = await kv.getByPrefix('factcheck:')
    const communityPosts = await kv.getByPrefix('community_post:')
    const quizResults = await kv.getByPrefix('quiz_result:')
    const userProfiles = await kv.getByPrefix('user_profile:')

    const stats = {
      total_fact_checks: factChecks.length,
      total_community_posts: communityPosts.length,
      total_quiz_attempts: quizResults.length,
      active_users: userProfiles.length,
      daily_verifications: factChecks.filter(fc => {
        const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000)
        return new Date(fc.analysisTime) > dayAgo
      }).length,
      accuracy_rate: 94.7, // Mock accuracy rate
      timestamp: new Date().toISOString()
    }

    return c.json(stats)
  } catch (error) {
    console.log('Analytics error:', error)
    return c.json({ error: 'Error retrieving analytics' }, 500)
  }
})

Deno.serve(app.fetch)