"use client"

import { useState, useEffect } from "react"
import { database } from "@/lib/firebase/config"
import { ref, push, set, onValue, remove } from "firebase/database"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Plus, Edit, Trash2, Eye } from "lucide-react"

export default function BlogManagerPage() {
  const [posts, setPosts] = useState<any[]>([])

  useEffect(() => {
    if (!database) return
    const postsRef = ref(database, 'blog-posts')
    const unsubscribe = onValue(postsRef, (snapshot) => {
      const data = snapshot.val()
      if (data) {
        const postsArray = Object.entries(data).map(([id, post]: [string, any]) => ({
          id,
          ...post,
        }))
        setPosts(postsArray)
      } else {
        setPosts([])
      }
    })
    return () => unsubscribe()
  }, [])

  const [initialPosts] = useState([
    {
      id: '1',
      title: 'Mobile App Development Trends in Philippines 2024',
      slug: 'mobile-app-development-trends-philippines-2024',
      excerpt: 'Discover the latest mobile app development trends shaping the Philippine tech industry.',
      content: '<p>Full content here...</p>',
      image: '/placeholder.jpg',
      category: 'Mobile Development',
      keywords: 'mobile app development, Philippines, tech trends, iOS, Android',
      metaDescription: 'Discover the latest mobile app development trends in Philippines 2024',
      author: 'MOJADOO Team',
      date: '2024-01-15',
      published: true,
    },
  ])

  const [isEditing, setIsEditing] = useState(false)
  const [currentPost, setCurrentPost] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    image: '',
    category: '',
    keywords: '',
    metaDescription: '',
    author: 'MOJADOO Team',
  })

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }

  const handleTitleChange = (title: string) => {
    setCurrentPost({
      ...currentPost,
      title,
      slug: generateSlug(title),
    })
  }

  const handleSave = async () => {
    if (currentPost.title && currentPost.content && database) {
      const newPost = {
        ...currentPost,
        date: new Date().toISOString().split('T')[0],
        published: true,
      }
      const postsRef = ref(database, 'blog-posts')
      const newPostRef = push(postsRef)
      await set(newPostRef, newPost)
      setCurrentPost({
        title: '',
        slug: '',
        excerpt: '',
        content: '',
        image: '',
        category: '',
        keywords: '',
        metaDescription: '',
        author: 'MOJADOO Team',
      })
      setIsEditing(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (database) {
      const postRef = ref(database, `blog-posts/${id}`)
      await remove(postRef)
    }
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Blog Management</h1>
          <Button onClick={() => setIsEditing(!isEditing)}>
            <Plus className="mr-2 h-4 w-4" />
            {isEditing ? 'Cancel' : 'New Post'}
          </Button>
        </div>

        {isEditing && (
          <Card>
            <CardHeader>
              <CardTitle>Create New Blog Post</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label>Title *</Label>
                <Input
                  value={currentPost.title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Enter post title"
                />
              </div>

              <div>
                <Label>URL Slug (Auto-generated)</Label>
                <Input value={currentPost.slug} readOnly className="bg-muted" />
              </div>

              <div>
                <Label>Excerpt *</Label>
                <Textarea
                  value={currentPost.excerpt}
                  onChange={(e) => setCurrentPost({...currentPost, excerpt: e.target.value})}
                  placeholder="Brief description"
                  rows={2}
                />
              </div>

              <div>
                <Label>Content *</Label>
                <Textarea
                  value={currentPost.content}
                  onChange={(e) => setCurrentPost({...currentPost, content: e.target.value})}
                  placeholder="Full post content (HTML supported)"
                  rows={10}
                />
              </div>

              <div>
                <Label>Featured Image URL</Label>
                <Input
                  value={currentPost.image}
                  onChange={(e) => setCurrentPost({...currentPost, image: e.target.value})}
                  placeholder="/path/to/image.jpg"
                />
              </div>

              <div>
                <Label>Category</Label>
                <Input
                  value={currentPost.category}
                  onChange={(e) => setCurrentPost({...currentPost, category: e.target.value})}
                  placeholder="e.g., Mobile Development, Cybersecurity"
                />
              </div>

              <div>
                <Label>SEO Keywords (comma-separated)</Label>
                <Input
                  value={currentPost.keywords}
                  onChange={(e) => setCurrentPost({...currentPost, keywords: e.target.value})}
                  placeholder="mobile app, Philippines, development"
                />
              </div>

              <div>
                <Label>Meta Description</Label>
                <Textarea
                  value={currentPost.metaDescription}
                  onChange={(e) => setCurrentPost({...currentPost, metaDescription: e.target.value})}
                  placeholder="SEO meta description (150-160 characters)"
                  rows={2}
                />
              </div>

              <div>
                <Label>Author</Label>
                <Input
                  value={currentPost.author}
                  onChange={(e) => setCurrentPost({...currentPost, author: e.target.value})}
                />
              </div>

              <Button onClick={handleSave} className="w-full">
                Publish Post
              </Button>
            </CardContent>
          </Card>
        )}

        <div className="grid gap-4">
          {posts.map((post) => (
            <Card key={post.id}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-semibold">{post.title}</h3>
                      {post.published && <Badge>Published</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{post.excerpt}</p>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span>Slug: {post.slug}</span>
                      <span>Category: {post.category}</span>
                      <span>Date: {post.date}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" asChild>
                      <a href={`/blog/${post.slug}`} target="_blank">
                        <Eye className="h-4 w-4" />
                      </a>
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="destructive" size="sm" onClick={() => handleDelete(post.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  )
}
