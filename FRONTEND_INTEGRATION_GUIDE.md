# Frontend Integration Guide for WandaExchange Blog API

## 🚀 Quick Start

Your Strapi API is now ready for frontend integration. Here's everything you need to know:

## 📡 API Base URL

Your API is available at:
```
http://localhost:1337/api
```

## 🔑 Essential Requirements for Frontend Integration

### 1. **API Endpoints** (Ready to use)
- ✅ All endpoints are ready and documented
- ✅ CORS is configured for frontend domains
- ✅ No authentication required for read operations

### 2. **Environment Variables for Frontend**
You'll need to set these in your frontend environment:

```env
# API Configuration
VITE_API_URL=http://localhost:1337/api
# or
NEXT_PUBLIC_API_URL=http://localhost:1337/api
# or
REACT_APP_API_URL=http://localhost:1337/api
```

### 3. **Key API Endpoints for Frontend**

#### Articles
```javascript
// Get all articles with pagination and filtering
GET /api/articles?page=1&limit=10&locale=en&tags=crypto,blockchain&search=bitcoin

// Get article by slug
GET /api/articles/slug/{slug}?locale=en

// Get featured articles
GET /api/articles/featured?locale=en&limit=5

// Search articles
GET /api/articles?search=bitcoin&locale=en

// Filter by tags
GET /api/articles?tags=crypto,blockchain&locale=en
```

#### Tags
```javascript
// Get all tags
GET /api/tags?locale=en

// Get popular tags
GET /api/tags/popular?locale=en&limit=10

// Get articles by tag
GET /api/articles/tag/{tagSlug}?locale=en
```

## 🛠 Vue.js Integration Examples

### Vue 3 Composition API
```javascript
// composables/useBlog.js
import { ref, computed } from 'vue'

export function useBlog() {
  const articles = ref([])
  const tags = ref([])
  const loading = ref(false)
  const error = ref(null)
  
  const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:1337/api'
  
  const fetchArticles = async (params = {}) => {
    try {
      loading.value = true
      error.value = null
      
      const queryString = new URLSearchParams(params).toString()
      const response = await fetch(`${API_BASE}/articles?${queryString}`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      articles.value = data.data
      
      return {
        data: data.data,
        pagination: data.meta.pagination
      }
    } catch (err) {
      error.value = err.message
      console.error('Error fetching articles:', err)
    } finally {
      loading.value = false
    }
  }
  
  const fetchArticle = async (slug, locale = 'en') => {
    try {
      loading.value = true
      error.value = null
      
      const response = await fetch(`${API_BASE}/articles/slug/${slug}?locale=${locale}`)
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching article:', err)
    } finally {
      loading.value = false
    }
  }
  
  const fetchTags = async (locale = 'en') => {
    try {
      const response = await fetch(`${API_BASE}/tags?locale=${locale}`)
      const data = await response.json()
      tags.value = data
      return data
    } catch (err) {
      error.value = err.message
      console.error('Error fetching tags:', err)
    }
  }
  
  const searchArticles = async (query, locale = 'en') => {
    return await fetchArticles({ search: query, locale })
  }
  
  const filterByTags = async (tagSlugs, locale = 'en') => {
    const tags = Array.isArray(tagSlugs) ? tagSlugs.join(',') : tagSlugs
    return await fetchArticles({ tags, locale })
  }
  
  return {
    articles: computed(() => articles.value),
    tags: computed(() => tags.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    fetchArticles,
    fetchArticle,
    fetchTags,
    searchArticles,
    filterByTags
  }
}
```

## 🌐 Multilingual Support

The API supports Polish (`pl`) and English (`en`) locales:

```javascript
// Get Polish articles
const polishArticles = await fetch('/api/articles?locale=pl')

// Get English articles (default)
const englishArticles = await fetch('/api/articles?locale=en')
```

## 🖼 Image Handling

Images are served from the API:
```javascript
// Image URL structure
const imageUrl = `${API_BASE}${article.featuredImage.url}`
// Example: http://localhost:1337/api/uploads/image.jpg
```

## 🔍 Search and Filtering

```javascript
// Search articles
const searchResults = await fetch('/api/articles?search=cryptocurrency&locale=en')

// Filter by multiple tags
const filteredArticles = await fetch('/api/articles?tags=crypto,blockchain&locale=en')

// Sort by publication date
const sortedArticles = await fetch('/api/articles?sort=publicationDate:desc&locale=en')
```

## 📱 Pagination

```javascript
// Handle pagination
const response = await fetch('/api/articles?page=2&limit=10')
const { data, meta } = await response.json()

// meta.pagination contains:
// - page: current page
// - limit: items per page
// - pageCount: total pages
// - total: total items
// - hasNextPage: boolean
// - hasPrevPage: boolean
```

## 🚨 Error Handling

```javascript
try {
  const response = await fetch('/api/articles')
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`)
  }
  const data = await response.json()
  return data
} catch (error) {
  console.error('API Error:', error)
  // Handle error appropriately
}
```

## 🔧 CORS Configuration

The API is configured to allow requests from:
- Your frontend domain (once deployed)
- Local development (localhost)
- Any configured frontend URLs

## 📊 Rate Limiting

- **Public endpoints**: 100 requests per minute per IP
- **No authentication required** for reading content

## 🎯 SEO Features

Each article includes SEO metadata:
```javascript
const article = await fetchArticle('my-article-slug')
const seoData = {
  title: article.seo?.seoTitle || article.title,
  description: article.seo?.seoDescription || article.shortDescription,
  keywords: article.seo?.seoKeywords || []
}
```

## 🚀 Deployment Checklist

Before deploying your frontend:

1. ✅ **API is ready** (already configured)
2. ✅ **Set environment variables** in your frontend
3. ✅ **Update API base URL** in your frontend code
4. ✅ **Test API endpoints** from your frontend
5. ✅ **Configure CORS** if needed (already done in API)

## 📞 Support

If you encounter any issues during frontend integration:
1. Check the API documentation
2. Verify your API base URL
3. Check browser network tab for errors
4. Ensure CORS is properly configured

## 🔄 Next Steps

1. Set up your Vue.js project
2. Install axios or use fetch API
3. Create API service functions
4. Implement components using the examples above
5. Test all endpoints
6. Add error handling and loading states
7. Test multilingual functionality

Your API is production-ready and includes all the features requested in the project requirements!