
import apiClient from "@/lib/apiClient";
import type {
  CreateDailyLogPayload,
  CreatePeriodCyclePayload,
  PeriodTrackerSetupPayload,
  UpdatePeriodCyclePayload,
  UpdateReminderSettingsPayload,
} from "@/types/period-tracker.type";

// ============================================
// 1. SETUP PROFILE
// ============================================

export function setupPeriodTracker(
  payload: PeriodTrackerSetupPayload,
) {
  return apiClient("/api/period-tracker/setup", {
    method: "POST",
    body: payload,
  });
}

// ============================================
// 2. GET MY PROFILE
// ============================================

export function getMyPeriodTracker() {
  return apiClient("/api/period-tracker/me");
}

// ============================================
// 3. CREATE CYCLE
// ============================================

export function createPeriodCycle(
  payload: CreatePeriodCyclePayload,
) {
  return apiClient("/api/period-tracker/cycles", {
    method: "POST",
    body: payload,
  });
}

// ============================================
// 4. GET CALENDAR
// ============================================

export function getPeriodCalendar() {
  return apiClient("/api/period-tracker/calendar");
}

// ============================================
// 5. GET HISTORY
// ============================================

export function getPeriodHistory() {
  return apiClient("/api/period-tracker/history");
}

// ============================================
// 6. UPDATE CYCLE
// ============================================

export function updatePeriodCycle(
  cycleId: string,
  payload: UpdatePeriodCyclePayload,
) {
  return apiClient(`/api/period-tracker/${cycleId}`, {
    method: "PATCH",
    body: payload,
  });
}

// ============================================
// 7. CREATE DAILY LOG
// ============================================

export function createDailyLog(
  payload: CreateDailyLogPayload,
) {
  return apiClient("/api/period-tracker/daily-log", {
    method: "POST",
    body: payload,
  });
}

// ============================================
// 8. GET DAILY LOGS
// ============================================

export function getDailyLogs() {
  return apiClient("/api/period-tracker/daily-log");
}

// ============================================
// 9. GET INSIGHTS
// ============================================

export function getPeriodInsights() {
  return apiClient("/api/period-tracker/insights");
}

// ============================================
// 10. GET CYCLE INTELLIGENCE
// ============================================

export function getCycleIntelligence() {
  return apiClient("/api/period-tracker/intelligence");
}

// ============================================
// 11. GET REMINDERS
// ============================================

export function getPeriodReminders() {
  return apiClient("/api/period-tracker/reminders");
}

// ============================================
// 12. UPDATE REMINDER SETTINGS
// ============================================

export function updateReminderSettings(
  payload: UpdateReminderSettingsPayload,
) {
  return apiClient("/api/period-tracker/settings", {
    method: "PATCH",
    body: payload,
  });
}

// ============================================
// 13. MARK REMINDER AS READ
// ============================================

export function markReminderAsRead(reminderId: string) {
  return apiClient(
    `/api/period-tracker/reminders/${reminderId}/read`,
    {
      method: "PATCH",
    },
  );
}
