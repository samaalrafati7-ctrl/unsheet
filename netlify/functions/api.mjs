// Netlify adapter: storage in Netlify Blobs.
import { getStore } from '@netlify/blobs';
import { handle } from '../../core.mjs';
export const config = { path: '/api/*' };
export default async (req) => handle(req, getStore({ name: 'unsheet', consistency: 'strong' }), process.env);
