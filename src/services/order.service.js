import axios from '@/lib/axios';

const orderService = {
  createOrder: async (orderData) => {
    const { data } = await axios.post('/orders', orderData);
    return data;
  },

  getOrders: async () => {
    const { data } = await axios.get('/orders');
    return data;
  },

  getOrderById: async (id) => {
    const { data } = await axios.get(`/orders/${id}`);
    return data;
  },

  updateOrderStatus: async (id, status) => {
    const { data } = await axios.patch(`/orders/${id}/status`, { status });
    return data;
  },
};

export default orderService;
