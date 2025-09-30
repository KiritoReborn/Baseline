// Test sample with modern JavaScript features

// Modern async/await - widely available
async function fetchUserData(userId) {
  try {
    const response = await fetch(`/api/users/${userId}`);
    const userData = await response.json();
    return userData;
  } catch (error) {
    console.error('Failed to fetch user data:', error);
    return null;
  }
}

// Modern observers - newer features
const resizeObserver = new ResizeObserver((entries) => {
  entries.forEach(entry => {
    console.log('Element resized:', entry.target);
  });
});

const intersectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
});

// Modern DOM APIs
class CustomComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }
  
  connectedCallback() {
    this.render();
  }
  
  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          padding: 1rem;
        }
      </style>
      <slot></slot>
    `;
  }
}

// Modern array methods - widely available
const data = [1, 2, 3, 4, 5];
const processedData = data
  .filter(n => n % 2 === 0)
  .map(n => n * 2)
  .reduce((sum, n) => sum + n, 0);

// Modern destructuring and spread - widely available
const config = {
  theme: 'dark',
  language: 'en',
  features: ['analytics', 'notifications']
};

const { theme, ...rest } = config;
const newConfig = { ...config, theme: 'light' };

// Modern Promise APIs
const controller = new AbortController();
const timeoutId = setTimeout(() => controller.abort(), 5000);

fetch('/api/data', { 
  signal: controller.signal 
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => {
  if (error.name === 'AbortError') {
    console.log('Request was aborted');
  }
})
.finally(() => {
  clearTimeout(timeoutId);
});

// Modern Set and Map - widely available
const uniqueItems = new Set([1, 2, 2, 3, 3, 4]);
const cache = new Map();
cache.set('user:123', { name: 'John', role: 'admin' });

// Optional chaining and nullish coalescing - newer features
const user = {
  profile: {
    settings: {
      theme: 'dark'
    }
  }
};

const theme = user?.profile?.settings?.theme ?? 'default';

// Dynamic imports - newer feature
async function loadModule() {
  const { utility } = await import('./utility.js');
  return utility;
}

// Class fields - newer feature
class ModernClass {
  #privateField = 'secret';
  publicField = 'public';
  
  static staticField = 'static';
  
  getPrivate() {
    return this.#privateField;
  }
}