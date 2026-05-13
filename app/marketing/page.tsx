'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'
import { EmailCategory, SocialPlatform, PostStatus, SocialPost } from '@/lib/types'

// ── Config ─────────────────────────────────────────────────────────────────

const categoryConfig: Record<EmailCategory, { label: string; color: string }> = {
  order:        { label: 'Order',        color: 'bg-blue-100 text-blue-700' },
  shipping:     { label: 'Shipping',     color: 'bg-cyan-100 text-cyan-700' },
  promotion:    { label: 'Promotion',    color: 'bg-rose-100 text-rose-700' },
  newsletter:   { label: 'Newsletter',   color: 'bg-purple-100 text-purple-700' },
  community:    { label: 'Community',    color: 'bg-green-100 text-green-700' },
  announcement: { label: 'Announcement', color: 'bg-amber-100 text-amber-700' },
}

const platformConfig: Record<SocialPlatform, { label: string; color: string; bg: string }> = {
  facebook:  { label: 'Facebook',  color: 'text-blue-700',  bg: 'bg-blue-50 border-blue-200' },
  instagram: { label: 'Instagram', color: 'text-pink-700',  bg: 'bg-pink-50 border-pink-200' },
  google:    { label: 'Google',    color: 'text-red-700',   bg: 'bg-red-50 border-red-200' },
}

const postStatusConfig: Record<PostStatus, { label: string; className: string }> = {
  draft:     { label: 'Draft',     className: 'bg-gray-100 text-gray-600' },
  scheduled: { label: 'Scheduled', className: 'bg-amber-100 text-amber-700' },
  published: { label: 'Published', className: 'bg-emerald-100 text-emerald-700' },
}

// ── Platform icon SVGs ─────────────────────────────────────────────────────

function PlatformIcon({ platform }: { platform: SocialPlatform }) {
  if (platform === 'facebook') return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
  if (platform === 'instagram') return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
    </svg>
  )
  return (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 110-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z"/>
    </svg>
  )
}

// ── Page ───────────────────────────────────────────────────────────────────

