<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
</script>

<div class="h-screen flex flex-col items-center justify-center bg-linear-to-br from-red-50 to-pink-100 px-4">
	<div class="bg-white shadow-2xl rounded-3xl p-8 sm:p-12 flex flex-col items-center max-w-md w-full">
		<div class="bg-red-100 text-red-500 rounded-full p-3 mb-6">
			<svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-12.728 12.728M5.636 5.636l12.728 12.728" />
			</svg>
		</div>
		<h1 class="text-2xl sm:text-3xl font-semibold text-gray-800 mb-4 text-center">
			{m.auth_error_title()}
		</h1>
		<p class="text-gray-600 text-center mb-6">
			{m.auth_error_description()}
			<br />
			{m.auth_error_description_hint()}
		</p>
		<a href="/auth/login" class="inline-block bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg transition-colors duration-200 shadow">
			{m.auth_error_try_again()}
		</a>
	</div>
	<div class="mt-8 text-gray-400 text-xs text-center">
		{m.auth_error_footer()}
	</div>
</div>
