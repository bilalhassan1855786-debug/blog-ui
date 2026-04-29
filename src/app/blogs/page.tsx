import { blogs } from '@/data/blogs'
import BlogCard from '@/components/BlogCard'

export default function BlogsPage() {
  return (
    <div className="p-8 grid gap-4">
      <h1 className="text-3xl font-bold">All Blogs</h1>
      {blogs.map((blog) => (
        <BlogCard key={blog.slug} blog={blog} />
      ))}
    </div>
  )
}