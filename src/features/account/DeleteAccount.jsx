import React from 'react';
import Button from '../../shared/ui/Button.jsx';

export default function DeleteAccount({ onDelete }) {
  return <Button onClick={onDelete}>Delete account</Button>;
}
