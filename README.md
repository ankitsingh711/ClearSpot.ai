# ClearSpot.ai Frontend - Technical Assessment

## Overview
Production-grade React + TypeScript application demonstrating API integration, real-time WebSocket handling, and robust error management for the ClearSpot.ai Frontend Engineer Technical Assessment (Stage 2).

## ✨ Features

- ✅ **JWT Authentication** with automatic token refresh
- ✅ **React Query** for efficient server state management
- ✅ **Real-time Alarms** via WebSocket with auto-reconnect
- ✅ **Comprehensive Error Handling** with user-friendly messages
- ✅ **Loading States** - Empty states, and optimistic updates
- ✅ **TypeScript Strict Mode** - Zero `any` types
- ✅ **Unit Tests** with Vitest + React Testing Library
- ✅ **Production Ready** - Follows best practices and clean architecture

## 🛠️ Tech Stack

| Category | Technology |
|----------|-----------|
| **Core** | React 19, TypeScript 5, Vite 7 |
| **State Management** | React Query v5 (TanStack Query) |
| **HTTP Client** | Axios |
| **Styling** | Tailwind CSS 4 |
| **Real-time** | WebSocket API (native) |
| **Testing** | Vitest, React Testing Library, MSW |
| **Code Quality** | ESLint, TypeScript Strict Mode |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm 9+

### Installation

```bash
# Clone or navigate to the project
cd /Users/ankit/ClearSpot.ai

# Install dependencies (already done)
npm install
```

### Environment Variables

The project includes `.env` and `.env.example` files:

```env
VITE_API_BASE_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:3000/ws
```

Update these values to match your backend API endpoints.

### Development

```bash
# Start development server
npm run dev

# Server will start at http://localhost:5175/
# (Port may vary if 5173-5174 are in use)
```

### Building for Production

```bash
# Type check and build
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run all tests
npm run test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

### Linting

```bash
# Lint all files
npm run lint
```

## 📁 Architecture

### Project Structure

```
src/
├── api/                    # API client and configurations
│   ├── client.ts          # Axios instance with interceptors
│   ├── endpoints.ts       # API endpoint constants  
│   └── types.ts           # API request/response types
├── components/
│   ├── common/            # Reusable UI components
│   │   ├── ErrorBoundary.tsx
│   │   ├── LoadingSpinner.tsx
│   │   ├── EmptyState.tsx
│   │   └── ConnectionStatus.tsx
│   ├── sites/             # Site-related components
│   │   ├── SiteList.tsx
│   │   └── SiteCard.tsx
│   └── alarms/            # Real-time alarm components
│       └── AlarmsList.tsx
├── hooks/
│   ├── useWebSocket.ts    # WebSocket custom hook
│   └── useSites.ts        # React Query hook for sites
├── lib/
│   ├── queryClient.ts     # React Query configuration
│   └── errorHandler.ts    # Global error utilities
├── types/
│   ├── site.types.ts      # Domain types for sites
│   └── alarm.types.ts     # Domain types for alarms
├── utils/
│   └── token.ts           # Token storage utilities
├── App.tsx                # Main application component
└── main.tsx               # Application entry point

tests/
├── api/                   # API tests
├── lib/                   # Library tests
│   └── errorHandler.test.ts
└── mocks/
    └── server.ts          # MSW server setup
```

### Key Design Decisions

#### 1. React Query over Redux
- **Why**: Better for server state management
- **Benefits**: Built-in caching, automatic refetching, background updates
- **Result**: Less boilerplate, better developer experience

#### 2. Axios over Fetch
- **Why**: Superior interceptor support for authentication
- **Benefits**: Easier token refresh logic, better error handling
- **Result**: Clean separation of concerns for auth flow

#### 3. Custom WebSocket Hook
- **Why**: Lightweight solution with full control
- **Benefits**: No external dependency, tailored to exact needs
- **Result**: Automatic reconnection with exponential backoff

#### 4. Strict TypeScript
- **Why**: Maximum type safety
- **Configuration**: `noImplicitAny`, `strictNullChecks`, zero `any` types
- **Result**: Catch errors at compile time, better IDE support

## 🎯 Implementation Highlights

### Part 1: API Client with JWT Auth

```typescript
// Automatic token attachment and refresh
const apiClient = new ApiClient();
apiClient.get('/sites'); // Token automatically attached
```

**Features:**
- Automatic JWT token attachment to requests
- Token refresh on 401 errors with request queuing
- Error categorization (auth, client, server, network)
- Typed HTTP methods (GET, POST, PUT, DELETE, PATCH)

### Part 2: React Query Integration

```typescript
// Smart caching and refetching
const { data, isLoading, isError } = useSites({
  page: 1,
  limit: 10
});
```

**Features:**
- Stale time: 5 minutes
- Auto-refetch every 30 seconds
- Exponential backoff retry logic
- Optimistic updates support

### Part 3: WebSocket Real-time Updates

```typescript
// Automatic reconnection with backoff
const { connectionState, reconnect } = useWebSocket({
  url: WS_URL,
  onMessage: handleAlarm,
  reconnectAttempts: 5
});
```

**Features:**
- Connection state tracking
- Exponential backoff (1s, 2s, 4s, 8s, 16s)
- Safe JSON parsing
- Visual connection indicators

### Part 4: Error Handling

```tsx
// Global error boundary
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

