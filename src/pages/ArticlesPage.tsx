import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';

interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
  source: { name: string };
  author: string;
}

const ArticlesPage: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        setLoading(true);
        // Using mock data - in a real app, this would be an API call
        await new Promise(resolve => setTimeout(resolve, 500)); // Simulate network delay
        setArticles(mockArticles);
      } catch (err) {
        setError('Failed to load articles. Please try again later.');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, []);

  // Mock data for demonstration
  const mockArticles: Article[] = [
    {
      id: '3',
      title: 'Understanding Neural Networks',
      description: 'A comprehensive guide to understanding how neural networks work and their applications.',
      content: 'Detailed explanation of neural networks, their architecture, and real-world applications...',
      url: '#',
      urlToImage: 'https://picsum.photos/800/400?random=3&grayscale',
      publishedAt: new Date().toISOString(),
      source: { name: 'Tech Articles' },
      author: 'Alex Johnson'
    },
    {
      id: '4',
      title: 'The Ethics of AI',
      description: 'Exploring the ethical considerations and implications of artificial intelligence in modern society.',
      content: 'In-depth analysis of AI ethics, including bias, privacy, and societal impact...',
      url: '#',
      urlToImage: 'https://picsum.photos/800/400?random=4&grayscale',
      publishedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
      source: { name: 'Ethics in Tech' },
      author: 'Sarah Williams'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      <main className="pt-24 px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Featured Articles</h1>
          <p className="text-lg text-gray-600">In-depth articles about artificial intelligence and technology</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-600"></div>
            <p className="mt-4 text-gray-600">Loading articles...</p>
          </div>
        ) : error ? (
          <div className="text-center py-12">
            <p className="text-red-500">{error}</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article key={article.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="h-48 bg-gray-100 overflow-hidden">
                  <img
                    src={article.urlToImage || 'https://via.placeholder.com/800x400?text=Article+Image'}
                    alt={article.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      // Fallback to placeholder if image fails to load
                      (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x400?text=Article+Image';
                    }}
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <span>{article.source.name}</span>
                    <span className="mx-2">•</span>
                    <time dateTime={article.publishedAt}>
                      {new Date(article.publishedAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </time>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">
                    <Link 
                      to={`/article/${article.id}`} 
                      className="hover:text-amber-700 transition-colors"
                    >
                      {article.title}
                    </Link>
                  </h2>
                  <p className="text-gray-600 mb-4">{article.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-500">By {article.author}</span>
                    <Link 
                      to={`/article/${article.id}`}
                      className="text-amber-700 hover:text-amber-800 text-sm font-medium inline-flex items-center"
                    >
                      Read more
                      <svg className="ml-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ArticlesPage;
