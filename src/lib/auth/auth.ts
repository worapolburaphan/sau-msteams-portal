import { supabase } from '$lib/supabase-client';

export const isAuthenticated = async () => {
	try {
		const { data, error } = await supabase.auth.getUser();
		if (error) {
			return false;
		}
		return data.user !== null;
	} catch (err: unknown) {
		console.error(err);
		return false;
	}
};

export const signInWithAzure = async (redirectTo: string) => {
	const { data, error } = await supabase.auth.signInWithOAuth({
		provider: 'azure',
		options: {
			scopes: 'email offline_access',
			redirectTo,
			skipBrowserRedirect: true
		}
	});

	if (error) {
		throw error;
	}

	return data
};

export const signOut = async () => {
	const { error } = await supabase.auth.signOut();
	if (error) {
		throw error;
	}
};