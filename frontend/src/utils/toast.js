import { toast } from 'react-toastify';

// Compact toast configurations
const defaultOptions = {
  position: "top-right",
  autoClose: 2500,
  hideProgressBar: false,
  closeOnClick: true,
  pauseOnHover: true,
  draggable: false,
  progress: undefined,
  className: 'toast-compact',
  bodyClassName: 'toast-body-compact',
  progressClassName: 'toast-progress-compact'
};

// Custom toast functions with compact styling
export const showToast = {
  success: (message, options = {}) => {
    toast.success(message, {
      ...defaultOptions,
      ...options,
      autoClose: options.autoClose || 2000
    });
  },

  error: (message, options = {}) => {
    toast.error(message, {
      ...defaultOptions,
      ...options,
      autoClose: options.autoClose || 3000
    });
  },

  info: (message, options = {}) => {
    toast.info(message, {
      ...defaultOptions,
      ...options,
      autoClose: options.autoClose || 2500
    });
  },

  warning: (message, options = {}) => {
    toast.warning(message, {
      ...defaultOptions,
      ...options,
      autoClose: options.autoClose || 3000
    });
  },

  // Quick success for common actions
  saved: (item = 'Item') => {
    toast.success(`${item} saved successfully!`, {
      ...defaultOptions,
      autoClose: 1500
    });
  },

  deleted: (item = 'Item') => {
    toast.success(`${item} deleted successfully!`, {
      ...defaultOptions,
      autoClose: 1500
    });
  },

  updated: (item = 'Item') => {
    toast.success(`${item} updated successfully!`, {
      ...defaultOptions,
      autoClose: 1500
    });
  },

  // Quick error messages
  failed: (action = 'Action') => {
    toast.error(`${action} failed. Please try again.`, {
      ...defaultOptions,
      autoClose: 2500
    });
  },

  // Validation errors
  validation: (message) => {
    toast.warning(message, {
      ...defaultOptions,
      autoClose: 2000
    });
  },

  // Loading states (for manual dismiss)
  loading: (message = 'Loading...') => {
    return toast.info(message, {
      ...defaultOptions,
      autoClose: false,
      closeOnClick: false,
      pauseOnHover: false
    });
  },

  // Dismiss specific toast
  dismiss: (toastId) => {
    toast.dismiss(toastId);
  },

  // Dismiss all toasts
  dismissAll: () => {
    toast.dismiss();
  }
};

// Default export for backward compatibility
export default showToast;
