import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { serveStatic } from 'hono/cloudflare-pages'

type Bindings = {
  DB: D1Database;
  ADMIN_USERNAME?: string;
  ADMIN_PASSWORD?: string;
}

const app = new Hono<{ Bindings: Bindings }>()

// Enable CORS
app.use('/api/*', cors())

// Serve static files
app.use('/static/*', serveStatic())

// HTML Pages - serve from public folder
app.get('/', serveStatic({ path: './index.html' }))
app.get('/admin', serveStatic({ path: './admin.html' }))
app.get('/terms', serveStatic({ path: './terms.html' }))
app.get('/privacy', serveStatic({ path: './privacy.html' }))
app.get('/refund', serveStatic({ path: './refund.html' }))

// ============== PUBLIC API ROUTES ==============

// Get all settings
app.get('/api/settings', async (c) => {
  try {
    const { results } = await c.env.DB.prepare('SELECT key, value FROM settings').all()
    const settings: Record<string, string> = {}
    results?.forEach((row: any) => {
      settings[row.key] = row.value
    })
    return c.json(settings)
  } catch (e) {
    return c.json({ error: 'Database not initialized' }, 500)
  }
})

// Get hero slides
app.get('/api/hero-slides', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      'SELECT * FROM hero_slides WHERE is_active = 1 ORDER BY sort_order'
    ).all()
    return c.json(results || [])
  } catch (e) {
    return c.json([])
  }
})

// Get gallery images
app.get('/api/gallery', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      'SELECT * FROM gallery_images WHERE is_active = 1 ORDER BY sort_order'
    ).all()
    return c.json(results || [])
  } catch (e) {
    return c.json([])
  }
})

// Get social links
app.get('/api/social-links', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      'SELECT * FROM social_links WHERE is_active = 1 ORDER BY sort_order'
    ).all()
    return c.json(results || [])
  } catch (e) {
    return c.json([])
  }
})

// Get shifts
app.get('/api/shifts', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      'SELECT * FROM shifts WHERE is_active = 1 ORDER BY sort_order'
    ).all()
    return c.json(results || [])
  } catch (e) {
    return c.json([])
  }
})

// Get facilities
app.get('/api/facilities', async (c) => {
  try {
    const { results } = await c.env.DB.prepare(
      'SELECT * FROM facilities WHERE is_active = 1 ORDER BY sort_order'
    ).all()
    return c.json(results || [])
  } catch (e) {
    return c.json([])
  }
})

// Submit enquiry
app.post('/api/enquiry', async (c) => {
  try {
    const { name, mobile, shift_preference } = await c.req.json()
    await c.env.DB.prepare(
      'INSERT INTO enquiries (name, mobile, shift_preference) VALUES (?, ?, ?)'
    ).bind(name, mobile, shift_preference).run()
    return c.json({ success: true, message: 'Enquiry submitted successfully' })
  } catch (e) {
    return c.json({ error: 'Failed to submit enquiry' }, 500)
  }
})

// ============== ADMIN AUTH ==============

// Admin login
app.post('/api/admin/login', async (c) => {
  const { username, password } = await c.req.json()
  
  // Get credentials from Cloudflare secrets (environment variables)
  const adminUsername = c.env.ADMIN_USERNAME || 'admin'
  const adminPassword = c.env.ADMIN_PASSWORD || 'drishti@2026'
  
  if (username === adminUsername && password === adminPassword) {
    // Simple token (in production, use proper JWT)
    const token = btoa(`${username}:${Date.now()}:${Math.random().toString(36)}`)
    return c.json({ success: true, token })
  }
  return c.json({ success: false, message: 'Invalid credentials' }, 401)
})

// Auth middleware for admin routes
const authMiddleware = async (c: any, next: any) => {
  const authHeader = c.req.header('Authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return c.json({ error: 'Unauthorized' }, 401)
  }
  await next()
}

// ============== ADMIN API ROUTES ==============

// Get all settings (admin)
app.get('/api/admin/settings', authMiddleware, async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM settings').all()
  return c.json(results || [])
})

// Update setting
app.put('/api/admin/settings/:key', authMiddleware, async (c) => {
  const key = c.req.param('key')
  const { value } = await c.req.json()
  await c.env.DB.prepare(
    'INSERT OR REPLACE INTO settings (key, value, updated_at) VALUES (?, ?, CURRENT_TIMESTAMP)'
  ).bind(key, value).run()
  return c.json({ success: true })
})

// Get all hero slides (admin)
app.get('/api/admin/hero-slides', authMiddleware, async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM hero_slides ORDER BY sort_order').all()
  return c.json(results || [])
})

// Add hero slide
app.post('/api/admin/hero-slides', authMiddleware, async (c) => {
  const { image_url, title, subtitle, sort_order } = await c.req.json()
  await c.env.DB.prepare(
    'INSERT INTO hero_slides (image_url, title, subtitle, sort_order) VALUES (?, ?, ?, ?)'
  ).bind(image_url, title, subtitle || '', sort_order || 0).run()
  return c.json({ success: true })
})

