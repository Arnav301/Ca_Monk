import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navbar } from './components/Navbar';
import { BlogList } from './components/BlogList';
import { BlogDetail } from './components/BlogDetail';
import { CreateBlogForm } from './components/CreateBlogForm';
import { useGetBlogById } from './hooks/useBlog';
import { Blog } from './types/blog';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function AppContent() {
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
  const { data: blog, isLoading, error } = useGetBlogById(selectedBlog?.id || '');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">CA Monk Blog</h1>
              <p className="text-gray-600 text-sm">
                Stay updated with the latest trends in finance, accounting, and career growth
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        {/* Blog List */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow">
          <div className="px-4 py-3 border-b border-gray-200">
            <h2 className="font-bold text-gray-900">Latest Articles</h2>
          </div>
          <BlogList
            onSelectBlog={setSelectedBlog}
            selectedBlogId={selectedBlog?.id}
          />
        </div>

        {/* Blog Detail */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow">
          <BlogDetail blog={blog} isLoading={isLoading} error={error} />
        </div>
      </div>

      {/* Create Blog Button */}
      <CreateBlogForm onSuccess={() => setSelectedBlog(null)} />
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}
