import { flags } from './flags.js';

export const useNewCheckout = () => flags.newCheckout !== false;
