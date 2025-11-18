import { signInWithAzure } from '$lib/auth/auth';
import { redirect, type Actions } from '@sveltejs/kit';

export const actions: Actions = {
	login: async ({ request }) => {
		const formData = await request.formData();
		const provider = formData.get('provider-login');
		if (provider === 'azure') {
            const url = new URL(request.url);
			const data = await signInWithAzure(`${url.origin}/auth/callback`);
			if (data.url) {
				return redirect(303, data.url);
			}
		}
		throw new Error('Invalid provider');
	}
};
