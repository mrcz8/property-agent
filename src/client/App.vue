<script setup lang="ts">
import { ref, onMounted } from 'vue'
import PropertyAgentForm from './components/PropertyAgentForm.vue'
import { getAllAgents, createAgent, updateAgent, deleteAgent } from './services/api'
import type { PropertyAgent, CreatePropertyAgentDto } from './types'

const agents = ref<PropertyAgent[]>([])
const selectedAgent = ref<PropertyAgent | null>(null)
const isLoading = ref(false)
const message = ref<{ type: 'success' | 'error'; text: string } | null>(null)
const formRef = ref<InstanceType<typeof PropertyAgentForm> | null>(null)

async function fetchAgents() {
    isLoading.value = true
    try {
        const response = await getAllAgents()
        if (response.success && response.data) {
        agents.value = response.data
        }
    } catch {
        showMessage('error', 'Failed to fetch agents')
    } finally {
        isLoading.value = false
    }
}

async function handleSubmit(data: CreatePropertyAgentDto) {
    isLoading.value = true
    try {
        if (selectedAgent.value) {
            const response = await updateAgent(selectedAgent.value.id, data)
            if (response.success) {
                showMessage('success', 'Agent updated successfully')
                selectedAgent.value = null
                formRef.value?.resetForm()
                await fetchAgents()
            } else {
                showMessage('error', response.message || 'Failed to update agent')
            }
        } else {
            const response = await createAgent(data)
            if (response.success) {
                showMessage('success', 'Agent created successfully')
                formRef.value?.resetForm()
                await fetchAgents()
            } else {
                showMessage('error', response.errors?.join(', ') || response.message || 'Failed to create agent')
            }
        }
    } catch {
        showMessage('error', 'An error occurred')
    } finally {
        isLoading.value = false
    }
}

function handleEdit(agent: PropertyAgent) {
    selectedAgent.value = agent
}

function handleCancel() {
    selectedAgent.value = null
}

async function handleDelete(agent: PropertyAgent) {
    if (!confirm(`Are you sure you want to delete ${agent.firstName} ${agent.lastName}?`)) return

    isLoading.value = true
    try {
        const response = await deleteAgent(agent.id)
        if (response.success) {
            showMessage('success', 'Agent deleted successfully')
            if (selectedAgent.value?.id === agent.id) selectedAgent.value = null
            await fetchAgents()
        } else {
            showMessage('error', response.message || 'Failed to delete agent')
        }
    } catch {
        showMessage('error', 'Failed to delete agent')
    } finally {
        isLoading.value = false
    }
}

function showMessage(type: 'success' | 'error', text: string) {
    message.value = { type, text }
    setTimeout(() => { message.value = null }, 3000)
}

function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString()
}

onMounted(fetchAgents)
</script>

<template>
    <div class="app">
        <header>
        <h1>Property Agent Management</h1>
        </header>

        <main>
            <div v-if="message" :class="['message', message.type]">
                {{ message.text }}
            </div>

            <div class="content">
                <div class="form-section">
                    <PropertyAgentForm
                        ref="formRef"
                        :agent="selectedAgent"
                        @submit="handleSubmit"
                        @cancel="handleCancel"
                    />
                </div>

                <div class="list-section">
                    <h2>Property Agents</h2>

                    <div v-if="isLoading" class="loading">Loading...</div>

                    <div v-else-if="agents.length === 0" class="empty-state">
                        No property agents found. Create one using the form.
                    </div>

                    <div v-else class="agent-list">
                        <div
                        v-for="agent in agents"
                        :key="agent.id"
                        :class="['agent-card', { selected: selectedAgent?.id === agent.id }]"
                        >
                            <div class="agent-info">
                                <h3>{{ agent.firstName }} {{ agent.lastName }}</h3>
                                <p><strong>Email:</strong> {{ agent.email }}</p>
                                <p><strong>Mobile:</strong> {{ agent.mobileNumber }}</p>
                                <p class="timestamps">
                                <small>Created: {{ formatDate(agent.createdAt) }}</small><br />
                                <small>Updated: {{ formatDate(agent.updatedAt) }}</small>
                                </p>
                            </div>
                            <div class="agent-actions">
                                <button class="btn btn-edit" @click="handleEdit(agent)">Edit</button>
                                <button class="btn btn-delete" @click="handleDelete(agent)">Delete</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    </div>
</template>

<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: #f3f4f6;
    min-height: 100vh;
}

.app {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
}

header {
    text-align: center;
    margin-bottom: 30px;
}

header h1 {
    color: #1f2937;
    font-size: 2rem;
}

.message {
    padding: 12px 20px;
    border-radius: 4px;
    margin-bottom: 20px;
    text-align: center;
}

.message.success {
    background: #d1fae5;
    color: #065f46;
    border: 1px solid #10b981;
}

.message.error {
    background: #fee2e2;
    color: #991b1b;
    border: 1px solid #ef4444;
}

.content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
}

@media (max-width: 768px) {
    .content {
        grid-template-columns: 1fr;
    }
}

.list-section h2 {
    margin-bottom: 16px;
    color: #333;
}

.loading, .empty-state {
    text-align: center;
    padding: 40px;
    color: #6b7280;
    background: #fff;
    border-radius: 8px;
}

.agent-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

.agent-card {
    background: #fff;
    padding: 16px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
}

.agent-card:hover {
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.agent-card.selected {
    border: 2px solid #3b82f6;
}

.agent-info h3 {
    color: #1f2937;
    margin-bottom: 8px;
}

.agent-info p {
    color: #4b5563;
    margin-bottom: 4px;
}

.agent-info .timestamps {
    margin-top: 8px;
    color: #9ca3af;
}

.agent-actions {
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.btn {
    padding: 8px 16px;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.875rem;
}

.btn-edit {
    background: #3b82f6;
    color: white;
}

.btn-edit:hover {
    background: #2563eb;
}

.btn-delete {
    background: #ef4444;
    color: white;
}

.btn-delete:hover {
    background: #dc2626;
}
</style>
