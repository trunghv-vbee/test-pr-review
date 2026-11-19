import React from 'react';
import Button from '../../shared/ui/Button.jsx';

export default function Actions({ onEdit }) {
  return <Button onClick={onEdit}>Edit profile</Button>;
}
