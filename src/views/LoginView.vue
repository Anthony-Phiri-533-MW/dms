<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('sarah@example.org')
const password = ref('password')
const error = ref('')
const loading = ref(false)

function handleLogin(): void {
  error.value = ''
  loading.value = true

  setTimeout(() => {
    const success = authStore.login(email.value, password.value)
    if (success) {
      router.push('/')
    } else {
      error.value = 'Invalid email address. Try one of the demo accounts below.'
    }
    loading.value = false
  }, 400)
}

function fillDemo(emailAddr: string): void {
  email.value = emailAddr
  password.value = 'password'
  error.value = ''
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-brand">
        <div class="login-logo">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6" />
            <path d="M12 18v-6" />
            <path d="m9 15 3-3 3 3" />
          </svg>
        </div>
        <h1 class="login-title">Dokflow</h1>
        <p class="login-subtitle">Sign in to your document workspace</p>
      </div>

      <form class="login-form" @submit.prevent="handleLogin">
        <div class="form-group">
          <label class="form-label" for="email">Email address</label>
          <input
            id="email"
            v-model="email"
            type="email"
            class="form-input"
            placeholder="you@example.org"
            required
          />
        </div>

        <div class="form-group">
          <label class="form-label" for="password">Password</label>
          <input
            id="password"
            v-model="password"
            type="password"
            class="form-input"
            placeholder="Enter your password"
            required
          />
        </div>

        <p v-if="error" class="login-error">{{ error }}</p>

        <button type="submit" class="btn btn-primary btn-lg login-submit" :disabled="loading">
          {{ loading ? 'Signing in...' : 'Sign in' }}
        </button>
      </form>

      <div class="login-demo">
        <p class="login-demo-title">Demo accounts</p>
        <div class="login-demo-accounts">
          <button class="login-demo-btn" @click="fillDemo('sarah@example.org')">
            <span class="login-demo-avatar" style="background: #0d9488">SC</span>
            <span>
              <span class="login-demo-name">Sarah Chen</span>
              <span class="login-demo-role">Admin</span>
            </span>
          </button>
          <button class="login-demo-btn" @click="fillDemo('james@example.org')">
            <span class="login-demo-avatar" style="background: #2563eb">JO</span>
            <span>
              <span class="login-demo-name">James Okafor</span>
              <span class="login-demo-role">Editor</span>
            </span>
          </button>
          <button class="login-demo-btn" @click="fillDemo('maria@example.org')">
            <span class="login-demo-avatar" style="background: #7c3aed">MS</span>
            <span>
              <span class="login-demo-name">Maria Santos</span>
              <span class="login-demo-role">Viewer</span>
            </span>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--c-background);
  padding: 24px;
}

.login-card {
  width: 100%;
  max-width: 400px;
}

.login-brand {
  text-align: center;
  margin-bottom: 32px;
}

.login-logo {
  width: 52px;
  height: 52px;
  background: var(--c-accent);
  color: white;
  border-radius: var(--r-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
}

.login-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--c-text);
}

.login-subtitle {
  font-size: 0.9rem;
  color: var(--c-text-secondary);
  margin-top: 4px;
}

.login-form {
  background: var(--c-surface);
  border: 1px solid var(--c-border);
  border-radius: var(--r-lg);
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.login-error {
  font-size: 0.85rem;
  color: var(--c-danger);
  background: var(--c-danger-light);
  padding: 8px 12px;
  border-radius: var(--r-sm);
}

.login-submit {
  width: 100%;
}

.login-demo {
  margin-top: 24px;
}

.login-demo-title {
  font-size: 0.8rem;
  font-weight: 500;
  color: var(--c-text-tertiary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
  text-align: center;
}

.login-demo-accounts {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.login-demo-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: var(--r-md);
  transition: background var(--transition);
  text-align: left;
  width: 100%;
}

.login-demo-btn:hover {
  background: var(--c-surface);
}

.login-demo-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 600;
  flex-shrink: 0;
}

.login-demo-name {
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--c-text);
  display: block;
  line-height: 1.2;
}

.login-demo-role {
  font-size: 0.78rem;
  color: var(--c-text-tertiary);
  display: block;
}
</style>