export default function MarketingPage() {
  const { emailTemplates, socialPosts, updateSocialPost } = useStore()
  const [tab, setTab] = useState<'email' | 'social'>('email')

  // Email state
  const [emailCategory, setEmailCategory] = useState<EmailCategory | 'all'>('all')
  const [selectedEmailId, setSelectedEmailId] = useState<string>(emailTemplates[0]?.id ?? '')
  const [copied, setCopied] = useState(false)

  // Social state
  const [platformFilter, setPlatformFilter] = useState<SocialPlatform | 'all'>('all')
  const [statusFilter, setStatusFilter] = useState<PostStatus | 'all'>('all')
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null)

  const selectedEmail = emailTemplates.find(e => e.id === selectedEmailId)

  const filteredEmails = emailTemplates.filter(e =>
    emailCategory === 'all' || e.category === emailCategory
  )

  const filteredPosts = socialPosts.filter(p => {
    const matchPlatform = platformFilter === 'all' || p.platform === platformFilter
    const matchStatus = statusFilter === 'all' || p.status === statusFilter
    return matchPlatform && matchStatus
  })

  const selectedPost = socialPosts.find(p => p.id === selectedPostId)

  function copyBody() {
    if (!selectedEmail) return
    navigator.clipboard.writeText(selectedEmail.body).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  function publishPost(id: string) {
    updateSocialPost(id, {
      status: 'published',
      publishedAt: new Date().toISOString().split('T')[0],
      scheduledFor: null,
      engagement: { likes: 0, comments: 0, shares: 0 },
    })
    setSelectedPostId(null)
  }

  const publishedCount = socialPosts.filter(p => p.status === 'published').length
  const scheduledCount = socialPosts.filter(p => p.status === 'scheduled').length
  const draftCount = socialPosts.filter(p => p.status === 'draft').length
  const totalEngagement = socialPosts.reduce((s, p) =>
    s + (p.engagement ? p.engagement.likes + p.engagement.comments + p.engagement.shares : 0), 0
  )

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Marketing</h1>
        <p className="text-sm text-gray-500 mt-1">Email templates and social media content for Advanced Chassis</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-gray-100 p-1 rounded-lg w-fit">
        {(['email', 'social'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-md text-sm font-medium transition-colors ${
              tab === t ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t === 'email' ? `Email Templates (${emailTemplates.length})` : `Social Media (${socialPosts.length})`}
          </button>
        ))}
      </div>

      {/* ── Email Templates ── */}
      {tab === 'email' && (
        <div>
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => setEmailCategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${emailCategory === 'all' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}
            >
              All ({emailTemplates.length})
            </button>
            {(Object.keys(categoryConfig) as EmailCategory[]).map(cat => {
              const count = emailTemplates.filter(e => e.category === cat).length
              if (!count) return null
              return (
                <button
                  key={cat}
                  onClick={() => setEmailCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${emailCategory === cat ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}
                >
                  {categoryConfig[cat].label} ({count})
                </button>
              )
            })}
          </div>

          <div className="flex gap-5">
            {/* Template list */}
            <div className="w-72 flex-shrink-0 bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="divide-y divide-gray-50">
                {filteredEmails.map(tmpl => (
                  <button
                    key={tmpl.id}
                    onClick={() => setSelectedEmailId(tmpl.id)}
                    className={`w-full text-left px-4 py-3.5 hover:bg-gray-50 transition-colors ${selectedEmailId === tmpl.id ? 'bg-blue-50 border-l-2 border-blue-500' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-gray-800 leading-snug">{tmpl.name}</p>
                      <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium flex-shrink-0 ${categoryConfig[tmpl.category].color}`}>
                        {categoryConfig[tmpl.category].label}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1 line-clamp-1">{tmpl.previewText}</p>
                    <p className="text-xs text-gray-300 mt-1">Used {tmpl.usageCount}× · edited {tmpl.lastEdited}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Template preview */}
            {selectedEmail && (
              <div className="flex-1 bg-white rounded-xl border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 flex items-start justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h2 className="text-base font-semibold text-gray-900">{selectedEmail.name}</h2>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${categoryConfig[selectedEmail.category].color}`}>
                        {categoryConfig[selectedEmail.category].label}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs text-gray-500"><span className="font-medium text-gray-600">Subject:</span> {selectedEmail.subject}</p>
                      <p className="text-xs text-gray-500"><span className="font-medium text-gray-600">Preview:</span> {selectedEmail.previewText}</p>
                    </div>
                  </div>
                  <div className="flex gap-2 flex-shrink-0">
                    <button
                      onClick={copyBody}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${copied ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}
                    >
                      {copied ? 'Copied!' : 'Copy body'}
                    </button>
                    <div className="text-xs text-gray-400 px-2 py-1.5">
                      Used {selectedEmail.usageCount}×
                    </div>
                  </div>
                </div>

                {/* Merge tag legend */}
                <div className="px-6 py-2.5 bg-amber-50 border-b border-amber-100 flex items-center gap-2">
                  <svg className="w-3.5 h-3.5 text-amber-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs text-amber-700">
                    <span className="font-medium">Merge tags</span> like <code className="bg-amber-100 px-1 rounded font-mono">{'{{first_name}}'}</code> are replaced with real customer data when sent.
                  </p>
                </div>

                <div className="p-6">
                  <pre className="text-sm text-gray-700 font-sans whitespace-pre-wrap leading-relaxed">{selectedEmail.body}</pre>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── Social Media ── */}
      {tab === 'social' && (
        <div>
          {/* Metrics */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Published', value: publishedCount, color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
              { label: 'Scheduled', value: scheduledCount, color: 'text-amber-700 bg-amber-50 border-amber-200' },
              { label: 'Drafts', value: draftCount, color: 'text-gray-600 bg-gray-50 border-gray-200' },
              { label: 'Total Engagement', value: totalEngagement, color: 'text-blue-700 bg-blue-50 border-blue-200' },
            ].map(m => (
              <div key={m.label} className={`rounded-xl border-2 p-4 ${m.color}`}>
                <p className="text-xs font-semibold uppercase tracking-wide opacity-70">{m.label}</p>
                <p className="text-3xl font-bold mt-1">{m.value}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-5">
            <div className="flex gap-1.5">
              {(['all', 'facebook', 'instagram', 'google'] as const).map(p => (
                <button
                  key={p}
                  onClick={() => setPlatformFilter(p)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${platformFilter === p ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}
                >
                  {p === 'all' ? 'All Platforms' : platformConfig[p].label}
                </button>
              ))}
            </div>
            <div className="flex gap-1.5">
              {(['all', 'published', 'scheduled', 'draft'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${statusFilter === s ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}
                >
                  {s === 'all' ? 'All Statuses' : postStatusConfig[s].label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-5">
            {/* Post grid */}
            <div className="flex-1 grid grid-cols-2 gap-4">
              {filteredPosts.map(post => {
                const pc = platformConfig[post.platform]
                const sc = postStatusConfig[post.status]
                return (
                  <button
                    key={post.id}
                    onClick={() => setSelectedPostId(selectedPostId === post.id ? null : post.id)}
                    className={`text-left bg-white rounded-xl border-2 p-4 transition-all hover:shadow-sm ${selectedPostId === post.id ? 'border-blue-400' : 'border-gray-200 hover:border-gray-300'}`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${pc.bg} ${pc.color}`}>
                        <PlatformIcon platform={post.platform} />
                        {pc.label}
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${sc.className}`}>
                        {sc.label}
                      </span>
                    </div>

                    <p className="text-sm text-gray-700 line-clamp-3 leading-relaxed mb-3">{post.content}</p>

                    {post.hashtags.length > 0 && (
                      <p className="text-xs text-blue-500 line-clamp-1 mb-3">
                        {post.hashtags.map(h => `#${h}`).join(' ')}
                      </p>
                    )}

                    <div className="flex items-center justify-between text-xs text-gray-400">
                      {post.status === 'published' && post.engagement ? (
                        <span className="flex items-center gap-3">
                          <span>👍 {post.engagement.likes}</span>
                          <span>💬 {post.engagement.comments}</span>
                          <span>↗ {post.engagement.shares}</span>
                        </span>
                      ) : post.status === 'scheduled' && post.scheduledFor ? (
                        <span>Scheduled {post.scheduledFor}</span>
                      ) : (
                        <span>Not scheduled</span>
                      )}
                      {post.publishedAt && <span>{post.publishedAt}</span>}
                    </div>
                  </button>
                )
              })}
              {filteredPosts.length === 0 && (
                <div className="col-span-2 py-12 text-center text-sm text-gray-400">No posts match the selected filters.</div>
              )}
            </div>

            {/* Post detail panel */}
            {selectedPost && (
              <div className="w-80 flex-shrink-0">
                <div className="bg-white rounded-xl border border-gray-200 sticky top-8">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-medium ${platformConfig[selectedPost.platform].bg} ${platformConfig[selectedPost.platform].color}`}>
                        <PlatformIcon platform={selectedPost.platform} />
                        {platformConfig[selectedPost.platform].label}
                      </div>
                    </div>
                    <button onClick={() => setSelectedPostId(null)} className="text-gray-400 hover:text-gray-600">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="p-5">
                    <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line mb-3">{selectedPost.content}</p>

                    {selectedPost.hashtags.length > 0 && (
                      <p className="text-xs text-blue-500 mb-4">
                        {selectedPost.hashtags.map(h => `#${h}`).join(' ')}
                      </p>
                    )}

                    <div className="space-y-2 text-xs border-t border-gray-100 pt-3">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Status</span>
                        <span className={`px-1.5 py-0.5 rounded-full font-medium ${postStatusConfig[selectedPost.status].className}`}>
                          {postStatusConfig[selectedPost.status].label}
                        </span>
                      </div>
                      {selectedPost.scheduledFor && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Scheduled for</span>
                          <span className="font-medium text-gray-700">{selectedPost.scheduledFor}</span>
                        </div>
                      )}
                      {selectedPost.publishedAt && (
                        <div className="flex justify-between">
                          <span className="text-gray-400">Published</span>
                          <span className="font-medium text-gray-700">{selectedPost.publishedAt}</span>
                        </div>
                      )}
                      {selectedPost.engagement && (
                        <>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Likes</span>
                            <span className="font-medium text-gray-700">{selectedPost.engagement.likes}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Comments</span>
                            <span className="font-medium text-gray-700">{selectedPost.engagement.comments}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Shares</span>
                            <span className="font-medium text-gray-700">{selectedPost.engagement.shares}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {(selectedPost.status === 'draft' || selectedPost.status === 'scheduled') && (
                    <div className="px-5 pb-5">
                      <button
                        onClick={() => publishPost(selectedPost.id)}
                        className="w-full px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Simulate Publish
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
