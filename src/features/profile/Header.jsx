import React from 'react';
import { getMe } from '../../shared/http.js';

export default function Header({ me }) {
  return <h1>{me.user_name}</h1>;
}
