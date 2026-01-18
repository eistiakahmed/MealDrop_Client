import axios from '@/lib/axios';

const foodService = {
  getAllFoods: async () => {
    const { data } = await axios.get('/foods');
    return data;
  },

  getFoodById: async (id) => {
    const { data } = await axios.get(`/foods/${id}`);
    return data;
  },

  createFood: async (foodData) => {
    const { data } = await axios.post('/foods', foodData);
    return data;
  },

  updateFood: async (id, foodData) => {
    const { data } = await axios.put(`/foods/${id}`, foodData);
    return data;
  },

  deleteFood: async (id) => {
    const { data } = await axios.delete(`/foods/${id}`);
    return data;
  },
};

export default foodService;
