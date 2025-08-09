/**
 * HabitGrid - Modern Dark Theme Color Palette
 * Designed for a sleek, modern habit tracking experience
 */

// Primary brand colors
const brandPrimary = '#6366F1'; // Indigo - modern, tech-forward
const brandSecondary = '#8B5CF6'; // Purple - creative, engaging
const brandAccent = '#10B981'; // Emerald - success, completion

// Dark theme optimized colors
const darkBackground = '#1A1A1A'; // Dark background
const darkSurface = '#2A2A2A'; // Surface elements
const darkCard = '#3A3A3A'; // Card backgrounds - slightly lighter
const darkBorder = '#555555'; // Borders - more visible

// Text colors
const textPrimary = '#FFFFFF'; // White text
const textSecondary = '#CCCCCC'; // Light gray
const textMuted = '#999999'; // Muted gray

// Status colors
const successColor = '#22C55E'; // Green for completed habits
const warningColor = '#F59E0B'; // Amber for warnings
const errorColor = '#EF4444'; // Red for errors/deletion

export const Colors = {
  light: {
    text: '#1E293B',
    background: '#F8FAFC',
    tint: brandPrimary,
    icon: '#64748B',
    tabIconDefault: '#94A3B8',
    tabIconSelected: brandPrimary,
    surface: '#FFFFFF',
    card: '#FFFFFF',
    border: '#E2E8F0',
    success: successColor,
    warning: warningColor,
    error: errorColor,
    accent: brandAccent,
    secondary: brandSecondary,
  },
  dark: {
    text: textPrimary,
    background: darkBackground,
    tint: brandPrimary,
    icon: textSecondary,
    tabIconDefault: textMuted,
    tabIconSelected: brandPrimary,
    surface: darkSurface,
    card: darkCard,
    border: darkBorder,
    success: successColor,
    warning: warningColor,
    error: errorColor,
    accent: brandAccent,
    secondary: brandSecondary,
  },
};

// GitHub-style grass colors for habit grid
export const GrassColors = {
  none: '#161B22', // No activity - dark
  level1: '#0E4429', // Light activity
  level2: '#006D32', // Medium activity
  level3: '#26A641', // High activity
  level4: '#39D353', // Very high activity
};
