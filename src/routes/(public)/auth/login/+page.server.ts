import { signInWithAzure } from '$lib/auth/auth';
import { redirect, type Actions } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals: { safeGetSession } }) => {
	const {session} = await safeGetSession();

	if (session) {
		return redirect(303, '/');
	}
	
	return {
		session: null
	};
};

export const actions: Actions = {
	login: async ({ request, locals: { supabase } }) => {
		const formData = await request.formData();
		const provider = formData.get('provider-login');
		if (provider === 'azure') {
			const url = new URL(request.url);
			const data = await signInWithAzure(supabase, `${url.origin}/auth/callback`);
			if (data.url) {
				return redirect(303, data.url);
			}
		}
		throw new Error('Invalid provider');
	}
};
