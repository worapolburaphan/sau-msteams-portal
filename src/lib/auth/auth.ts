import type { SupabaseClient } from '@supabase/supabase-js';

export const isAuthenticated = async (supabase: SupabaseClient) => {
	const { data, error } = await supabase.auth.getSession();
	if (error) {
		return false;
	}
	return data.session !== null;
};

export const signInWithAzure = async (supabase: SupabaseClient, redirectTo: string) => {
	const { data, error } = await supabase.auth.signInWithOAuth({
		provider: 'azure',
		options: {
			scopes: 'email offline_access User.Read User.ReadBasic.All',
			redirectTo
		}
	});

	if (error) {
		throw error;
	}
	return data;
};

export const signOut = async (supabase: SupabaseClient) => {
	const { error } = await supabase.auth.signOut();
	if (error) {
		throw error;
	}
};
