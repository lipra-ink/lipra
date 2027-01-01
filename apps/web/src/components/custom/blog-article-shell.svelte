<script lang="ts">
import ArrowLeft from "@lucide/svelte/icons/arrow-left";
import { ToggleMode } from "@lipra/ui";
import { Badge } from "@lipra/ui/shadcn/badge/index.js";
import { Button } from "@lipra/ui/shadcn/button/index.js";
import { Separator } from "@lipra/ui/shadcn/separator/index.js";
import type { Snippet } from "svelte";
import { AppLogo } from "#components/custom/index.js";
import Particles from "#components/custom/landing/particles.svelte";
import { resolve } from "$app/paths";

interface Props {
	/** Label shown next to the logo in the sticky header (e.g. "Architecture", "AI Economics") */
	headerSubtitle?: string;
	/** Whether to show the "Try Lipra Free" CTA button in the header */
	showHeaderCta?: boolean;
	/** Max-width class for the `<main>` container (default: "max-w-4xl") */
	mainMaxWidth?: string;
	/** The article body content */
	children: Snippet;
}

let {
	headerSubtitle = "Blog",
	showHeaderCta = true,
	mainMaxWidth = "max-w-4xl",
	children,
}: Props = $props();

let scrollProgress = $state(0);

function handleScroll() {
	const totalHeight =
		document.documentElement.scrollHeight - window.innerHeight;
	if (totalHeight > 0) {
		scrollProgress = Math.min(
			100,
			Math.max(0, (window.scrollY / totalHeight) * 100),
		);
	}
}
</script>

<svelte:window onscroll={handleScroll} />

<!-- Scroll Reading Progress Indicator -->
<div class="fixed top-0 left-0 right-0 z-50 h-0.5 bg-transparent">
	<div
		class="h-full bg-primary transition-[width] duration-150 ease-out"
		style="width: {scrollProgress}%"
	></div>
</div>

<Particles class="fixed top-0 left-0 -z-10 h-screen w-screen bg-transparent!" />

<header
	class="sticky top-0 z-40 mx-auto flex max-w-6xl items-center justify-between bg-background/80 px-4 py-3 backdrop-blur-md sm:px-8 border-b border-border/40"
>
	<div class="flex items-center gap-3">
		<AppLogo />
		{#if headerSubtitle}
			<Separator orientation="vertical" class="hidden sm:block h-4" />
			<Badge variant="outline" class="hidden text-xs sm:inline-flex">
				{headerSubtitle}
			</Badge>
		{/if}
	</div>
	<div class="flex items-center gap-2.5">
		<Button
			variant="ghost"
			size="sm"
			href={resolve("/blog")}
			class="gap-1.5 text-xs sm:text-sm font-medium"
		>
			<ArrowLeft class="size-4" />
			<span>Back to Blog</span>
		</Button>
		<ToggleMode />
		{#if showHeaderCta}
			<Button
				variant="default"
				size="sm"
				href={resolve("/#pricing")}
				class="hidden rounded-full font-semibold sm:inline-flex"
			>
				Get Lipra Free
			</Button>
		{/if}
	</div>
</header>

<main class="mx-auto {mainMaxWidth} px-4 py-12 sm:px-8">
	{@render children()}
</main>

<footer class="mt-20 border-t py-8 text-center text-sm text-muted-foreground">
	<div
		class="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4 px-4 sm:justify-between"
	>
		<div class="flex items-center gap-2">
			<span>© 2026 Lipra. Built natively with Svelte & Rust.</span>
		</div>
		<div class="flex items-center gap-3 text-xs">
			<a href={resolve("/(tnc)/terms")} class="hover:text-primary transition-colors">
				Terms of Use
			</a>
			<span>•</span>
			<a href={resolve("/(tnc)/privacy")} class="hover:text-primary transition-colors">
				Privacy Policy
			</a>
			<span>•</span>
			<a href="mailto:contact@lipra.ink" class="hover:text-primary transition-colors">
				Contact Us
			</a>
		</div>
	</div>
</footer>
