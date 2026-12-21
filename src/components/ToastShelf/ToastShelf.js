import React from 'react';

import { ToastContext } from '../ToastProvider';
import Toast from '../Toast';
import styles from './ToastShelf.module.css';
import VisuallyHidden from '../VisuallyHidden';

function ToastShelf({}) {
  const { toasts } = React.useContext(ToastContext);

  return (
    <ol 
        className={styles.wrapper} 
        aria-label='Notification' 
        aria-live="polite" // wait until the screenreader has finished what it currently does - if assertive, it will interrupt when anything else pops up
        role='region'
      >
      {toasts.map((toast) => (
        <li key={toast.id} className={styles.toastWrapper}>
        <Toast id={toast.id} variant={toast.variant}>
          {toast.message}
          </Toast>
        </li>))}
    </ol>
  );
}

export default ToastShelf;
