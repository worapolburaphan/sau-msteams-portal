import { vi } from 'vitest';

// Mock SvelteKit environment variables
// This prevents Vitest from trying to resolve $env/static/public
vi.mock('$env/static/public', () => ({
	PUBLIC_SUPABASE_URL: 'https://test.supabase.co',
	PUBLIC_SUPABASE_ANON_KEY: 'test-anon-key'
} as Record<string, string>));

console.log('Environment variables mocked');

// install playwright brwoser first
