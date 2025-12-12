<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import api from '@/plugins/axios'

const requests = ref([])
let interval = null

// Fetch service requests from Laravel backend
const fetchRequests = async () => {
  try {
    console.log("📥 Fetching service requests from Laravel...")
    const res = await api.get('/service-requests')
    
    // If your response is paginated:
    requests.value = res.data.data ?? res.data  

    console.log("✅ Updated requests:", requests.value)
  } catch (err) {
    console.error("❌ Failed to fetch requests:", err)
  }
}

onMounted(() => {
  // initial fetch
  fetchRequests()

  // Automatically refresh every 5 seconds
  interval = setInterval(fetchRequests, 5000)
})

onUnmounted(() => {
  clearInterval(interval)
})
</script>
<template>
  <v-container>
    <v-card v-if="requests.length">
      <v-card-title>📥 Service Requests</v-card-title>

      <v-list>
        <v-list-item v-for="req in requests" :key="req.service_request_id">
          <v-icon class="mr-2">mdi-account-question</v-icon>

          <v-list-item-content>
            <v-list-item-title>
              {{ req.student?.name || req.student?.email || "Unknown Student" }}
            </v-list-item-title>

            <v-list-item-subtitle>
              {{ req.title }} — {{ req.details }}
            </v-list-item-subtitle>
          </v-list-item-content>
        </v-list-item>
      </v-list>
    </v-card>

    <v-alert v-else type="info" class="mt-4">
      No service requests yet.
    </v-alert>
  </v-container>
</template>
