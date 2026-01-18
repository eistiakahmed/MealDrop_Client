import axios from '@/lib/axios';

const authService = {
  login: async (credentials) => {
    const { data } = await axios.post('/auth/login', credentials);
    return data;
  },

  register: async (userData) => {
    const { data } = await axios.post('/auth/register', userData);
    return data;
  },

  logout: async () => {
    await axios.post('/auth/logout');
  },
};

export default authService;
