<template>
	<div class="privacy-page">
		<h1>Privacy Policy</h1>

		<section class="content">
			<p class="intro">
				<strong>TL;DR:</strong> We don't collect any data. Period.
			</p>

			<h2>What We Collect</h2>
			<p><strong>Nothing.</strong></p>
			<ul>
				<li>❌ No cookies</li>
				<li>❌ No analytics</li>
				<li>❌ No user accounts</li>
				<li>❌ No server-side processing</li>
				<li>❌ No third-party scripts</li>
			</ul>

			<h2>How Your Data Is Processed</h2>
			<p>
				All tools run <strong>100% in your browser</strong> (client-side). When
				you:
			</p>
			<ul>
				<li>Format JSON → happens in JavaScript locally</li>
				<li>Encode Base64 → happens in JavaScript locally</li>
				<li>Generate password → happens in JavaScript locally</li>
			</ul>
			<p>
				<strong>Your files never leave your device.</strong> We literally can't
				see what you're doing because there's no server storing or processing
				your data.
			</p>

			<h2>LocalStorage</h2>
			<p>We use your browser's <code>localStorage</code> to remember:</p>
			<ul>
				<li>Dark mode preference</li>
				<li>UI settings</li>
			</ul>
			<p>
				This data never leaves your browser and contains no personally
				identifiable information.
			</p>

			<h2>External Links</h2>
			<p>
				We link to external donation platforms (DonationAlerts, Boosty). When
				you click these links, you leave our site and their privacy policies
				apply.
			</p>

			<h2>Changes to This Policy</h2>
			<p>
				If we ever start collecting data (we won't), we'll update this page and
				notify users prominently on the homepage.
			</p>

			<h2>Contact</h2>
			<p>
				Questions? Open an issue on
				<a href="https://github.com/yourusername/adsfreetools" target="_blank"
					>GitHub</a
				>.
			</p>

			<p class="last-updated">
				<em>Last updated: January 2025</em>
			</p>
		</section>
	</div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.privacy-page {
	max-width: 800px;
	margin: 0 auto;
}

.intro {
	font-size: 1.25rem;
	padding: 1rem;
	background: var(--bg-tertiary);
	border-left: 4px solid var(--accent);
	border-radius: 4px;

	@media (max-width: $mobile) {
		font-size: 1.1rem;
	}
}

.content {
	h2 {
		margin-top: 2rem;
		color: var(--accent);
	}

	ul {
		margin: 1rem 0;
		padding-left: 2rem;

		li {
			margin: 0.5rem 0;
		}
	}

	code {
		background: var(--bg-tertiary);
		padding: 0.2rem 0.4rem;
		border-radius: 4px;
		font-family: 'Fira Code', monospace;
	}
}

.last-updated {
	margin-top: 3rem;
	padding-top: 2rem;
	border-top: 1px solid var(--border);
	text-align: center;
	color: var(--text-secondary);
}
</style>
