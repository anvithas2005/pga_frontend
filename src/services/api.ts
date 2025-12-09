const API_BASE_URL = 'http://localhost:5000/api';

export interface BlogPost {
  id: number;
  title: string;
  content: string;
  category: string;
  image: string | null;
  author: string;
  excerpt: string;
  created_at: string;
  updated_at: string;
  published: boolean;
}

export interface CreateBlogData {
  title: string;
  content: string;
  category: string;
  image?: string;
  author?: string;
}

export const blogAPI = {
  // Get all blogs
  getAll: async (category?: string): Promise<BlogPost[]> => {
    const url = category && category !== 'All' 
      ? `${API_BASE_URL}/blogs/?category=${encodeURIComponent(category)}`
      : `${API_BASE_URL}/blogs/`;
    
    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        mode: 'cors', // Explicitly set CORS mode
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      // Handle paginated response from Django REST Framework
      // If the response has a 'results' property, it's paginated
      if (Array.isArray(data)) {
        return data;
      } else if (data.results && Array.isArray(data.results)) {
        return data.results;
      } else {
        return [];
      }
    } catch (error) {
      console.error('Error fetching blogs:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        throw new Error('Network error: Could not connect to backend. Make sure the server is running on http://localhost:5000');
      }
      throw error;
    }
  },

  // Get a single blog by ID
  getById: async (id: number): Promise<BlogPost> => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}/`);
    if (!response.ok) {
      throw new Error('Failed to fetch blog');
    }
    return response.json();
  },

  // Create a new blog
  create: async (data: CreateBlogData): Promise<BlogPost> => {
    try {
      const response = await fetch(`${API_BASE_URL}/blogs/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        let errorMessage = 'Failed to create blog';
        try {
          const errorData = await response.json();
          // Handle Django REST Framework error format
          if (errorData.detail) {
            errorMessage = errorData.detail;
          } else if (errorData.message) {
            errorMessage = errorData.message;
          } else if (typeof errorData === 'object') {
            // Handle field-specific errors
            const fieldErrors = Object.entries(errorData)
              .map(([field, errors]) => `${field}: ${Array.isArray(errors) ? errors.join(', ') : errors}`)
              .join('; ');
            if (fieldErrors) {
              errorMessage = fieldErrors;
            }
          }
        } catch (e) {
          errorMessage = `Server error: ${response.status} ${response.statusText}`;
        }
        throw new Error(errorMessage);
      }
      
      return response.json();
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Network error: Could not connect to server. Make sure the backend is running on port 5000.');
    }
  },

  // Update a blog
  update: async (id: number, data: Partial<CreateBlogData>): Promise<BlogPost> => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update blog');
    }
    
    return response.json();
  },

  // Delete a blog
  delete: async (id: number): Promise<void> => {
    const response = await fetch(`${API_BASE_URL}/blogs/${id}/`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete blog');
    }
  },
};

