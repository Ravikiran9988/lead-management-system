import React from 'react';

function Toast({ message, type }) {
  return (
    <div className={`toast-notification ${type === 'error' ? 'toast-error' : 'toast-success'}`}>
      {message}
    </div>
  );
}

export default Toast;
