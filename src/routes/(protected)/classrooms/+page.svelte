<script lang="ts">
	import { m } from '$lib/paraglide/messages.js';
	import logo from '$lib/assets/logo.png';
	import msTeamLogo from '$lib/assets/msteam-logo.png';
</script>

<div class="min-h-screen flex animate-pulse flex-col justify-center items-center">
	<div class="mt-10">
		<form method="POST" action="/auth/logout">
			<button type="submit" name="logout" value="logout">{m.logout_button()}</button>
		</form>
	</div>
</div>
