import React from 'react';

export const ToastContext = React.createContext();

function ToastProvider({ children }) {
  const [toasts, setToasts] = React.useState([
    {
      id: crypto.randomUUID(),
      message: 'Oh no!',
      variant: 'error',
    },
    {
      id: crypto.randomUUID(),
      message: 'Logged in',
      variant: 'success',
    },
  ]);

  // disable all  toast with esc
  React.useEffect(() => {
      // effect logic 
      function handleKeyDown(event) {
      if (event.code == "Escape") {
        setToasts([]);}
      };


      window.addEventListener("keydown", handleKeyDown);
      // cleanup 
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
      };
  }, []);

  function createToast(message, variant) {
    // define new toast
    const newToast = {
      id: crypto.randomUUID(),
      message: message,
      variant: variant,
    }
    
    // add to toasts
    const nextToasts = [...toasts, newToast]
    setToasts(nextToasts)
  }

  function dismissToast(id) {
    const nextToasts = toasts.filter((toast) => {
      return toast.id !== id;
  });
    setToasts(nextToasts);
  }

  return <ToastContext.Provider 
          value={{toasts, createToast, dismissToast}}
  >
    {children} 
  </ToastContext.Provider>
}

export default ToastProvider;
