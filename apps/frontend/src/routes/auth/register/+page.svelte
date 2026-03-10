<script lang="ts">
	import { superForm } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import { registerUserSchema } from './registerValidation.js';
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import { Button } from '$lib/components/ui/button';
	import { toast } from 'svelte-sonner';

	let { data } = $props();

	// svelte-ignore state_referenced_locally
	const form = superForm(data.form, {
		validators: zod4Client(registerUserSchema)
	});

	const { enhance, form: formData, submitting, message } = form;

	$effect(() => {
		if (!$message) return;

		if ($message.type === 'error') {
			toast.error($message.text);
		} else {
			toast.success($message.text);
		}
	});
</script>

<form
	method="POST"
	use:enhance
	class="mx-auto my-20 w-4/5 space-y-4 rounded-4xl p-20 shadow-2xl shadow-black"
>
	<h2 class="mb-10 text-3xl font-bold text-foreground">Register</h2>
	<Form.Field {form} name="name">
		<Form.Control>
			{#snippet children({ props })}
				<Form.Label>Name</Form.Label>
				<Input {...props} bind:value={$formData.name} placeholder="example..." />
			{/snippet}
		</Form.Control>
		<Form.FieldErrors />
	</Form.Field>

	<Form.Field {form} name="email">
		<Form.Control>
			{#snippet children({ props })}
				<Form.Label>Email</Form.Label>
				<Input {...props} bind:value={$formData.email} placeholder="example@gmail.com..." />
			{/snippet}
		</Form.Control>
		<Form.FieldErrors />
	</Form.Field>

	<Form.Field {form} name="password">
		<Form.Control>
			{#snippet children({ props })}
				<Form.Label>Password</Form.Label>
				<Input
					type="password"
					{...props}
					bind:value={$formData.password}
					placeholder="*******************"
				/>
			{/snippet}
		</Form.Control>
		<Form.FieldErrors />
	</Form.Field>

	<Form.Field {form} name="confirmPassword">
		<Form.Control>
			{#snippet children({ props })}
				<Form.Label>Confirm Password</Form.Label>
				<Input
					type="password"
					{...props}
					bind:value={$formData.confirmPassword}
					placeholder="*******************"
				/>
			{/snippet}
		</Form.Control>
		<Form.FieldErrors />
	</Form.Field>

	<Button
		class="m-auto w-full cursor-pointer text-center font-semibold"
		type="submit"
		disabled={$submitting}
	>
		{$submitting ? 'Submitting....' : 'Submit'}</Button
	>
</form>