// Update hero slide
app.put('/api/admin/hero-slides/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  const { image_url, title, subtitle, sort_order, is_active } = await c.req.json()
  await c.env.DB.prepare(
    'UPDATE hero_slides SET image_url = ?, title = ?, subtitle = ?, sort_order = ?, is_active = ? WHERE id = ?'
  ).bind(image_url, title, subtitle, sort_order, is_active, id).run()
  return c.json({ success: true })
})

// Delete hero slide
app.delete('/api/admin/hero-slides/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM hero_slides WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})

// Get all gallery images (admin)
app.get('/api/admin/gallery', authMiddleware, async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM gallery_images ORDER BY sort_order').all()
  return c.json(results || [])
})

// Add gallery image
app.post('/api/admin/gallery', authMiddleware, async (c) => {
  const { image_url, title, sort_order } = await c.req.json()
  await c.env.DB.prepare(
    'INSERT INTO gallery_images (image_url, title, sort_order) VALUES (?, ?, ?)'
  ).bind(image_url, title || '', sort_order || 0).run()
  return c.json({ success: true })
})

// Update gallery image
app.put('/api/admin/gallery/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  const { image_url, title, sort_order, is_active } = await c.req.json()
  await c.env.DB.prepare(
    'UPDATE gallery_images SET image_url = ?, title = ?, sort_order = ?, is_active = ? WHERE id = ?'
  ).bind(image_url, title, sort_order, is_active, id).run()
  return c.json({ success: true })
})

// Delete gallery image
app.delete('/api/admin/gallery/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM gallery_images WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})

// Get all social links (admin)
app.get('/api/admin/social-links', authMiddleware, async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM social_links ORDER BY sort_order').all()
  return c.json(results || [])
})

// Add social link
app.post('/api/admin/social-links', authMiddleware, async (c) => {
  const { platform, url, icon_class, sort_order } = await c.req.json()
  await c.env.DB.prepare(
    'INSERT INTO social_links (platform, url, icon_class, sort_order) VALUES (?, ?, ?, ?)'
  ).bind(platform, url, icon_class, sort_order || 0).run()
  return c.json({ success: true })
})

// Update social link
app.put('/api/admin/social-links/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  const { platform, url, icon_class, sort_order, is_active } = await c.req.json()
  await c.env.DB.prepare(
    'UPDATE social_links SET platform = ?, url = ?, icon_class = ?, sort_order = ?, is_active = ? WHERE id = ?'
  ).bind(platform, url, icon_class, sort_order, is_active, id).run()
  return c.json({ success: true })
})

// Delete social link
app.delete('/api/admin/social-links/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM social_links WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})

// Get all shifts (admin)
app.get('/api/admin/shifts', authMiddleware, async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM shifts ORDER BY sort_order').all()
  return c.json(results || [])
})

// Add shift
app.post('/api/admin/shifts', authMiddleware, async (c) => {
  const { time_range, title, icon_class, sort_order } = await c.req.json()
  await c.env.DB.prepare(
    'INSERT INTO shifts (time_range, title, icon_class, sort_order) VALUES (?, ?, ?, ?)'
  ).bind(time_range, title, icon_class, sort_order || 0).run()
  return c.json({ success: true })
})

// Update shift
app.put('/api/admin/shifts/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  const { time_range, title, icon_class, sort_order, is_active } = await c.req.json()
  await c.env.DB.prepare(
    'UPDATE shifts SET time_range = ?, title = ?, icon_class = ?, sort_order = ?, is_active = ? WHERE id = ?'
  ).bind(time_range, title, icon_class, sort_order, is_active, id).run()
  return c.json({ success: true })
})

// Delete shift
app.delete('/api/admin/shifts/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM shifts WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})

// Get all facilities (admin)
app.get('/api/admin/facilities', authMiddleware, async (c) => {
  const { results } = await c.env.DB.prepare('SELECT * FROM facilities ORDER BY sort_order').all()
  return c.json(results || [])
})

// Add facility
app.post('/api/admin/facilities', authMiddleware, async (c) => {
  const { title, icon_class, sort_order } = await c.req.json()
  await c.env.DB.prepare(
    'INSERT INTO facilities (title, icon_class, sort_order) VALUES (?, ?, ?)'
  ).bind(title, icon_class, sort_order || 0).run()
  return c.json({ success: true })
})

// Update facility
app.put('/api/admin/facilities/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  const { title, icon_class, sort_order, is_active } = await c.req.json()
  await c.env.DB.prepare(
    'UPDATE facilities SET title = ?, icon_class = ?, sort_order = ?, is_active = ? WHERE id = ?'
  ).bind(title, icon_class, sort_order, is_active, id).run()
  return c.json({ success: true })
})

// Delete facility
app.delete('/api/admin/facilities/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM facilities WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})

// Get all enquiries (admin)
app.get('/api/admin/enquiries', authMiddleware, async (c) => {
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM enquiries ORDER BY created_at DESC'
  ).all()
  return c.json(results || [])
})

// Delete enquiry
app.delete('/api/admin/enquiries/:id', authMiddleware, async (c) => {
  const id = c.req.param('id')
  await c.env.DB.prepare('DELETE FROM enquiries WHERE id = ?').bind(id).run()
  return c.json({ success: true })
})

export default app
