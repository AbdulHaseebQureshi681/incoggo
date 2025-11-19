"use client"
import React, { useEffect, useCallback } from 'react'
import { PostCard } from './post-card'
import { usePostStore } from '@/store/posts'
import { Loader2, RefreshCw } from 'lucide-react'
import { motion } from 'framer-motion'

export function PostFeed() {
  const {
    posts,
    loading,
    refreshing,
    hasMore,
    fetchPosts,
    loadMore,
    refresh,
  } = usePostStore()

  // initial fetch
  useEffect(() => {
    fetchPosts(0)
  }, [fetchPosts])

  // infinite scroll
  const handleScroll = useCallback(() => {
    if (
      window.innerHeight + document.documentElement.scrollTop >=
        document.documentElement.offsetHeight - 500 &&
      !loading &&
      hasMore
    ) {
      loadMore()
    }
  }, [loading, hasMore, loadMore])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  // Show loading spinner while fetching initial posts
  if (loading && (!posts || posts.length === 0)) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 text-purple-500 animate-spin" />
      </div>
    )
  }

  // Handle undefined or null posts
  if (!posts) {
    return null
  }

  return (
    <div className="space-y-8 mx-2">
      {/* Refresh Button */}

  <h2 className="text-white text-4xl font-semibold text-center mt-15">Feed</h2>
      <div className="flex justify-between items-center ml-auto sm:ml-50">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={refresh}
          disabled={refreshing}
          className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white/70 hover:text-white transition-colors disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
          <span className="text-sm">Refresh</span>
        </motion.button>
      </div>

      {posts.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <p className="text-white/50 text-lg">No posts yet. Be the first to share something!</p>
        </motion.div>
      ) : (
        <>
          {posts.map((post, index) => (
            <motion.div
            
            className='my-8'

              key={post._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <PostCard
                
                author={{
                  name: post.userDetails?.name || post.user?.name || 'Anonymous',
                  handle: post.userDetails?.username || post.user?.username || 'unknown',
                  avatar: post.userDetails?.image || post.user?.image
                }}
                postId={post._id}
                content={post.content || ''}
                image={post.image}
                video={post.video}
                timestamp={new Date(post.createdAt).toLocaleDateString()}
                initialLikes={post.likes?.length || 0}
                initialComments={post.comments?.length || 0}
                likedBy={post.likes || []}
              />
            </motion.div>
          ))}

          {loading && (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 text-purple-500 animate-spin" />
            </div>
          )}

          {!hasMore && posts.length > 0 && (
            <p className="text-center text-white/50 py-8">
              You&apos;ve reached the end! 🎉
            </p>
          )}
        </>
      )}
    </div>
  )
}

export default PostFeed
