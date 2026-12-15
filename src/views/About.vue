<template>
	<div class="about-page">
		<h1>About AdsFreeTools</h1>

		<section class="content">
			<h2>Why This Exists</h2>
			<p>
				We got tired of websites that show 10 popups before letting you convert
				a simple file. We got tired of tools that track every click and sell
				your data.
			</p>
			<p>
				So we built <strong>AdsFreeTools</strong> — a collection of
				privacy-first utilities that actually respect you.
			</p>

			<h2>Our Principles</h2>
			<ul>
				<li>✅ <strong>No Ads</strong> — Ever. We mean it.</li>
				<li>
					✅ <strong>No Tracking</strong> — Zero cookies, zero analytics that
					spy on you.
				</li>
				<li>✅ <strong>No Account Required</strong> — Just use the tools.</li>
				<li>
					✅ <strong>Client-Side Processing</strong> — Your data never leaves
					your browser.
				</li>
				<li>
					✅ <strong>Open Source</strong> — Transparent code you can verify.
				</li>
				<li>
					✅ <strong>Free Forever</strong> — Funded by voluntary donations, not
					VC money.
				</li>
			</ul>

			<h2>How It Works</h2>
			<p>
				All tools run <strong>100% in your browser</strong> using JavaScript.
				When you upload a file or paste text, it's processed locally on your
				device. We literally cannot see what you're doing — there's no server
				storing your data.
			</p>

			<h2>Support Us</h2>
			<p>
				This project is maintained by privacy enthusiasts in their free time. If
				you find it useful, consider
				<router-link to="/support">supporting us</router-link> with a small
				donation. Every coffee helps! ☕
			</p>
		</section>
	</div>
</template>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.about-page {
	max-width: 800px;
	margin: 0 auto;
}

.content {
	h2 {
		margin-top: 2rem;
		color: var(--accent);
	}

	ul {
		list-style: none;
		padding: 0;

		li {
			padding: 0.5rem 0;
			font-size: 1.1rem;

			@media (max-width: $mobile) {
				font-size: 1rem;
			}
		}
	}

	p {
		font-size: 1.1rem;
		line-height: 1.8;

		@media (max-width: $mobile) {
			font-size: 1rem;
		}
	}
}
</style>
