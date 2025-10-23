import {create} from 'zustand';
import axios from 'axios';
// Use relative API base to work in all environments
const API_URL = '';
axios.defaults.withCredentials = true;


export const useAuthStore = create((set) => ({
  dashUser: null,
  error: null,
  requestedUser: null,
  post: null,
  posts: null,
  alreadyLiked: false,
  comment: null,
  updatedUser: null,
  wasLiked: false,
  justUnliked: false,

  updateUser: async(email) => {
    try {
      if (!email) throw new Error('Email is required');
      const response = await axios.get(`${API_URL}/api/GetDashData?email=${encodeURIComponent(email)}`);
      if (response.data.user) {
        set({ updatedUser: response.data.user, error: null });
      } 
    } catch (error) {
      console.error('Error updating user:', error);
      set({ error: error?.response?.data?.error || error.message });
    }
  },
  updateDashboard: async(data) => {
    try {
      // Build multipart form data so files are transmitted correctly
      const formData = new FormData();
      if (data?.name !== undefined) formData.append('name', data.name);
      if (data?.email !== undefined) formData.append('email', data.email);
      if (data?.username !== undefined) formData.append('username', data.username);
      if (data?.bio !== undefined) formData.append('bio', data.bio);

      const profileFile = data?.profileImage?.[0];
      if (profileFile) formData.append('profileImage', profileFile);

      const bannerFile = data?.bannerImage?.[0];
      if (bannerFile) formData.append('bannerImage', bannerFile);

      const response = await axios.post(`${API_URL}/api/updatedashboard`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      set({ dashUser: response.data.user, error: null });
    } catch (error) {
      set({ error: error?.response?.data?.error || error.message });
    }
  },
  getUser: async(username) => {
    try {
      if (!username) {
        set({ error: "Username is required" });
        return;
      }
      const response = await axios.get(`${API_URL}/api/getuser/${username}`);
      set({ requestedUser: response.data.user, error: null });
    } catch (error) {
      set({ error: error?.response?.data?.error || error.message });
    }
  },
  uploadPost: async(data) => {
    try {
      const formData = new FormData();
      formData.append('content', data.content);
      const imageFile = data?.image?.[0] ?? data?.image; // support FileList or File
      const videoFile = data?.video?.[0] ?? data?.video; // support FileList or File
      
      // Debug logging
      console.log("📤 Upload post data:", { 
        hasImage: !!imageFile, 
        hasVideo: !!videoFile,
        imageName: imageFile?.name, 
        videoName: videoFile?.name,
        mediaType: data?.mediaType 
      });
      
      if (imageFile) {
        formData.append('image', imageFile);
      }
      if (videoFile) {
        formData.append('video', videoFile);
      }
      formData.append('user', data.user);

      console.log("Store sending:", { 
        content: data.content, 
        hasImage: !!imageFile, 
        user: data.user 
      }); // Debug log

      const response = await axios.post(`${API_URL}/api/uploadpost`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      set({ post: response.data.post, error: null });
      return response.data; // Return the response so the component can use it
    } catch (error) {
      console.error("Store upload error:", error);
      set({ error: error?.response?.data?.error || error.message });
      throw error; // Re-throw so the component can catch it
    }
  },
  getPosts: async(username) => {
    try {
      const response = await axios.get(`${API_URL}/api/getposts/${username}`);
      set({ posts: response.data.posts, error: null });
    } catch (error) {
      set({ error: error?.response?.data?.error || error.message });
    }
  },
  getPost: async(postid) => {
    try {
      const response = await axios.get(`${API_URL}/api/getpost/${postid}`);
      set({ post: response.data.post, error: null });
    } catch (error) {
      set({ error: error?.response?.data?.error || error.message });
    }
  },
  incrementLike: async(postid, session) => {
    try {
      const response = await axios.post(`${API_URL}/api/getpost/${postid}/incrementlike`, { session });
      set({ post: response.data.post, error: null, alreadyLiked: response.data.alreadyLiked });
    } catch (error) {
      set({ error: error?.response?.data?.error || error.message });
    }
  },
  decrementLike: async(postid, session) => {
    try {
      const response = await axios.post(`${API_URL}/api/getpost/${postid}/decrementlike`, { session });
      set({ 
        post: response.data.post, 
        error: null, 
        wasLiked: response.data.wasLiked, 
        justUnliked: response.data.justUnliked 
      });
    } catch (error) {
      set({ error: error?.response?.data?.error || error.message });
    }
  }
}));