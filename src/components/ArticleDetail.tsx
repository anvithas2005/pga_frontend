import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, User } from 'lucide-react';
import { getArticleById } from '../data/articles';

interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  urlToImage: string;
  publishedAt: string;
  source: { name: string };
  author: string;
  category: string;
  url?: string;
}

const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const article = id ? getArticleById(id) as Article | null : null;

  if (!article) {
    return (
      <div className="min-h-screen bg-gray-50 pt-24 flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Article Not Found</h2>
          <p className="text-gray-600 mb-6">The article you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to {window.history.state?.idx > 0 ? 'Previous Page' : 'Home'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-amber-700 hover:text-amber-800 mb-6 transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to {article.source?.name || 'News'}
        </button>
        
        <article className="bg-white rounded-xl shadow-lg overflow-hidden">
          {article.urlToImage && (
            <div className="h-64 md:h-96 overflow-hidden">
              <img
                src={article.urlToImage}
                alt={article.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Fallback to a placeholder image if the main image fails to load
                  (e.target as HTMLImageElement).src = '/images/placeholder-article.jpg';
                }}
              />
            </div>
          )}
          
          <div className="p-6 md:p-10">
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-6">
              <span className="inline-flex items-center">
                <User className="w-4 h-4 mr-1.5" />
                {article.author}
              </span>
              <span className="hidden sm:inline">•</span>
              <span className="inline-flex items-center">
                <Clock className="w-4 h-4 mr-1.5" />
                {new Date(article.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
              {article.category && (
                <>
                  <span className="hidden sm:inline">•</span>
                  <span className="inline-block px-3 py-1 text-xs font-medium bg-amber-100 text-amber-800 rounded-full">
                    {article.category}
                  </span>
                </>
              )}
            </div>
            
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
              {article.title}
            </h1>
            
            {article.source?.name && (
              <div className="mb-6">
                <span className="text-sm text-gray-500">Source: </span>
                <span className="text-sm font-medium text-gray-700">{article.source.name}</span>
              </div>
            )}
            
            <div className="prose max-w-none text-gray-700 text-lg leading-relaxed">
              <p className="text-xl text-gray-800 font-medium mb-6">
                {article.description}
              </p>
              <div className="space-y-4">
                {article.content.split('\n\n').map((paragraph, i) => (
                  <p key={i} className="mb-4">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            
            <div className="mt-10 pt-6 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h3 className="text-sm font-medium text-gray-500">Written by</h3>
                  <p className="text-gray-900 font-medium">{article.author}</p>
                </div>
                {article.url && (
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-amber-600 hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
                  >
                    Read original article
                    <svg className="ml-2 -mr-1 w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
        
        <div className="mt-12 text-center">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center px-6 py-3 border border-gray-300 shadow-sm text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to {article.source?.name || 'News'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ArticleDetail;
