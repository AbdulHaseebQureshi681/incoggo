import {create} from 'zustand';
import axios from 'axios';

// Use relative API base to work in all environments
const API_URL = '';
axios.defaults.withCredentials = true;

export default create((set) => ({
  error: null,
  onboarded: null,
  department: null,

  updateOnboarded: async(email) => {
    try {
      if (!email) throw new Error('Email is required');
      const response = await axios.post(`${API_URL}/api/getonboarded?email=${encodeURIComponent(email)}`);
      if (response.data.onboarded !== undefined) {
        set({ onboarded: response.data.onboarded, error: null });
      } 
    } catch (error) {
      console.error('Error updating onboarded status:', error);
      set({ error: error?.response?.data?.error || error.message });
    }
  },
  isOnboarded: async(email) => {
    try {
      if (!email) throw new Error('Email is required');
      const response = await axios.get(`${API_URL}/api/getonboarded?email=${encodeURIComponent(email)}`);
      if (response.data.onboarded !== undefined) {
        return response.data.onboarded;
      } 
    } catch (error) {
      console.error('Error checking onboarded status:', error);
      set({ error: error?.response?.data?.error || error.message });
      return false; // Default to not onboarded on error
    }
  },
  findDepartment: async(email) => {
    try {
      if (!email) throw new Error('Email is required');
      const response = await axios.get(`${API_URL}/api/finddept?email=${encodeURIComponent(email)}`);
      if (response.data.dept) {
        set({ department: response.data.dept });
        return response.data.dept;
      } 
    } catch (error) {
      console.error('Error finding department:', error);
      set({ error: error?.response?.data?.error || error.message });
      return null; // Default to null on error
    }
  }
}));