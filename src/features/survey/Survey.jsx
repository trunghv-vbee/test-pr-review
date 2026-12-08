import React, { useEffect } from 'react';
import { track } from './track.js';

export default function Survey({ jobs }) {
  useEffect(() => {
    track('survey_answered', { intended_jobs: jobs });
  });
  return <p>Thanks</p>;
}
