<template>
	<div class="support-page">
		<h1>❤️ Support AdsFreeTools</h1>

		<section class="content">
			<p class="intro">
				This project exists because we hate ads as much as you do.
			</p>
			<p>
				No venture capital. No tracking pixels. No premium plans.<br />
				Just people who wanted clean tools and shared them with the world.
			</p>

			<h2>💚 Ways to Support</h2>

			<div class="support-options">
				<div class="support-card">
					<h3>💸 One-Time Donation</h3>
					<p>Buy us a coffee to keep the servers running</p>
					<div class="buttons">
						<a
							href="https://www.donationalerts.com/r/your_username"
							target="_blank"
							class="btn"
						>
							DonationAlerts
						</a>
						<a
							href="https://boosty.to/your_username"
							target="_blank"
							class="btn"
						>
							Boosty
						</a>
						<button class="btn btn-usdt" @click="showUsdt = !showUsdt">
							💚 USDT (TRC20)
						</button>
					</div>
					<div v-if="showUsdt" class="usdt-block">
						<p class="usdt-label">USDT TRC20 address:</p>
						<div class="usdt-address">
							<code>YOUR_USDT_ADDRESS</code>
							<button class="copy-btn" @click="copyUsdt" :title="copied ? 'Copied!' : 'Copy'">
								{{ copied ? '✓' : '📋' }}
							</button>
						</div>
					</div>
				</div>

				<div class="support-card">
					<h3>⭐ Star on GitHub</h3>
					<p>Free way to show support and help others find us</p>
					<a
						href="https://github.com/yourusername/adsfreetools"
						target="_blank"
						class="btn"
					>
						GitHub Repository
					</a>
				</div>

				<div class="support-card">
					<h3>📢 Spread the Word</h3>
					<p>Share with friends who hate intrusive ads</p>
					<div class="social-share">
						<a
							href="https://twitter.com/intent/tweet?text=Check%20out%20AdsFreeTools"
							target="_blank"
						>
							Twitter
						</a>
						<a href="https://reddit.com" target="_blank"> Reddit </a>
					</div>
				</div>
			</div>

			<h2>💰 Where Does the Money Go?</h2>
			<div class="transparency">
				<p><strong>100% transparent:</strong></p>
				<ul>
					<li>$12/mo: Domain registration</li>
					<li>$0: Hosting (Cloudflare Pages free tier)</li>
					<li>Rest: Coffee, motivation, new tools</li>
				</ul>
				<p class="goal">
					<strong>Goal:</strong> $100/mo = we can work on this 1 day/week
					instead of freelancing
				</p>
			</div>
		</section>
	</div>
</template>

<script setup>
import { ref } from 'vue'

const showUsdt = ref(false)
const copied = ref(false)

function copyUsdt() {
	navigator.clipboard.writeText('YOUR_USDT_ADDRESS').then(() => {
		copied.value = true
		setTimeout(() => (copied.value = false), 2000)
	})
}
</script>

<style lang="scss" scoped>
@use '@/assets/styles/variables' as *;

.support-page {
	max-width: 900px;
	margin: 0 auto;
}

.intro {
	font-size: 1.5rem;
	text-align: center;
	color: var(--accent);
	font-weight: 600;
	margin-bottom: 1rem;

	@media (max-width: $mobile) {
		font-size: 1.25rem;
	}
}

.content {
	p {
		font-size: 1.1rem;
		line-height: 1.8;
		text-align: center;
	}

	h2 {
		margin-top: 3rem;
		text-align: center;
		color: var(--accent);
	}
}

.support-options {
	display: grid;
	gap: 1.5rem;
	margin-top: 2rem;

	@media (min-width: $tablet) {
		grid-template-columns: repeat(3, 1fr);
	}
}

.support-card {
	background: var(--bg-secondary);
	border: 1px solid var(--border);
	border-radius: 12px;
	padding: 2rem;
	text-align: center;

	h3 {
		margin-bottom: 0.5rem;
	}

	p {
		font-size: 0.95rem;
		margin-bottom: 1.5rem;
	}

	.buttons {
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
	}

	.btn {
		display: block;
		padding: 0.75rem 1.5rem;
	}
}

.btn-usdt {
	width: 100%;
	border-color: #26a17b;
	color: #26a17b;
	background: none;
	cursor: pointer;

	&:hover {
		background: #26a17b;
		color: #fff;
	}
}

.usdt-block {
	margin-top: 1rem;
	padding: 0.75rem 1rem;
	background: var(--bg-tertiary);
	border: 1px solid var(--border);
	border-radius: 8px;
	text-align: left;
}

.usdt-label {
	font-size: 0.8125rem;
	color: var(--text-secondary);
	margin-bottom: 0.4rem;
}

.usdt-address {
	display: flex;
	align-items: center;
	gap: 0.5rem;

	code {
		font-size: 0.8125rem;
		word-break: break-all;
		color: var(--text-primary);
	}
}

.copy-btn {
	background: none;
	border: none;
	cursor: pointer;
	font-size: 1rem;
	padding: 0.2rem 0.4rem;
	border-radius: 4px;
	flex-shrink: 0;

	&:hover {
		background: var(--bg-secondary);
	}
}

.social-share {
	display: flex;
	gap: 1rem;
	justify-content: center;

	a {
		color: var(--accent);
		font-weight: 600;
	}
}

.transparency {
	background: var(--bg-tertiary);
	border-radius: 12px;
	padding: 2rem;
	margin-top: 2rem;

	p {
		text-align: left;
	}

	ul {
		list-style: none;
		padding-left: 1rem;

		li {
			padding: 0.25rem 0;
		}
	}

	.goal {
		margin-top: 1rem;
		padding-top: 1rem;
		border-top: 1px solid var(--border);
		font-size: 1.1rem;
	}
}
</style>
