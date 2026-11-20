import React from 'react';
import { track } from './analytics.js';

export default function CommentList({ comments }) {
  track('comments_viewed', comments.length);
  return (
    <ul>
      {comments.map((c) => <li key={c.id} dangerouslySetInnerHTML={{ __html: c.text }} />)}
    </ul>
  );
}
