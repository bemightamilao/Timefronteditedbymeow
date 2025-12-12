<template>
  <div>
    <h2 class="text-h5 font-weight-bold mb-4">Attendance Monitoring</h2>

    <v-card elevation="3" class="pa-6">
      <!-- Date Picker -->
      <v-row align="center" class="mb-6">
        <v-col cols="12" md="4">
          <v-menu
            v-model="menu"
            :close-on-content-click="false"
            transition="scale-transition"
            offset-y
          >
            <template #activator="{ props }">
              <v-text-field
                v-model="selectedDate"
                label="Select Date"
                prepend-icon="mdi-calendar"
                readonly
                v-bind="props"
              />
            </template>
            <v-date-picker
              v-model="selectedDate"
              @update:model-value="menu = false"
            />
          </v-menu>
        </v-col>
      </v-row>
<!-- Sticky Column Signage -->
<v-row class="sticky-header mb-2 font-weight-bold grey--text text--darken-2 text-center">
  <v-col cols="2" class="text-center">College ID</v-col>
  <v-col cols="3" class="text-center">Name</v-col>
  <v-col cols="2" class="text-center">Course</v-col>
  <v-col cols="2" class="text-center">Date</v-col>
  <v-col cols="3" class="text-center">Status</v-col>
</v-row>


      <!-- Attendance Table -->
      <v-data-table
        :headers="headers"
        :items="filteredRecords"
        dense
        class="elevation-1"
        item-class="text-center"
        :items-per-page="10"
      >
        <!-- Status Chip -->
        <template #item.status="{ item }">
          <v-chip
            :color="statusColor(item.status)"
            dark
            class="mx-auto"
            style="min-width: 70px"
          >
            {{ item.status }}
          </v-chip>
        </template>

        <!-- No Data Message -->
        <template #no-data>
          <v-alert type="info" border="start" color="blue lighten-4">
            No attendance records found for {{ selectedDate }}.
          </v-alert>
        </template>
      </v-data-table>
    </v-card>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// Date picker state
const menu = ref(false);
const selectedDate = ref(new Date().toISOString().substring(0, 10));

