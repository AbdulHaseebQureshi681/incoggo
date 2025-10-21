"use client"
import React from 'react'
import { CreatePost } from './create-post'

import PostFeed from './PostFeed'
const Homepage = () => {
  return (
    <div>
        <div className="container mx-auto p-4">
        <CreatePost />
        </div>
        <PostFeed />
    </div>
  )
}

export default Homepage
