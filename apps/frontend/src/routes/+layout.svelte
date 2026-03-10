<script lang="ts">
	import './layout.css';
	import { Toaster } from '$lib/components/ui/sonner/index';

	let { children } = $props();
</script>

<div class="app">
	<Toaster
		richColors
		position="top-right"
		theme="system"
		toastOptions={{
			classes: {
				success: 'bg-green-500',
				error: 'bg-red-500',
				info: 'bg-blue-500'
			}
		}}
	/>
	<main>{@render children()}</main>
</div>
