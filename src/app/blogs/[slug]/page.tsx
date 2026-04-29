import { blogs } from '@/data/blogs'

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params

  const blog = blogs.find((b) => b.slug === slug)

  if (!blog) {
    return <div className="p-8">Blog not found</div>
  }

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-4xl font-bold">{blog.title}</h1>
      <p className="text-gray-500 mb-4">
        {blog.author} • {blog.date}
      </p>
      <p className="leading-7">{blog.content}</p>
    </div>
  )
}