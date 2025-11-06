<script lang="ts">
	import type { Editor } from '@tiptap/core';
	import * as Select from '$lib/components/ui/select';
	import commands from '$lib/components/edra/commands/toolbar-commands';
	import { cn } from '$lib/utils';
	import EdraToolTip from '../EdraToolTip.svelte';
	import AlignLeft from '@lucide/svelte/icons/align-left';
	import { buttonVariants } from '$lib/components/ui/button';

	interface Props {
		editor: Editor;
	}

	const { editor }: Props = $props();

	const alignments = commands['alignment'];

	const isActive = $derived.by(() => {
		return alignments.find((h) => h.isActive?.(editor)) !== undefined;
	});

	const AlignmentIcon = $derived.by(() => {
		const h = alignments.find((h) => h.isActive?.(editor));
		return h ? h.icon : AlignLeft;
	});
</script>

<Select.Root type="single">
	<EdraToolTip tooltip="Alignment">
		<Select.Trigger
			class={buttonVariants({
				variant: 'ghost',
				size: 'icon',
				class: cn('gap-0 p-0', 'border-0 ring-0 [&_svg]:size-2', isActive && 'bg-muted')
			})}
		>
			<AlignmentIcon class="stroke-primary size-4!" />
		</Select.Trigger>
	</EdraToolTip>
	<Select.Content class="w-fit">
		{#each alignments as alignment (alignment)}
			{@const Icon = alignment.icon}
			<Select.Item value={alignment.name} onclick={() => alignment.onClick?.(editor)}>
				<Icon />
				{alignment.tooltip}
				<small class="text-muted-foreground ml-auto text-xs">{alignment.shortCut}</small>
			</Select.Item>
		{/each}
	</Select.Content>
</Select.Root>
