import { redirect } from '@sveltejs/kit';

export const GET = async (event) => {
	const {
		url,
	} = event;
	const accessToken = url.searchParams.get('accessToken') as string;
	const refreshToken = url.searchParams.get('refresh_token') ?? '/';
	if (accessToken) {
		console.log('accessToken', accessToken);
		console.log('refreshToken', refreshToken);

		redirect(303, '/classrooms');
	}
	// return the user to an error page with instructions
	redirect(303, '/auth/auth-code-error');
};
