export const articles = {
  news: [
    {
      id: '1',
      title: 'Latest Breakthrough in AI Technology',
      description: 'Scientists have made a significant breakthrough in AI technology that could revolutionize the industry.',
      content: 'Full article content would go here with detailed information about the AI breakthrough...',
      urlToImage: '/images/ai-breakthrough.jpg',
      publishedAt: new Date().toISOString(),
      source: { name: 'Tech News Daily' },
      author: 'Jane Smith',
      category: 'AI & Technology'
    },
    {
      id: '2',
      title: 'The Future of Machine Learning',
      description: 'How machine learning is transforming businesses and what to expect in the coming years.',
      content: 'Detailed analysis of machine learning trends and future predictions...',
      urlToImage: '/images/ml-future.jpg',
      publishedAt: new Date(Date.now() - 86400000).toISOString(),
      source: { name: 'AI Insights' },
      author: 'John Doe',
      category: 'AI & Technology'
    }
  ],
  articles: [
    {
      id: '3',
      title: 'Understanding Neural Networks',
      description: 'A comprehensive guide to understanding how neural networks work and their applications.',
      content: 'Detailed explanation of neural networks, their architecture, and real-world applications...',
      urlToImage: '/images/neural-networks.jpg',
      publishedAt: new Date().toISOString(),
      source: { name: 'Tech Articles' },
      author: 'Alex Johnson',
      category: 'Education'
    },
    {
      id: '4',
      title: 'The Ethics of AI',
      description: 'Exploring the ethical considerations and implications of artificial intelligence in modern society.',
      content: 'In-depth analysis of AI ethics, including bias, privacy, and societal impact...',
      urlToImage: '/images/ai-ethics.jpg',
      publishedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
      source: { name: 'Ethics in Tech' },
      author: 'Sarah Williams',
      category: 'Ethics'
    }
  ]
};

export const getArticleById = (id: string) => {
  const allArticles = [...articles.news, ...articles.articles];
  return allArticles.find(article => article.id === id);
};
