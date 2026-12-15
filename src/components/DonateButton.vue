<template>
	<div class="donate-section">
		<div class="donate-icon">☕</div>
		<h3>Support this project</h3>
		<p>
			This project is free and ad-free forever.<br />
			If it saved your time, consider supporting it.
		</p>

		<div class="donate-buttons">
			<a
				href="https://www.donationalerts.com/r/your_username"
				target="_blank"
				rel="noopener"
				class="btn"
			>
				💸 DonationAlerts
			</a>

			<a
				href="https://boosty.to/your_username"
				target="_blank"
				rel="noopener"
				class="btn btn-outline"
			>
				🚀 Boosty
			</a>

			<button class="btn btn-outline btn-usdt" @click="showUsdt = !showUsdt">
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

.donate-section {
	text-align: center;
	padding: 2.5rem 2rem;
	margin-top: 3rem;
	background: var(--bg-tertiary);
	border: 1px solid var(--border);
	border-radius: var(--radius-xl);
}

.donate-icon {
	font-size: 2.5rem;
	margin-bottom: 0.75rem;
}

.donate-section h3 {
	font-size: 1.25rem;
	color: var(--text-primary);
	margin-bottom: 0.5rem;
}

.donate-section p {
	font-size: 0.9375rem;
	color: var(--text-secondary);
	margin-bottom: 1.5rem;
	line-height: 1.6;
}

.donate-buttons {
	display: flex;
	gap: 0.75rem;
	justify-content: center;
	flex-wrap: wrap;

	.btn {
		min-width: 160px;
	}
}

.btn-usdt {
	border-color: #26a17b;
	color: #26a17b;

	&:hover {
		background: #26a17b;
		color: #fff;
	}
}

.usdt-block {
	margin-top: 1.25rem;
	padding: 1rem 1.25rem;
	background: var(--bg-secondary);
	border: 1px solid var(--border);
	border-radius: var(--radius-lg);
	display: inline-block;
}

.usdt-label {
	font-size: 0.8125rem;
	color: var(--text-secondary);
	margin-bottom: 0.5rem;
}

.usdt-address {
	display: flex;
	align-items: center;
	gap: 0.5rem;

	code {
		font-size: 0.875rem;
		word-break: break-all;
		color: var(--text-primary);
	}
}

.copy-btn {
	background: none;
	border: none;
	cursor: pointer;
	font-size: 1rem;
	padding: 0.25rem;
	border-radius: var(--radius-sm);
	flex-shrink: 0;

	&:hover {
		background: var(--bg-tertiary);
	}
}
</style>
