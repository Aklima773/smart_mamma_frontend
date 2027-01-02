
/**
 * Smart Mamma - Period Tracker
 * Request payload types
 *
 * Dates use YYYY-MM-DD format.
 */

export type DateString = string;

// ============================================
// 1. PERIOD TRACKER SETUP
// ============================================

export interface PeriodTrackerSetupPayload {
  startDate: DateString;
  endDate: DateString;
  ageAtSetup: number;
  averageCycleLength?: number;
  averagePeriodLength?: number;
  reminderEnabled: boolean;
  emailReminderEnabled: boolean;
}

// ============================================
// 2. CREATE / UPDATE CYCLE
// ============================================

export interface CreatePeriodCyclePayload {
  startDate: DateString;
  endDate: DateString;
  isUnusual?: boolean;
  notes?: string;
}

export type UpdatePeriodCyclePayload =
  Partial<CreatePeriodCyclePayload>;

// ============================================
// 3. DAILY LOG
// ============================================

export type BleedingLevel =
  | "NONE"
  | "LIGHT"
  | "MEDIUM"
  | "HEAVY";

export type BleedingColor =
  | "PINK"
  | "RED"
  | "DARK_RED"
  | "BROWN";

export type EnergyLevel =
  | "LOW"
  | "MEDIUM"
  | "HIGH";

export type SleepQuality =
  | "POOR"
  | "FAIR"
  | "GOOD"
  | "EXCELLENT";

export interface CreateDailyLogPayload {
  logDate: DateString;
  bleeding: BleedingLevel;
  bleedingColor?: BleedingColor;
  moods?: string[];
  symptoms?: string[];
  energyLevel?: EnergyLevel;
  sleepQuality?: SleepQuality;
  notes?: string;
}

// ============================================
// 4. REMINDER SETTINGS
// ============================================

export interface UpdateReminderSettingsPayload {
  reminderEnabled: boolean;
  emailReminderEnabled: boolean;
}

// ============================================
// 5. REPORT
// ============================================

/**
 * Report request and response types will be added
 * after confirming the backend report validation
 * and response structure.
 */
