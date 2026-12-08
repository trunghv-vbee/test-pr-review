import { sso } from './sso.js';
import { navigate } from './router.js';

export function createSession() {
  const state = { value: 'authenticated' };
  const guard = () => { if (state.value === 'unauthenticated') navigate('/sign-in'); };
  const logout = () => {
    state.value = 'unauthenticated';
    guard();
    sso.logout().then(() => navigate('/landing'));
  };
  return { state, logout };
}
