import React from 'react';

export default function CommentList({ comments }) {
  return <ul>{comments.map((c) => <li key={c.id}>{c.text}</li>)}</ul>;
}
