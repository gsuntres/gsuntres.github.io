<template>
  <div class="mx-auto w-full max-w-xl rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
    
    <el-alert v-if="status" :title="status" type="error" class="mb-4" />

    <form @submit.prevent="submit">
      <el-form-item :label="emailLabel">
        <el-input
          v-model="form.email"
          type="email"
          autocomplete="email"
          required
        />
      </el-form-item>

      <el-form-item :label="messageLabel">
        <el-input
          v-model="form.message"
          type="textarea"
          :rows="5"
          required
        />
      </el-form-item>

      <el-button type="primary" native-type="submit" :loading="sending">
        {{ sendLabel }}
      </el-button>
    </form>
  </div>
</template>

<script setup>
import { t } from 'ttag'
import { reactive, ref } from 'vue'
import { createEmailValidator } from 'mailrules'

const emailLabel = t`Business Email`
const messageLabel = t`Message`
const sendLabel = t`Send`

const form = reactive({ email: '', message: '' })
const sending = ref(false)
const status = ref('')

const emailValidator = createEmailValidator({
  freeProviders: { action: 'block' },
})

async function submit() {
  sending.value = true
  status.value = ''
  status.error = false

  const result = emailValidator.check(form.email)

  if (!result.valid) {
    sending.value = false
    status.value = t`Please use a work email address.`
    return
  }

  try {
    const response = await fetch('https://formspree.io/f/xyewaayg', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(form),
    })

    if (!response.ok) throw new Error('Submission failed')

    status.value = t`Thanks! Message was sent.`
    form.email = ''
    form.message = ''
  } catch {
    status.value = t`Sorry, the message could not be sent. Please try again.`
  } finally {
    sending.value = false
  }
}
</script>