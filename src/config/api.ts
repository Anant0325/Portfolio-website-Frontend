// API Configuration for different environments
export const API_CONFIG = {
  // Current Node.js backend (for Replit deployment)
  NODE_BACKEND: {
    baseUrl: import.meta.env.VITE_NODE_API_URL || '',
    endpoints: {
      githubRepos: '/api/github/repos'
    }
  },
  
  // Spring Boot backend (for external deployment)
  SPRING_BACKEND: {
    baseUrl: import.meta.env.VITE_SPRING_API_URL || 'http://localhost:8080',
    endpoints: {
      githubRepos: '/api/github/repos',
      health: '/api/health'
    }
  }
};

// Determine which backend to use based on environment
export const getCurrentBackend = () => {
  const useSpringBoot = import.meta.env.VITE_USE_SPRING_BACKEND === 'true';
  return useSpringBoot ? API_CONFIG.SPRING_BACKEND : API_CONFIG.NODE_BACKEND;
};

export const getApiUrl = (endpoint: string) => {
  const backend = getCurrentBackend();
  return `${backend.baseUrl}${endpoint}`;
};