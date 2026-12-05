<script lang="ts">
	interface Props {
		title: string;
		description: string;
		url: string;
		image?: string;
		imageAlt?: string;
		type?: string;
		jsonLd?: object | object[];
		noindex?: boolean;
	}

	let { title, description, url, image = 'https://ukodus.now/assets/og-home.png', imageAlt, type = 'website', jsonLd, noindex = false }: Props = $props();

	let jsonLdArray = $derived(jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	{#if noindex}<meta name="robots" content="noindex" />{/if}
	<link rel="canonical" href={url} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={image} />
	<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />
 {#if imageAlt}<meta property="og:image:alt" content={imageAlt}/><meta name="twitter:image:alt" content={imageAlt}/>{/if}
 <meta property="og:site_name" content="Ukodus" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	{#each jsonLdArray as schema}
		{@html `<script type="application/ld+json">${JSON.stringify(schema)}</script>`}
	{/each}
</svelte:head>
