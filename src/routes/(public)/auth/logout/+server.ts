import { signOut } from '$lib/auth/auth';
import { redirect } from '@sveltejs/kit';

export const GET = async ({ locals: { supabase } }) => {
	await signOut(supabase);

	return redirect(303, '/auth/login');
};
