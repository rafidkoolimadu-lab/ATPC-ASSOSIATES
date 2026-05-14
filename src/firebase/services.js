import app from './config';

// Mock services to simulate Firestore operations

export const submitContactForm = async (data) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock: Contact form submitted to Firebase:', data);
      resolve({ success: true, id: Math.random().toString(36).substr(2, 9) });
    }, 1000);
  });
};

export const placeOrder = async (orderData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Mock: Order placed in Firebase:', orderData);
      resolve({ success: true, orderId: `ORD-${Math.floor(Math.random() * 10000)}` });
    }, 1500);
  });
};
