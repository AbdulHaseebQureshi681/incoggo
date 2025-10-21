import { create } from 'zustand'
import axios from 'axios'

interface Post {
  _id: string
  title?: string
  content?: string
  image?: string
  video?: string
  likes?: string[]
  comments?: any[]
  createdAt: string
  userDetails?: {
    _id: string
    name: string
    username: string
    image?: string
  }
  user?: {
    _id: string
    name: string
    username: string
    image?: string
  }
}

interface PostStore {
  posts: Post[]
  loading: boolean
  refreshing: boolean
  hasMore: boolean
  page: number

  // Actions
  fetchPosts: (pageNum?: number, isRefresh?: boolean) => Promise<void>
  loadMore: () => Promise<void>
  refresh: () => Promise<void>
}

export const usePostStore = create<PostStore>((set, get) => ({
  posts: [],
  loading: false,
  refreshing: false,
  hasMore: true,
  page: 0,

  fetchPosts: async (pageNum = 0, isRefresh = false) => {
    try {
      if (isRefresh) set({ refreshing: true })
      else set({ loading: true })

      const response = await axios.get(`/api/getfeedposts?limit=10&skip=${pageNum * 10}`)
      const newPosts = response.data.posts
      const hasMore = response.data.hasMore

      if (pageNum === 0 || isRefresh) {
        set({
          posts: newPosts,
          page: 0,
          hasMore,
        })
      } else {
        set(state => ({
          posts: [...state.posts, ...newPosts],
          hasMore,
        }))
      }
    } catch (error) {
      console.error('Error fetching posts:', error)
    } finally {
      set({ loading: false, refreshing: false })
    }
  },

  loadMore: async () => {
    const { page, hasMore, loading } = get()
    if (!hasMore || loading) return
    const nextPage = page + 1
    set({ page: nextPage })
    await get().fetchPosts(nextPage)
  },

  refresh: async () => {
    await get().fetchPosts(0, true)
  },
}))
