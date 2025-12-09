import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Article {
  title: string;
  description: string;
  url: string;
  urlToImage?: string;
  publishedAt: string;
  source: {
    name: string;
  };
}

interface NewsArticlesProps {
  type: 'news' | 'articles';
  onClose: () => void;
}

const NewsArticles: React.FC<NewsArticlesProps> = ({ type, onClose }) => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        // Using a mock API for now since we don't have a News API key
        // In production, replace this with your actual News API call
        const mockData = type === 'news' ? mockNews : mockArticles;
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 800));
        
        setArticles(mockData);
      } catch (err) {
        setError('Failed to load content. Please try again later.');
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [type]);

  // Mock data for demonstration with IDs
  const mockNews = [
    {
      id: '1',
      title: 'Latest Breakthrough in AI Technology',
      description: 'Scientists have made a significant breakthrough in AI technology that could revolutionize the industry.',
      content: 'Full article content would go here with detailed information about the AI breakthrough...',
      url: '#',
      urlToImage: 'https://images.unsplash.com/photo-1677442135136-760c81374e53?w=800&auto=format&fit=crop&q=60',
      publishedAt: new Date().toISOString(),
      source: { name: 'Tech News Daily' },
      author: 'Jane Smith'
    },
    {
      id: '2',
      title: 'The Future of Machine Learning',
      description: 'How machine learning is transforming businesses and what to expect in the coming years.',
      content: 'Full article content about machine learning trends and future predictions...',
      url: '#',
      urlToImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60',
      publishedAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
      source: { name: 'AI Insights' },
      author: 'John Doe'
    }
  ];

  const mockArticles = [
    {
      id: '3',
      title: 'Understanding Neural Networks',
      description: 'A comprehensive guide to understanding how neural networks work and their applications.',
      content: 'Detailed explanation of neural networks, their architecture, and real-world applications...',
      url: '#',
      urlToImage: 'https://images.unsplash.com/photo-1535378917042-10a22c9593a5?w=800&auto=format&fit=crop&q=60',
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
      urlToImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=60',
      publishedAt: new Date(Date.now() - 2 * 86400000).toISOString(), // 2 days ago
      source: { name: 'Ethics in Tech' },
      author: 'Sarah Williams'
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white p-4 border-b flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            {type === 'news' ? 'Latest AI & Tech News' : 'AI & Tech Articles'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Close"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          {loading ? (
            <div className="text-center py-8">Loading {type}...</div>
          ) : error ? (
            <div className="text-red-500 text-center py-8">{error}</div>
          ) : articles.length === 0 ? (
            <div className="text-center py-8">No {type} found.</div>
          ) : (
            <div className="space-y-6">
              {articles.map((article, index) => (
                <div key={index} className="border-b border-gray-200 pb-6 last:border-0 last:pb-0">
                  <div className="flex flex-col md:flex-row gap-4">
                    {article.urlToImage && (
                      <div className="w-full md:w-48 flex-shrink-0">
                        <img
                          src={article.urlToImage}
                          alt={article.title}
                          className="w-full h-32 object-cover rounded-lg"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      </div>
                    )}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold mb-2">
                        <button
                          onClick={() => navigate(`/article/${article.id}`)}
                          className="text-left text-amber-700 hover:underline focus:outline-none"
                        >
                          {article.title}
                        </button>
                      </h3>
                      <p className="text-gray-600 mb-2">{article.description}</p>
                      <div className="flex items-center text-sm text-gray-500">
                        <span>{article.source.name}</span>
                        <span className="mx-2">•</span>
                        <span>
                          {new Date(article.publishedAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewsArticles;
