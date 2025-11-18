import { signOut } from '$lib/auth/auth';
import type { Actions } from '@sveltejs/kit';

export const actions: Actions = {
	logout: async ({ request }) => {
		const formData = await request.formData();
		const logout = formData.get('logout');
		if (logout === 'logout') {
			return signOut();
		}
	}
};
