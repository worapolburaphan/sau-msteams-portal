<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';

	import logo from '$lib/assets/logo.png';
	import msTeamLogo from '$lib/assets/msteam-logo.png';
	import { Button } from '$lib/components/ui/button';
</script>

<div class="flex min-h-screen flex-col items-center justify-center">
	<div class="relative z-10 mb-8 flex flex-col items-center">
		<img src={logo} alt="logo" class="mb-8 max-w-[200px] drop-shadow-2xl" />
		<hr class="mb-8 w-full border-t border-secondary" />
		<img src={msTeamLogo} alt="msTeamLogo" class="max-w-[80px] drop-shadow-2xl" />
	</div>
	<form method="POST" action="?/login" class="relative">
		<!-- color circle with blur -->
		<div
			class="absolute -top-20 -left-50 blur-3xl size-100 rounded-full bg-primary opacity-20"
		></div>
		<div
			class="absolute size-80 -top-50 blur-3xl rounded-full bg-mid opacity-20"
		></div>
		<div
			class="absolute -right-50 -bottom-50 size-100 blur-3xl rounded-full bg-secondary opacity-20"
		></div>

		<!-- login button -->
		<Button type="submit" variant="glass" size="xl" name="provider-login" value="azure"
			>{m.login_button()}</Button
		>
	</form>
</div>
