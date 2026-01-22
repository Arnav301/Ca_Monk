import { Blog } from '../types/blog';

interface BlogDetailProps {
  blog: Blog | null;
  isLoading: boolean;
  error: Error | null;
}

export const BlogDetail = ({ blog, isLoading, error }: BlogDetailProps) => {
  if (isLoading) {
    return (
      <div className="p-8 space-y-4">
        <div className="h-64 bg-gray-200 rounded-lg animate-pulse" />
        <div className="h-8 bg-gray-200 rounded animate-pulse w-3/4" />
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 rounded animate-pulse" />
          <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8">
        <p className="text-red-600">Error loading blog: {(error as Error).message}</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="p-8 text-center text-gray-500">
        <p>Select a blog to read</p>
      </div>
    );
  }

  return (
    <div className="overflow-y-auto max-h-[calc(100vh-80px)]">
      {blog.coverImage && (
        <div className="relative h-80 overflow-hidden">
          <img
            src={blog.coverImage}
            alt={blog.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="p-8 max-w-4xl">
        <div className="mb-4">
          {blog.category.length > 0 && (
            <div className="flex gap-2 mb-4">
              {blog.category.map((cat) => (
                <span
                  key={cat}
                  className="text-xs font-bold text-blue-700 bg-blue-100 px-3 py-1 rounded"
                >
                  {cat}
                </span>
              ))}
            </div>
          )}
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{blog.title}</h1>
          <p className="text-sm text-gray-500">
            {new Date(blog.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-8">
          <p className="text-lg text-gray-700 font-semibold mb-4">
            {blog.description}
          </p>
          {blog.content && (
            <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {blog.content}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
