<script setup>
import { t } from 'ttag'

const telLabel = t`Telephone`
</script>

<template>
  <div class="mx-auto w-full max-w-xl rounded-lg bg-white p-6">
  
    <el-descriptions>
      <el-descriptions-item :label="telLabel">(698) 2246694</el-descriptions-item>
      <el-descriptions-item label="Email">gsuntres@pm.me</el-descriptions-item>
    </el-descriptions>

  </div>
</template>
