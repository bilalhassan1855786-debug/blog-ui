import Link from 'next/link'

export default function BlogCard({ blog }: { blog: any }) {
  return (
    <Link
      href={`/blogs/${blog.slug}`}
      className="border p-4 rounded hover:shadow"
    >
      <h2 className="text-xl font-bold">{blog.title}</h2>
      <p className="text-gray-600">{blog.description}</p>
      <p className="text-sm mt-2">{blog.date}</p>
    </Link>
  )
}