**Features:**
- React Error Boundary for component errors
- API error categorization
- User-friendly error messages
- Retry mechanisms

## 📝 Testing Strategy

### Test Coverage

| Layer | Tool | Target | Focus |
|-------|------|--------|-------|
| **Unit** | Vitest | 80%+ | API client, hooks, utilities |
| **Integration** | RTL + MSW | 70%+ | Component interactions |

### Example Test

```typescript
it('should refresh token on 401 and retry request', async () => {
  // MSW mocks 401, then success after token refresh
  const result = await apiClient.get('/protected');
  expect(result).toEqual({ data: 'success' });
  expect(localStorage.getItem('auth_token')).toBe('new-token');
});
```

## 📊 Performance Optimizations

1. **React Query Caching** - Reduce unnecessary API calls
2. **Memoization** - Prevent unnecessary re-renders
3. **Code Splitting** - Lazy load routes (future enhancement)
4. **Debounced Search** - Reduce API calls for search inputs

## 🎨 UI/UX Features

- **Loading States** - Skeleton screens and spinners
- **Error States** - User-friendly error messages with retry
- **Empty States** - Clear messaging when no data
- **Pagination** - Navigate through large datasets
- **Real-time Indicators** - Connection status badges
- **Highlight New Items** - 3-second highlight for new alarms
- **Responsive Design** - Mobile-friendly grid layouts

## 🔍 Assumptions & Limitations

### Assumptions
1. Backend APIs follow RESTful conventions with JSON responses
2. JWT tokens returned in response body as `{ accessToken, refreshToken }`
3. WebSocket sends JSON messages with `{ type, data }` format
4. Refresh token endpoint is `/api/auth/refresh`
5. Browser support: Modern evergreen browsers (Chrome, Firefox, Safari, Edge)

### Limitations  
1. No persistent state across sessions (localStorage for tokens only)
2. WebSocket reconnection capped at 5 attempts
3. No offline mode or service worker
4. Pagination assumes backend supports `page` and `limit` params
5. No SSE or long-polling fallback for real-time updates

### Known Trade-offs
- **React Query vs Redux**: Reduces boilerplate but steeper learning curve
- **localStorage vs httpOnly cookies**: Simpler implementation, less secure
- **Custom WebSocket vs socket.io**: Smaller bundle, more manual work

## 🚧 Future Enhancements

- [ ] Infinite scroll for site list
- [ ] Advanced search and filtering
- [ ] Offline mode with service worker
- [ ] E2E tests with Playwright
- [ ] Dark mode support
- [ ] Export data to CSV
- [ ] Push notifications for critical alarms
- [ ] Multi-language support (i18n)

## 📜 Scripts Reference

```bash
npm run dev           # Start development server
npm run build         # Build for production
npm run preview       # Preview production build
npm run lint          # Run ESLint
npm run test          # Run tests in watch mode
npm run test:ui       # Run tests with UI
npm run test:coverage # Generate coverage report
```

## 🏗️ Development Workflow

1. **Feature Development**
   - Create TypeScript interfaces first
   - Implement hooks/utilities
   - Build UI components
   - Write tests

2. **Testing**
   - Write unit tests for utilities
   - Mock APIs with MSW
   - Test component states (loading, error, success, empty)

3. **Quality Checks**
   - Run `npm run lint`
   - Run `npm run test`
   - Run `npm run build` to verify types

## 🤝 Contributing

This is a technical assessment project, but the architecture demonstrates:

- Clean code principles
- SOLID design patterns
- Separation of concerns
- Reusable components
- Type safety
- Test-driven development

## 📄 License

This project is created for the ClearSpot.ai Frontend Engineer Technical Assessment.

---

**Built with ❤️ using React + TypeScript + Vite**

*Assessment completed within 4-6 hour timeframe while maintaining production-grade quality.*
