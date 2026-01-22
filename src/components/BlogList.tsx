import { useGetAllBlogs } from '../hooks/useBlog';
import { Blog } from '../types/blog';

interface BlogListProps {
  onSelectBlog: (blog: Blog) => void;
  selectedBlogId?: string;
}

export const BlogList = ({ onSelectBlog, selectedBlogId }: BlogListProps) => {
  const { data: blogs, isLoading, error } = useGetAllBlogs();

  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-gray-200 rounded-lg animate-pulse" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-red-600">
        <p>Error loading blogs: {(error as Error).message}</p>
      </div>
    );
  }

  return (
    <div className="space-y-3 p-4 max-h-[calc(100vh-120px)] overflow-y-auto">
      {blogs?.map((blog) => (
        <div
          key={blog.id}
          onClick={() => onSelectBlog(blog)}
          className={`p-4 rounded-lg cursor-pointer transition-all border-l-4 ${
            selectedBlogId === blog.id
              ? 'bg-blue-50 border-l-blue-600 shadow-md'
              : 'bg-white border-l-gray-300 hover:shadow-md hover:border-l-blue-400'
          }`}
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              {blog.category.length > 0 && (
                <div className="flex gap-1 mb-2">
                  {blog.category.slice(0, 2).map((cat) => (
                    <span
                      key={cat}
                      className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-1 rounded"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
              )}
              <h3 className="font-semibold text-gray-900 line-clamp-2">
                {blog.title}
              </h3>
            </div>
          </div>
          <p className="text-sm text-gray-600 line-clamp-2 mb-2">
            {blog.description}
          </p>
          <p className="text-xs text-gray-400">
            {new Date(blog.date).toLocaleDateString()}
          </p>
        </div>
      ))}
    </div>
  );
};
