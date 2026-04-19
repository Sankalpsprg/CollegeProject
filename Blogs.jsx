import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:8080/api/cms/blogs')
      .then(res => setBlogs(res.data))
      .catch(err => console.error("Blogs load nahi huye:", err));
  }, []);

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8 text-center text-gray-800">Latest Updates</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {blogs.map(blog => (
            <div key={blog.id} className="border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
              <div className="text-5xl mb-4">{blog.image}</div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">{blog.title}</h3>
              <p className="text-gray-600 mb-4">{blog.excerpt}</p>
              <div className="flex justify-between items-center text-sm text-gray-400 italic">
                <span>✍️ {blog.author}</span>
                <span>📅 {blog.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;