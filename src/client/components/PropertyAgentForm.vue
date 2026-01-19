<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { PropertyAgent, CreatePropertyAgentDto } from '../types'

const props = defineProps<{
  agent?: PropertyAgent | null
}>()

const emit = defineEmits<{
    submit: [data: CreatePropertyAgentDto]
    cancel: []
}>()

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const mobileNumber = ref('')
const errors = ref<string[]>([])

const isEditMode = computed(() => !!props.agent)
const formTitle = computed(() => isEditMode.value ? 'Update Property Agent' : 'Create Property Agent')
const submitButtonText = computed(() => isEditMode.value ? 'Update Agent' : 'Create Agent')

watch(() => props.agent, (newAgent) => {
    if (newAgent) {
        firstName.value = newAgent.firstName
        lastName.value = newAgent.lastName
        email.value = newAgent.email
        mobileNumber.value = newAgent.mobileNumber
    } else {
        resetForm()
    }
}, { immediate: true })

function resetForm() {
    firstName.value = ''
    lastName.value = ''
    email.value = ''
    mobileNumber.value = ''
    errors.value = []
}

function validateForm(): boolean {
    errors.value = []

    if (!firstName.value.trim()) errors.push('First name is required')
    if (!lastName.value.trim()) errors.push('Last name is required')
    if (!email.value.trim()) {
        errors.value.push('Email is required')
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        errors.value.push('Email format is invalid')
    }
    if (!mobileNumber.value.trim()) errors.value.push('Mobile number is required')

    return errors.value.length === 0
}

function handleSubmit() {
    if (!validateForm()) return

    emit('submit', {
        firstName: firstName.value.trim(),
        lastName: lastName.value.trim(),
        email: email.value.trim(),
        mobileNumber: mobileNumber.value.trim()
    })
}

function handleCancel() {
    resetForm()
    emit('cancel')
}

defineExpose({ resetForm })
</script>

<template>
    <div class="form-container">
        <h2>{{ formTitle }}</h2>

        <div v-if="errors.length > 0" class="error-box">
            <ul>
                <li v-for="error in errors" :key="error">{{ error }}</li>
            </ul>
        </div>

        <form @submit.prevent="handleSubmit">
            <div class="form-group">
                <label for="firstName">First Name *</label>
                <input id="firstName" v-model="firstName" type="text" placeholder="Enter first name" />
            </div>

            <div class="form-group">
                <label for="lastName">Last Name *</label>
                <input id="lastName" v-model="lastName" type="text" placeholder="Enter last name" />
            </div>

            <div class="form-group">
                <label for="email">Email *</label>
                <input id="email" v-model="email" type="email" placeholder="Enter email address" />
            </div>

            <div class="form-group">
                <label for="mobileNumber">Mobile Number *</label>
                <input id="mobileNumber" v-model="mobileNumber" type="text" placeholder="Enter mobile number" />
            </div>

            <div class="form-actions">
                <button type="submit" class="btn btn-primary">{{ submitButtonText }}</button>
                <button type="button" class="btn btn-secondary" @click="handleCancel">Cancel</button>
            </div>
        </form>
    </div>
</template>

<style scoped>
.form-container {
    background: #ffffff;
    padding: 24px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    max-width: 500px;
}

h2 {
    margin: 0 0 20px 0;
    color: #333;
    font-size: 1.5rem;
}

.error-box {
    background: #fee2e2;
    border: 1px solid #ef4444;
    border-radius: 4px;
    padding: 12px;
    margin-bottom: 16px;
}

.error-box ul {
    margin: 0;
    padding-left: 20px;
    color: #dc2626;
}

.form-group {
    margin-bottom: 16px;
}

.form-group label {
    display: block;
    margin-bottom: 6px;
    font-weight: 500;
    color: #374151;
}

.form-group input {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #d1d5db;
    border-radius: 4px;
    font-size: 1rem;
    box-sizing: border-box;
}

.form-group input:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-actions {
    display: flex;
    gap: 12px;
    margin-top: 24px;
}

.btn {
    padding: 10px 20px;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
}

.btn-primary {
    background: #3b82f6;
    color: white;
}

.btn-primary:hover {
    background: #2563eb;
}

.btn-secondary {
    background: #6b7280;
    color: white;
}

.btn-secondary:hover {
    background: #4b5563;
}
</style>