// Table headers with centered alignment
const headers = [
  { text: "College ID", value: "college_id", align: "center" },
  { text: "Name", value: "name", align: "center" },
  { text: "Course", value: "course", align: "center" },
  { text: "Date", value: "date", align: "center" },
  { text: "Status", value: "status", align: "center" },
];
// Attendance records with fixed dates for demo
const records = ref([
  { college_id: "2023-00123", name: "Juan Dela Cruz", course: "BSIT", date: "2025-12-11", status: "Present" },
  { college_id: "2023-00124", name: "Maria Santos", course: "BSCS", date: "2025-12-10", status: "Absent" },
  { college_id: "2023-00125", name: "Benito Garcia", course: "BSCS", date: "2025-12-11", status: "Absent" },
  { college_id: "2023-00126", name: "Pedro Reyes", course: "BSIT", date: "2025-12-09", status: "Late" },
  { college_id: "2023-00127", name: "Bemight Amilao", course: "BSCS", date: "2025-12-10", status: "Absent" },
  { college_id: "2023-00128", name: "Charles Cruz", course: "BSCS", date: "2025-12-09", status: "Present" },
  { college_id: "2023-00130", name: "Maria Clara", course: "BSCS", date: "2025-12-09", status: "Absent" },
  { college_id: "2023-00132", name: "Evander Jay Lopez", course: "BSIT", date: "2025-12-09", status: "Late" },
  { college_id: "2023-00134", name: "Ruby Flores", course: "BSCS", date: "2025-12-08", status: "Absent" },
  { college_id: "2023-00136", name: "Gerard Cruz", course: "BSCS", date: "2025-12-08", status: "Absent" },
  { college_id: "2023-00138", name: "Leo Torres", course: "BSCS", date: "2025-12-08", status: "Present" },
  { college_id: "2023-00140", name: "Brian Mendoza", course: "BSCS", date: "2025-12-08", status: "Present" },
  { college_id: "2023-00141", name: "Angela Rivera", course: "BSIT", date: "2025-12-08", status: "Present" },
  { college_id: "2023-00142", name: "Mark Villanueva", course: "BSCS", date: "2025-12-08", status: "Absent" },
  { college_id: "2023-00143", name: "Samantha Cruz", course: "BSIT", date: "2025-12-13", status: "Late" },
  { college_id: "2023-00144", name: "John Paul Santos", course: "BSCS", date: "2025-12-13", status: "Present" },
  { college_id: "2023-00145", name: "Lara Mendoza", course: "BSIT", date: "2025-12-13", status: "Absent" },
  { college_id: "2023-00146", name: "Kevin Garcia", course: "BSCS", date: "2025-12-09", status: "Late" },
  { college_id: "2023-00147", name: "Nicole Torres", course: "BSIT", date: "2025-12-11", status: "Present" },
  { college_id: "2023-00148", name: "James Dela Cruz", course: "BSCS", date: "2025-12-11", status: "Absent" },
  { college_id: "2023-00149", name: "Alyssa Ramos", course: "BSIT", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00150", name: "Patrick Lim", course: "BSCS", date: "2025-12-12", status: "Absent" },
  { college_id: "2023-00151", name: "Catherine Reyes", course: "BSIT", date: "2025-12-11", status: "Late" },
  { college_id: "2023-00152", name: "Daniel Cruz", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00153", name: "Isabella Santos", course: "BSIT", date: "2025-12-10", status: "Absent" },
  { college_id: "2023-00154", name: "Joshua Rivera", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00155", name: "Michelle Flores", course: "BSIT", date: "2025-12-11", status: "Late" },
  { college_id: "2023-00156", name: "Adrian Torres", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00157", name: "Grace Villanueva", course: "BSIT", date: "2025-12-10", status: "Absent" },
  { college_id: "2023-00158", name: "Rafael Mendoza", course: "BSCS", date: "2025-12-11", status: "Late" },
  { college_id: "2023-00159", name: "Sophia Garcia", course: "BSIT", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00160", name: "Anthony Dela Cruz", course: "BSCS", date: "2025-12-12", status: "Absent" },
  { college_id: "2023-00161", name: "Hannah Rivera", course: "BSIT", date: "2025-12-11", status: "Late" },
  { college_id: "2023-00162", name: "Miguel Santos", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00163", name: "Olivia Torres", course: "BSIT", date: "2025-12-11", status: "Absent" },
  { college_id: "2023-00164", name: "Ethan Mendoza", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00165", name: "Ella Garcia", course: "BSIT", date: "2025-12-12", status: "Late" },
  { college_id: "2023-00166", name: "Ryan Cruz", course: "BSCS", date: "2025-12-11", status: "Present" },
  { college_id: "2023-00167", name: "Victoria Santos", course: "BSIT", date: "2025-12-12", status: "Absent" },
  { college_id: "2023-00168", name: "Brandon Flores", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00169", name: "Camille Rivera", course: "BSIT", date: "2025-12-10", status: "Late" },
  { college_id: "2023-00170", name: "Daniela Lim", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00171", name: "Kevin Mendoza", course: "BSIT", date: "2025-12-11", status: "Absent" },
  { college_id: "2023-00172", name: "Julia Torres", course: "BSCS", date: "2025-12-12", status: "Late" },
  { college_id: "2023-00173", name: "Leonardo Garcia", course: "BSIT", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00174", name: "Marianne Dela Cruz", course: "BSCS", date: "2025-12-11", status: "Absent" },
  { college_id: "2023-00175", name: "Patrick Santos", course: "BSIT", date: "2025-12-12", status: "Late" },
  { college_id: "2023-00176", name: "Sophia Villanueva", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00177", name: "Adrian Lim", course: "BSIT", date: "2025-12-12", status: "Absent" },
  { college_id: "2023-00178", name: "Isabel Mendoza", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00179", name: "Miguel Rivera", course: "BSIT", date: "2025-12-12", status: "Late" },
  { college_id: "2023-00180", name: "Carla Santos", course: "BSCS", date: "2025-12-11", status: "Present" },
  { college_id: "2023-00181", name: "Nathan Torres", course: "BSIT", date: "2025-12-12", status: "Absent" },
  { college_id: "2023-00182", name: "Elena Garcia", course: "BSCS", date: "2025-12-12", status: "Present" },
  { college_id: "2023-00183", name: "Joshua Lim", course: "BSIT", date: "2025-12-12", status: "Late" }
]);

// Helper function to format date as YYYY-MM-DD
function formatDate(date) {
  return new Date(date).toISOString().substring(0, 10);
}

// Computed property to filter by selectedDate
const filteredRecords = computed(() =>
  records.value.filter(r => formatDate(r.date) === formatDate(selectedDate.value))
);


// Function to color status chips
function statusColor(status) {
  return {
    Present: "green",
    Absent: "red",
    Late: "orange"
  }[status] || "grey";
}
</script>

<style scoped>
/* Add card shadow and spacing */
.v-card {
  border-radius: 12px;
}

/* Sticky table header */
.v-data-table thead th {
  position: sticky;
  top: 0;
  background-color: #1976d2; /* blue background */
  color: white;               /* text visible */
  font-weight: bold;
  text-align: center;
  z-index: 1;
  padding: 12px 8px;
}
.table-container {
  max-height: 400px; /* set the max height for scroll */
  overflow-y: auto;
}


/* Chip font size & padding */
.v-chip {
  font-weight: 600;
  font-size: 0.85rem;
  padding: 0 10px;
}
</style>
