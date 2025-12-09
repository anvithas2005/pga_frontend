// src/components/BlogCard.tsx
import React from "react";

type BlogCardProps = {
  id: string;
  image: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  author: string;
};

const PLACEHOLDER = "https://via.placeholder.com/800x450?text=Article+Image";

const BlogCard: React.FC<BlogCardProps> = ({
  image,
  tag,
  date,
  title,
  excerpt,
  author,
}) => {
  const handleImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src !== PLACEHOLDER) {
      target.onerror = null;
      target.src = PLACEHOLDER;
    }
  };

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="w-full h-44 md:h-52 overflow-hidden">
        <img
          src={image}
          alt={title}
          onError={handleImgError}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Tag + Date */}
        <div className="flex items-center gap-3 mb-3 text-xs text-gray-500">
          <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-medium">
            {tag}
          </span>
          <span className="text-gray-300">|</span>
          <span>{date}</span>
        </div>

        {/* Title */}
        <h3 className="text-lg md:text-xl font-serif font-semibold text-gray-900 mb-2 leading-snug">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-600 text-sm mb-4">{excerpt}</p>

        {/* Author */}
        <p className="text-xs text-gray-500">By {author}</p>
      </div>
    </article>
  );
};

export default BlogCard;