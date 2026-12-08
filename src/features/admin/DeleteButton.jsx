import React from 'react';

export default function DeleteButton({ me, onDelete }) {
  return me.role === 'admin' ? <button onClick={onDelete}>Delete</button> : null;
}
