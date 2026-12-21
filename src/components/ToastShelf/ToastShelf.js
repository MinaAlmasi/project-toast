import React from 'react';

import { ToastContext } from '../ToastProvider';
import Toast from '../Toast';
import styles from './ToastShelf.module.css';
import VisuallyHidden from '../VisuallyHidden';

function ToastShelf({}) {
  const { toasts } = React.useContext(ToastContext);

  return (
    <ol className={styles.wrapper} aria-label='Notification' aria-live="polite" role='region'>
      {toasts.map((toast) => (
        <li key={toast.id} className={styles.toastWrapper}>
        <Toast id={toast.id} variant={toast.variant}>
          <VisuallyHidden>
            `${toast.variant} - {toast.message}`
          </VisuallyHidden>
          {toast.message}
          </Toast>
        </li>))}
    </ol>
  );
}

export default ToastShelf;
