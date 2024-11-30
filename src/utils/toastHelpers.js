import { toast } from 'react-toastify';

export const toastHelpers = {
  productAdded: (productTitle) => {
    toast.success(`${productTitle} added to basket!`);
  },

  productDeleted: () => {
    toast.success('Product deleted');
  },

  editAttempt: (productTitle) => {
    toast.info(`You are trying to edit ${productTitle}`);
  },

  error: (message) => {
    toast.error(message);
  },

  warning: (message) => {
    toast.warning(message);
  }
};