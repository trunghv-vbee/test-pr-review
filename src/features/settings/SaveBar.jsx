import React from 'react';
import Button from '../../shared/ui/Button.jsx';

export default function SaveBar({ onSave, onCancel }) {
  return (
    <div>
      <Button onClick={onSave}>Save</Button>
      <Button variant="secondary" onClick={onCancel}>Cancel</Button>
    </div>
  );
}
