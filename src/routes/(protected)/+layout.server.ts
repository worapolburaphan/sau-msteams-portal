import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = async ({ locals: { safeGetSession }, cookies }) => {
	const { session, user } = await safeGetSession();

	if (!user?.id) {
		return redirect(303, '/auth/login');
	}
	
	return {
		session,
		user,
		cookies: cookies.getAll()
	};
};
