import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ErrorBoundary } from '@/components/common/ErrorBoundary';
import { SiteList } from '@/components/sites/SiteList';
import { AlarmsList } from '@/components/alarms/AlarmsList';
import { queryClient } from '@/lib/queryClient';
import './App.css';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <div className="min-h-screen bg-gray-50">
          {/* Header */}
          <header className="bg-white shadow-sm border-b">
            <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
              <h1 className="text-3xl font-bold text-gray-900">
                ClearSpot.ai Dashboard
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Frontend Engineer Technical Assessment
              </p>
            </div>
          </header>

          {/* Main Content */}
          <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
            <div className="space-y-8">
              {/* Sites Section */}
              <section>
                <SiteList />
              </section>

              {/* Alarms Section */}
              <section>
                <AlarmsList />
              </section>
            </div>
          </main>

          {/* Footer */}
          <footer className="bg-white border-t mt-12">
            <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
              <p className="text-sm text-gray-500 text-center">
                Built with React + TypeScript + Vite | React Query | WebSocket
              </p>
            </div>
          </footer>
        </div>
      </ErrorBoundary>

      {/* React Query DevTools - only in development */}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
