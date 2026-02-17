"use client"
import React, { useEffect } from 'react'
import DynamicUserMain from '@/components/DynamicUserMain'
import { FaSortAmountDownAlt, FaSearch } from 'react-icons/fa'
import { useAuthStore } from '@/store/dashboardHandler'
import { useParams } from 'next/navigation'
import { PostCard } from '@/components/post-card'
import { motion } from 'framer-motion'
import { InlineSpinner } from '@/components/LoadingSpinner'

export default function Page({ params }) {
  const { username } = useParams()
  const {getUser, requestedUser, getPosts, posts} = useAuthStore()
 
 
  useEffect(() => {
    if (username) {
      const decoded = decodeURIComponent(username)
      getUser(decoded)
      getPosts(decoded)
    }

  }, [username, getUser, getPosts])

  if (!requestedUser) {
    return <InlineSpinner text={`Loading ${decodeURIComponent(username)}'s profile...`} size="default" />;
  }

  return (
    <>
      <DynamicUserMain requestedUser={requestedUser} />
      <div className="recentpost flex justify-center items-center font-bold text-xl sm:text-2xl text-center px-4">
        Recent posts by {requestedUser?.name || 'Anonymous'}
      </div>
     
      {posts?.length > 0 ? posts?.map((post , index) => (
          <motion.div
                    
                    className='my-8 mx-2'
        
                      key={post._id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >

          <PostCard
                        key={post._id}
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
        
      )) : (
        <div className="text-white flex justify-center items-center font-bold text-2xl my-10">
          No Posts Found
        </div>
      )}
    </>
  )
}