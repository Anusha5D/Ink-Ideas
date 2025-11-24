import React from 'react'
import { Button } from './ui/button'
import { useNavigate } from 'react-router-dom'

const BlogCardList = ({ blog }) => {
  const navigate = useNavigate()

  const date = blog.createdAt ? new Date(blog.createdAt) : null
  const formattedDate = date ? date.toLocaleDateString("en-GB") : "Unknown Date"

  const thumbnail = blog.thumbnail 
    ? blog.thumbnail 
    : "https://via.placeholder.com/400x250?text=No+Image"

  return (
    <div className="bg-white dark:bg-gray-700 dark:border-gray-600 flex flex-col md:flex-row md:gap-10 p-5 rounded-2xl mt-6 shadow-md border hover:shadow-xl transition-all">

      {/* IMAGE */}
      <div className="md:w-[300px]">
        <img 
          src={thumbnail}
          alt={blog.title}
          className="rounded-lg w-full h-48 md:h-56 object-cover hover:scale-105 transition-all"
        />
      </div>

      {/* CONTENT */}
      <div className="flex flex-col justify-center mt-4 md:mt-0">
        
        <p className="text-sm text-gray-500 dark:text-gray-300 mb-1">
          By {blog.author?.firstName || "Anonymous"} • {blog.category || "Uncategorized"} • {formattedDate}
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
          {blog.title || "Untitled Blog"}
        </h2>

        <h3 className="text-gray-500 dark:text-gray-400 mt-1 text-sm mb-3">
          {blog.subtitle || "No subtitle added yet"}
        </h3>

        <Button
          onClick={() => navigate(`/blogs/${blog._id}`)}
          className="px-4 py-2 rounded-lg text-sm w-fit"
        >
          Read More
        </Button>
      </div>

    </div>
  )
}

export default BlogCardList
