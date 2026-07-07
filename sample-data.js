// Sample data for the tutorial platform
// Run this in Firebase Console > Firestore Database > Add document

const sampleTutorials = [
  {
    title: "Getting Started with React",
    description: "Learn the fundamentals of React development including components, props, state, and hooks.",
    content: `# Getting Started with React

React is a popular JavaScript library for building user interfaces. This tutorial will guide you through the basics.

## What is React?

React is a declarative, efficient, and flexible JavaScript library for building user interfaces. It lets you compose complex UIs from small and isolated pieces of code called "components."

## Installation

\`\`\`bash
npm create vite@latest my-react-app --template react
cd my-react-app
npm install
npm run dev
\`\`\`

## Your First Component

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

function App() {
  return (
    <div>
      <Welcome name="World" />
    </div>
  );
}
\`\`\`

## Next Steps

- Learn about [JSX](https://reactjs.org/docs/introducing-jsx.html)
- Understand [components and props](https://reactjs.org/docs/components-and-props.html)
- Explore [state and lifecycle](https://reactjs.org/docs/state-and-lifecycle.html)
`,
    category: "React",
    readTime: 15,
    isPremium: false,
    authorName: "Tutorial Platform Team",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "", // Add a thumbnail URL if available
    videoUrl: "", // Add a YouTube embed URL if available
    sections: []
  },
  {
    title: "JavaScript ES6+ Features",
    description: "Master modern JavaScript features including arrow functions, destructuring, promises, and async/await.",
    content: `# JavaScript ES6+ Features

ES6 (ECMAScript 2015) and later versions introduced many powerful features to JavaScript. Let's explore the most important ones.

## Arrow Functions

Arrow functions provide a concise syntax for writing function expressions.

\`\`\`javascript
// Traditional function
function add(a, b) {
  return a + b;
}

// Arrow function
const add = (a, b) => a + b;

// Arrow function with body
const multiply = (a, b) => {
  const result = a * b;
  return result;
};
\`\`\`

## Destructuring

Destructuring allows you to unpack values from arrays or properties from objects into distinct variables.

\`\`\`javascript
// Array destructuring
const [first, second] = [1, 2, 3];
console.log(first); // 1
console.log(second); // 2

// Object destructuring
const { name, age } = { name: 'John', age: 30 };
console.log(name); // 'John'
console.log(age); // 30
\`\`\`

## Promises and Async/Await

Promises represent the eventual completion (or failure) of an asynchronous operation.

\`\`\`javascript
// Promise
const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Data fetched!');
    }, 1000);
  });
};

// Async/Await
const getData = async () => {
  try {
    const result = await fetchData();
    console.log(result);
  } catch (error) {
    console.error(error);
  }
};
\`\`\`

## Template Literals

Template literals provide an easy way to interpolate variables and expressions into strings.

\`\`\`javascript
const name = 'World';
const greeting = \`Hello, \${name}!\`;

const multiline = \`
  This is a
  multiline string
\`;
\`\`\`

## Modules

ES6 modules allow you to export and import code between files.

\`\`\`javascript
// math.js
export const add = (a, b) => a + b;
export const subtract = (a, b) => a - b;

// main.js
import { add, subtract } from './math.js';
console.log(add(5, 3)); // 8
\`\`\`
`,
    category: "JavaScript",
    readTime: 20,
    isPremium: false,
    authorName: "Tutorial Platform Team",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "CSS Grid Layout Complete Guide",
    description: "Learn CSS Grid layout system for creating complex, responsive web layouts with ease.",
    content: `# CSS Grid Layout Complete Guide

CSS Grid Layout is a two-dimensional layout method for the web. It lets you lay content out in rows and columns.

## Grid Container

To create a grid container, set the display property to grid or inline-grid.

\`\`\`css
.container {
  display: grid;
}
\`\`\`

## Grid Tracks

Define rows and columns using grid-template-rows and grid-template-columns.

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 100px 200px 100px;
  grid-template-rows: 50px 100px;
}
\`\`\`

## Grid Gap

Add space between grid items using grid-gap, grid-row-gap, or grid-column-gap.

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-gap: 20px;
}
\`\`\`

## Positioning Grid Items

Use grid-column and grid-row to position items on the grid.

\`\`\`css
.item {
  grid-column: 1 / 3; /* Start at column 1, end at column 3 */
  grid-row: 2 / 4; /* Start at row 2, end at row 4 */
}
\`\`\`

## Grid Areas

Name sections of your grid and place items using grid-template-areas.

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr 3fr 1fr;
  grid-template-rows: auto;
  grid-template-areas: "header header header"
                       "sidebar main aside"
                       "footer footer footer";
}

.header { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main { grid-area: main; }
.aside { grid-area: aside; }
.footer { grid-area: footer; }
\`\`\`

## Responsive Grids

Use media queries and grid properties to create responsive layouts.

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr;
}

@media (min-width: 768px) {
  .container {
    grid-template-columns: 200px 1fr;
  }
}

@media (min-width: 1024px) {
  .container {
    grid-template-columns: 200px 1fr 200px;
  }
}
\`\`\`

## Grid Auto-Flow

Control how items are placed automatically with grid-auto-flow.

\`\`\`css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-auto-flow: row; /* Items flow row by row (default) */
  /* grid-auto-flow: column; Items flow column by column */
}
\`\`\`
`,
    category: "CSS",
    readTime: 25,
    isPremium: false,
    authorName: "Tutorial Platform Team",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "Node.js Basics & Express Server",
    description: "Build fast and scalable server-side applications with Node.js and Express framework.",
    content: `# Node.js Basics & Express Server

Node.js allows you to run JavaScript on the server. Combined with Express, you can build powerful web applications.

## What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser.

## Installing Node.js

\`\`\`bash
# Using nvm (recommended)
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18
\`\`\`

## Creating Your First Server

\`\`\`javascript
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World!');
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
\`\`\`

## Using Express.js

\`\`\`bash
npm init -y
npm install express
\`\`\`

\`\`\`javascript
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from Express!');
});

app.listen(3000, () => {
  console.log('Express server running on port 3000');
});
\`\`\`
`,
    category: "Node.js",
    readTime: 18,
    isPremium: false,
    authorName: "Tutorial Platform Team",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "TypeScript: Type Safety for JavaScript",
    description: "Learn TypeScript to write safer, more maintainable JavaScript code with static typing.",
    content: `# TypeScript: Type Safety for JavaScript

TypeScript is a programming language built on top of JavaScript that adds static type checking.

## Why TypeScript?

TypeScript helps catch errors at compile time before they become runtime issues.

## Basic Types

\`\`\`typescript
// String
let name: string = "Alice";

// Number
let age: number = 25;

// Boolean
let isActive: boolean = true;

// Array
let numbers: number[] = [1, 2, 3];
let strings: Array<string> = ["a", "b", "c"];

// Any (avoid if possible)
let anything: any = "could be anything";

// Union types
let id: string | number;
id = 123; // OK
id = "ABC"; // OK
\`\`\`

## Interfaces

\`\`\`typescript
interface User {
  id: number;
  name: string;
  email: string;
  isAdmin?: boolean; // Optional property
}

const user: User = {
  id: 1,
  name: "John",
  email: "john@example.com"
};
\`\`\`

## Functions with Types

\`\`\`typescript
function add(a: number, b: number): number {
  return a + b;
}

const result = add(5, 3); // result is number type
\`\`\`
`,
    category: "TypeScript",
    readTime: 20,
    isPremium: false,
    authorName: "Tutorial Platform Team",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "Tailwind CSS Utility-First Framework",
    description: "Master Tailwind CSS for rapid UI development with utility-first CSS approach.",
    content: `# Tailwind CSS Utility-First Framework

Tailwind CSS is a utility-first CSS framework that lets you build modern designs without leaving your HTML.

## Installation

\`\`\`bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
\`\`\`

## Configuration

Edit \`tailwind.config.js\`:

\`\`\`javascript
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
\`\`\`

## Using Utility Classes

\`\`\`html
<!-- Padding and background -->
<div class="p-4 bg-blue-500 text-white">
  Styled with Tailwind
</div>

<!-- Flexbox -->
<div class="flex justify-between items-center">
  <span>Left</span>
  <span>Right</span>
</div>

<!-- Responsive -->
<div class="w-full md:w-1/2 lg:w-1/3">
  Responsive width
</div>

<!-- Dark mode -->
<div class="bg-white dark:bg-gray-800 text-black dark:text-white">
  Dark mode aware
</div>
\`\`\`

## Creating Components

\`\`\`html
<button class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
  Click me
</button>
\`\`\`
`,
    category: "CSS",
    readTime: 15,
    isPremium: false,
    authorName: "Tutorial Platform Team",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "REST APIs: Design & Implementation",
    description: "Design and build RESTful APIs following best practices for web services.",
    content: `# REST APIs: Design & Implementation

REST (Representational State Transfer) is an architectural style for building web services.

## REST Principles

1. **Client-Server Architecture** - Separation of concerns
2. **Statelessness** - Each request contains all necessary information
3. **Uniform Interface** - Consistent API design
4. **Resource-Oriented** - URLs represent resources, not actions

## HTTP Methods

\`\`\`javascript
GET    /api/users      - Retrieve all users
GET    /api/users/:id  - Retrieve specific user
POST   /api/users      - Create new user
PUT    /api/users/:id  - Replace entire user
PATCH  /api/users/:id  - Partial update
DELETE /api/users/:id  - Delete user
\`\`\`

## Status Codes

- 200 OK - Successful request
- 201 Created - Resource created
- 204 No Content - Successful with no content
- 400 Bad Request - Invalid request
- 401 Unauthorized - Authentication required
- 403 Forbidden - Access denied
- 404 Not Found - Resource not found
- 500 Internal Server Error

## Example with Express

\`\`\`javascript
const express = require('express');
const app = express();

app.use(express.json());

let users = [];

app.get('/api/users', (req, res) => {
  res.json(users);
});

app.post('/api/users', (req, res) => {
  const user = { id: Date.now(), ...req.body };
  users.push(user);
  res.status(201).json(user);
});

app.delete('/api/users/:id', (req, res) => {
  users = users.filter(u => u.id !== parseInt(req.params.id));
  res.status(204).send();
});
\`\`\`
`,
    category: "Backend",
    readTime: 22,
    isPremium: false,
    authorName: "Tutorial Platform Team",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "React Hooks & State Management",
    description: "Master React Hooks for state management and side effects in functional components.",
    content: `# React Hooks & State Management

Hooks let you use state and other React features in functional components.

## useState Hook

\`\`\`jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
\`\`\`

## useEffect Hook

\`\`\`jsx
import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Fetch user data
    fetch(\`/api/users/\${userId}\`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [userId]); // Dependency array

  if (!user) return <div>Loading...</div>;
  return <div>{user.name}</div>;
}
\`\`\`

## useContext Hook

\`\`\`jsx
import { createContext, useContext } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light');

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function useTheme() {
  return useContext(ThemeContext);
}

function App() {
  const { theme, setTheme } = useTheme();
  return (
    <div className={theme}>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        Toggle Theme
      </button>
    </div>
  );
}
\`\`\`

## useReducer Hook

\`\`\`jsx
import { useReducer } from 'react';

const initialState = { count: 0 };

function reducer(state, action) {
  switch(action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'DECREMENT':
      return { count: state.count - 1 };
    default:
      return state;
  }
}

function Counter() {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <p>{state.count}</p>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
    </div>
  );
}
\`\`\`
`,
    category: "React",
    readTime: 25,
    isPremium: false,
    authorName: "Tutorial Platform Team",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "Web Performance Optimization",
    description: "Improve your website speed and performance with practical optimization techniques.",
    content: `# Web Performance Optimization

Fast websites provide better user experience and higher search rankings.

## Measuring Performance

\`\`\`javascript
// Using Performance API
const startTime = performance.now();

// ... code to measure

const endTime = performance.now();
console.log(\`Took \${endTime - startTime}ms\`);
\`\`\`

## Image Optimization

\`\`\`html
<!-- Responsive images -->
<img 
  srcset="small.jpg 480w, medium.jpg 800w, large.jpg 1200w"
  src="large.jpg"
  alt="Description"
/>

<!-- Modern formats -->
<picture>
  <source srcset="image.webp" type="image/webp">
  <img src="image.jpg" alt="Description">
</picture>
\`\`\`

## Code Splitting

\`\`\`javascript
// Dynamic import
const module = await import('./heavy-module.js');

// React.lazy
const Component = React.lazy(() => import('./Component'));
\`\`\`

## Caching Strategies

\`\`\`javascript
// Service Worker caching
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('v1').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/styles.css',
        '/script.js'
      ]);
    })
  );
});
\`\`\`

## CSS Optimization

\`\`\`css
/* Use classes instead of complex selectors */
.button { /* Good */ }
.container .content .text .paragraph { /* Bad */ }

/* Avoid @import in CSS */
@import url('font.css'); /* Blocks rendering */

/* Use font-display */
@font-face {
  font-display: swap; /* Shows fallback immediately */
}
\`\`\`
`,
    category: "Performance",
    readTime: 20,
    isPremium: false,
    authorName: "Tutorial Platform Team",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "Advanced React Patterns & Architecture",
    description: "Master advanced React patterns including Custom Hooks, Compound Components, Render Props, and Performance Optimization techniques.",
    content: `# Advanced React Patterns & Architecture

Take your React skills to the next level by learning professional patterns used in production applications.

## Custom Hooks

Create reusable stateful logic that can be shared across components.

\`\`\`jsx
// useLocalStorage - Persist state to localStorage
function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
}

// Usage
function MyComponent() {
  const [name, setName] = useLocalStorage('name', 'John');
  return <input value={name} onChange={(e) => setName(e.target.value)} />;
}
\`\`\`

## Compound Components Pattern

Build flexible and composable component APIs.

\`\`\`jsx
// Parent component
function Dialog({ children }) {
  const [open, setOpen] = useState(false);
  return <div>{React.cloneElement(children, { open, setOpen })}</div>;
}

// Child components
Dialog.Trigger = ({ open, setOpen, children }) => (
  <button onClick={() => setOpen(!open)}>{children}</button>
);

Dialog.Content = ({ open, children }) => open ? children : null;
\`\`\`

## Render Props

Share code between components using a function as a child.

\`\`\`jsx
function Mouse({ render }) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  
  return (
    <div onMouseMove={(e) => setPosition({ x: e.clientX, y: e.clientY })}>
      {render(position)}
    </div>
  );
}

// Usage
<Mouse render={({ x, y }) => <p>Mouse at {x}, {y}</p>} />
\`\`\`
`,
    category: "React",
    readTime: 35,
    isPremium: true,
    price: 29.99,
    authorName: "Senior React Developer",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "Full-Stack Authentication with JWT & OAuth",
    description: "Implement secure authentication systems using JWT tokens, OAuth2.0, and best security practices.",
    content: `# Full-Stack Authentication with JWT & OAuth

Learn how to build secure authentication systems for modern web applications.

## JWT (JSON Web Tokens)

JWTs are a stateless way to handle authentication.

\`\`\`javascript
// Server-side - Generate JWT
const jwt = require('jsonwebtoken');

function generateToken(userId) {
  return jwt.sign(
    { userId, email: 'user@example.com' },
    'your-secret-key',
    { expiresIn: '24h' }
  );
}

// Client-side - Store and send JWT
localStorage.setItem('token', token);

// Axios interceptor
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = \`Bearer \${token}\`;
  }
  return config;
});
\`\`\`

## OAuth2.0 Flow

Secure delegation of user authentication to third-party providers.

\`\`\`
1. User clicks "Login with Google"
2. Redirect to Google's login screen
3. User grants permission
4. Google redirects with authorization code
5. Exchange code for access token
6. Fetch user info from Google
7. Create/update user in your database
8. Generate your own JWT token
\`\`\`

## Refresh Token Strategy

Implement secure token rotation for enhanced security.

\`\`\`javascript
// Issue both access and refresh tokens
const accessToken = jwt.sign(payload, SECRET, { expiresIn: '15m' });
const refreshToken = jwt.sign(payload, REFRESH_SECRET, { expiresIn: '7d' });

// Store refresh token in httpOnly cookie (secure)
res.cookie('refreshToken', refreshToken, { httpOnly: true });

// When access token expires, use refresh token to get new one
app.post('/api/refresh', (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  const decoded = jwt.verify(refreshToken, REFRESH_SECRET);
  const newAccessToken = jwt.sign({ userId: decoded.userId }, SECRET, { expiresIn: '15m' });
  res.json({ accessToken: newAccessToken });
});
\`\`\`
`,
    category: "Backend",
    readTime: 40,
    isPremium: true,
    price: 34.99,
    authorName: "Security Expert",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "Building Scalable Node.js Applications",
    description: "Learn microservices architecture, database optimization, caching strategies, and deployment best practices.",
    content: `# Building Scalable Node.js Applications

Scale your Node.js applications to handle millions of users.

## Microservices Architecture

Break your monolith into independent services.

\`\`\`
User Service   → Handles user accounts
Auth Service   → Handles authentication
Post Service   → Handles blog posts
Comment Service → Handles comments

Communication via:
- REST APIs
- Message Queues (RabbitMQ, Kafka)
- gRPC
\`\`\`

## Database Optimization

\`\`\`javascript
// Indexing
db.collection('posts').createIndex({ userId: 1, createdAt: -1 });

// Connection pooling
const pool = new ConnectionPool({ max: 20, min: 5 });

// Query optimization
// Bad: SELECT * FROM posts
// Good: SELECT id, title, author FROM posts WHERE status = 'published'
\`\`\`

## Caching Strategies

\`\`\`javascript
const redis = require('redis');
const client = redis.createClient();

// Cache layer between app and database
async function getUser(userId) {
  const cached = await client.get(\`user:\${userId}\`);
  if (cached) return JSON.parse(cached);
  
  const user = await db.users.findById(userId);
  await client.set(\`user:\${userId}\`, JSON.stringify(user), 'EX', 3600);
  return user;
}
\`\`\`

## Load Balancing

\`\`\`
Nginx/HAProxy
    ↓
[Node Server 1] [Node Server 2] [Node Server 3]
    ↓
Shared Database & Cache
\`\`\`
`,
    category: "Backend",
    readTime: 45,
    isPremium: true,
    price: 39.99,
    authorName: "DevOps Architect",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  },
  {
    title: "GraphQL Mastery: From Basics to Production",
    description: "Build efficient APIs with GraphQL. Learn queries, mutations, subscriptions, and real-world implementation patterns.",
    content: `# GraphQL Mastery: From Basics to Production

GraphQL is a powerful query language for APIs that solves many REST API problems.

## Why GraphQL?

\`\`\`
REST API Issues:
- Over-fetching: Get fields you don't need
- Under-fetching: Need multiple requests
- Version management: API/v1, API/v2, etc.

GraphQL Solutions:
- Request exactly what you need
- Single request, nested data
- No versioning needed
\`\`\`

## Basic Query

\`\`\`graphql
query GetUserPosts {
  user(id: "123") {
    name
    email
    posts {
      id
      title
      comments {
        text
        author {
          name
        }
      }
    }
  }
}
\`\`\`

## Mutations

\`\`\`graphql
mutation CreatePost {
  createPost(input: {
    title: "My First Post"
    content: "This is great!"
    authorId: "123"
  }) {
    id
    title
    createdAt
  }
}
\`\`\`

## Subscriptions (Real-time)

\`\`\`graphql
subscription OnNewComment {
  commentAdded(postId: "456") {
    id
    text
    author {
      name
    }
    createdAt
  }
}
\`\`\`

## Server Implementation (Apollo Server)

\`\`\`javascript
const { ApolloServer, gql } = require('apollo-server-express');

const typeDefs = gql\`
  type Query {
    user(id: ID!): User
    posts: [Post!]!
  }
  
  type User {
    id: ID!
    name: String!
    email: String!
    posts: [Post!]!
  }
  
  type Post {
    id: ID!
    title: String!
    content: String!
    author: User!
  }
\`;

const resolvers = {
  Query: {
    user: (_, { id }) => users.find(u => u.id === id),
    posts: () => posts
  },
  User: {
    posts: (user) => posts.filter(p => p.authorId === user.id)
  }
};

const server = new ApolloServer({ typeDefs, resolvers });
\`\`\`
`,
    category: "Backend",
    readTime: 50,
    isPremium: true,
    price: 44.99,
    authorName: "Full-Stack Architect",
    createdAt: new Date(),
    updatedAt: new Date(),
    thumbnail: "",
    videoUrl: "",
    sections: []
  }
];

// To add these to your Firestore database:
// 1. Go to Firebase Console > Firestore Database
// 2. Click "Add document" for each tutorial
// 3. Use "tutorials" as the collection ID
// 4. Copy the data from each object above

export default sampleTutorials;