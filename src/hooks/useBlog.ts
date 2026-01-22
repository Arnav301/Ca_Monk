import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogAPI } from '../api/client';
import { Blog, CreateBlogInput } from '../types/blog';

export const useGetAllBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: blogAPI.getAllBlogs,
  });
};

export const useGetBlogById = (id: string) => {
  return useQuery({
    queryKey: ['blog', id],
    queryFn: () => blogAPI.getBlogById(id),
    enabled: !!id,
  });
};

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (blog: CreateBlogInput) => blogAPI.createBlog(blog),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};
