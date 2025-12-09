// src/components/Blog.tsx
import React, { useMemo, useState, useEffect } from "react";
import { Plus, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import BlogCard from "./BlogCard";
import { blogAPI, BlogPost } from "../services/api";

type Post = {
  id: string;
  image: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  author: string;
  category: string;
};

const CATEGORIES = [
  "All",
  "AI & Technology",
  "Accreditation",
  "Virtual Labs",
  "LMS",
  "Analytics",
];

// Helper function to format date
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

// Helper function to convert BlogPost to Post format
const convertToPost = (blog: BlogPost): Post => {
  return {
    id: blog.id.toString(),
    image: blog.image || "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1600&q=80",
    tag: blog.category,
    date: formatDate(blog.created_at),
    title: blog.title,
    excerpt: blog.excerpt || blog.content.substring(0, 150) + '...',
    author: blog.author,
    category: blog.category,
  };
};

const Blog: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [visibleCount, setVisibleCount] = useState<number>(3);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [title, setTitle] = useState<string>('');
  const [authorName, setAuthorName] = useState<string>('');
  const [content, setContent] = useState<string>('');
  const [category, setCategory] = useState<string>('AI & Technology');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [isPublishing, setIsPublishing] = useState<boolean>(false);
  const categories = ["AI & Technology", "Accreditation", "Virtual Labs", "LMS", "Analytics"];

  // Fetch blogs from API
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError(null);
      try {
        const categoryParam = selectedCategory === "All" ? undefined : selectedCategory;
        const blogs = await blogAPI.getAll(categoryParam);
        const convertedPosts = blogs.map(convertToPost);
        setPosts(convertedPosts);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load blogs');
        console.error('Error fetching blogs:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [selectedCategory]);

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesQuery;
    });
  }, [query, posts]);

  const visiblePosts = filteredPosts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((v) => v + 3);
  };

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(3); // reset visible count when category changes
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePublish = async () => {
    if (!title.trim() || !authorName.trim() || !content.trim()) {
      alert('Please fill in all required fields');
      return;
    }
    
    setIsPublishing(true);
    try {
      await blogAPI.create({
        title: title.trim(),
        content: content.trim(),
        category,
        image: imagePreview || undefined,
        author: authorName.trim(),
      });
      
      // Reset form
      setTitle('');
      setAuthorName('');
      setContent('');
      setImagePreview(null);
      setIsCreating(false);
      
      // Refresh the blog list
      const categoryParam = selectedCategory === "All" ? undefined : selectedCategory;
      const blogs = await blogAPI.getAll(categoryParam);
      const convertedPosts = blogs.map(convertToPost);
      setPosts(convertedPosts);
      
      // Show success message
      alert('Blog post published successfully!');
    } catch (err) {
      alert('Failed to publish blog. Please try again.');
      console.error('Error publishing blog:', err);
    } finally {
      setIsPublishing(false);
    }
  };

  return (
    <main className="pt-28 max-w-7xl mx-auto px-6 py-16 bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <header className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900">Blog & Insights</h1>
        <p className="mt-3 text-gray-500 max-w-3xl mx-auto">
          Stay updated with the latest trends, tips, and insights in educational technology
        </p>
      </header>

      {/* Controls: Search + Categories + Create Button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div className="flex-1 flex items-center gap-4">
          <button
            onClick={() => navigate('/create-blog')}
            className="flex items-center gap-2 px-4 py-2 bg-amber-700 text-white rounded-lg hover:bg-amber-800 transition-colors whitespace-nowrap"
          >
            <Plus size={18} />
            Create Blog
          </button>
          <div className="flex-1">
            <label htmlFor="blog-search" className="sr-only">
              Search articles
            </label>
            <input
              id="blog-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full px-4 py-3 rounded-lg border border-gray-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {CATEGORIES.map((cat) => {
            const active = cat === selectedCategory;
            return (
              <button
                key={cat}
                onClick={() => handleCategoryClick(cat)}
                className={`px-4 py-2 rounded-full text-sm border transition-colors duration-150 ${
                  active
                    ? "bg-amber-800 text-white border-amber-800"
                    : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                }`}
                aria-pressed={active}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Editor */}
      {isCreating && (
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8 border border-gray-200">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Create New Blog Post</h2>
            <button
              onClick={() => {
                setIsCreating(false);
                setTitle('');
                setAuthorName('');
                setContent('');
                setImagePreview(null);
              }}
              className="text-gray-500 hover:text-gray-700"
            >
              <X size={24} />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter blog title"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-300 focus:border-amber-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-300 focus:border-amber-300"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-300 focus:border-amber-300"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Featured Image
              </label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg">
                {imagePreview ? (
                  <div className="relative w-full">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="mx-auto max-h-48 w-auto object-cover rounded-lg"
                    />
                    <button
                      onClick={() => setImagePreview(null)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="space-y-1 text-center">
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400"
                      stroke="currentColor"
                      fill="none"
                      viewBox="0 0 48 48"
                      aria-hidden="true"
                    >
                      <path
                        d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                        strokeWidth={2}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <div className="flex text-sm text-gray-600">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer bg-white rounded-md font-medium text-amber-600 hover:text-amber-500 focus-within:outline-none"
                      >
                        <span>Upload an image</span>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          className="sr-only"
                          accept="image/*"
                          onChange={handleImageUpload}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500">PNG, JPG, GIF up to 5MB</p>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Content <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={8}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write your blog content here..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-300 focus:border-amber-300"
              />
            </div>

            <div className="flex justify-end space-x-3 pt-4 border-t">
              <button
                type="button"
                onClick={() => {
                  setIsCreating(false);
                  setTitle('');
                  setAuthorName('');
                  setContent('');
                  setImagePreview(null);
                }}
                className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePublish}
                disabled={isPublishing || !title.trim() || !authorName.trim() || !content.trim()}
                className={`px-6 py-2 rounded-lg text-white ${
                  isPublishing || !title.trim() || !authorName.trim() || !content.trim()
                    ? 'bg-amber-400 cursor-not-allowed'
                    : 'bg-amber-600 hover:bg-amber-700'
                }`}
              >
                {isPublishing ? 'Publishing...' : 'Publish'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {loading ? (
          <div className="col-span-full text-center text-gray-500 py-12">Loading blogs...</div>
        ) : error ? (
          <div className="col-span-full text-center text-red-500 py-12">
            {error}
            <br />
            <button
              onClick={() => window.location.reload()}
              className="mt-4 px-4 py-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700"
            >
              Retry
            </button>
          </div>
        ) : visiblePosts.length > 0 ? (
          visiblePosts.map((p) => (
            <BlogCard
              key={p.id}
              id={p.id}
              image={p.image}
              tag={p.tag}
              date={p.date}
              title={p.title}
              excerpt={p.excerpt}
              author={p.author}
            />
          ))
        ) : (
          <div className="col-span-full text-center text-gray-500 py-12">No articles match your search.</div>
        )}
      </section>

      {/* Load More */}
      <div className="flex justify-center mt-10">
        {visibleCount < filteredPosts.length ? (
          <button
            onClick={handleLoadMore}
            className="px-6 py-3 bg-amber-700 text-white rounded-md shadow hover:bg-amber-600 transition"
          >
            Load More Articles
          </button>
        ) : filteredPosts.length > 0 ? (
          <div className="text-gray-500">You have reached the end of the list.</div>
        ) : null}
      </div>
    </main>
  );
};

export default Blog;