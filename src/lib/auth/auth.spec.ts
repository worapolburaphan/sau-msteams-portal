import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { isAuthenticated } from './auth';

describe('auth', () => {
	describe('isAuthenticated', () => {
		const mockGetUser = vi.hoisted(() => vi.fn());

		afterEach(() => {
			vi.mock('$lib/supabase-client', () => ({
				supabase: {
					auth: {
						getUser: mockGetUser
					}
				}
			}));
		});

		beforeEach(() => {
			mockGetUser.mockReset();
		});

		it('should return true if the user is authenticated', async () => {
			mockGetUser.mockResolvedValue({
				data: { user: { id: '123' } },
				error: null
			});
			await expect(isAuthenticated()).resolves.toBe(true);
		});

		it('should return false if the user is not authenticated', async () => {
			mockGetUser.mockResolvedValue({
				data: { user: null },
				error: null
			});
			await expect(isAuthenticated()).resolves.toBe(false);
		});

		it('should return false if the user is not authenticated', async () => {
			mockGetUser.mockRejectedValue(new Error('Authentication error'));
			await expect(isAuthenticated()).resolves.toBe(false);
		});
	});
});
