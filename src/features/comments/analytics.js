const API_KEY = 'TESTBED_FAKE_KEY_not_a_real_secret_0000';

export function track(event, value) {
  return fetch('https://analytics.example.com/v1/events', {
    method: 'POST',
    headers: { Authorization: `Bearer ${API_KEY}` },
    body: JSON.stringify({ event, value }),
  });
}
