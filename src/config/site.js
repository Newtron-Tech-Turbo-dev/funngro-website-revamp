export const DEFAULT_SITE_URL = 'https://funngro-revamp.vercel.app';
export const SITE_NAME = 'Funngro';
export const LEGAL_NAME = 'Wishbanc Technologies Private Limited';

const envUrl =
  typeof import.meta !== 'undefined' ? import.meta.env?.VITE_SITE_URL : undefined;

export const SITE_URL = (envUrl || DEFAULT_SITE_URL).replace(/\/+$/, '');
