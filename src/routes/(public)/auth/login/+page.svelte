<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';

	import logo from '$lib/assets/logo.png';
	import msTeamLogo from '$lib/assets/msteam-logo.png';
	import { Button } from '$lib/components/ui/button';
</script>

<div class="flex min-h-screen flex-col items-center justify-center">
	<div class="mb-8 flex flex-col items-center">
		<img src={logo} alt="logo" class="mb-8 max-w-[200px]" />
		<hr class="mb-8 w-full border-t border-gray-300" />
		<img src={msTeamLogo} alt="msTeamLogo" class="max-w-[80px]" />
	</div>
	<div>
		<form method="POST" action="?/login">
			<Button type="submit" name="provider-login" value="azure">{m.login_button()}</Button>
		</form>
	</div>
</div>
