// ============================================
// DACE.OS — XP & Level System
// ============================================

/** XP necesario para un nivel: level = floor(sqrt(totalXP / 50)) */
export function levelFromXP(xp: number): number {
	return Math.floor(Math.sqrt(xp / 50));
}

/** XP mínima para alcanzar un nivel */
export function xpForLevel(level: number): number {
	return level * level * 50;
}

/** XP en el nivel actual (progreso dentro del nivel) */
export function xpInCurrentLevel(totalXP: number): number {
	const currentLevel = levelFromXP(totalXP);
	const currentLevelXP = xpForLevel(currentLevel);
	return totalXP - currentLevelXP;
}

/** XP necesaria para pasar al siguiente nivel */
export function xpToNextLevel(totalXP: number): number {
	const currentLevel = levelFromXP(totalXP);
	return xpForLevel(currentLevel + 1) - xpForLevel(currentLevel);
}

/** Porcentaje de progreso en el nivel actual (0-100) */
export function levelProgress(totalXP: number): number {
	const current = xpInCurrentLevel(totalXP);
	const needed = xpToNextLevel(totalXP);
	return needed > 0 ? Math.round((current / needed) * 100) : 0;
}

/** XP base por completar hábito */
export const XP_HABIT_BASE = 10;

/** Bonus de racha por día (max +20) */
export function streakBonus(streak: number): number {
	return Math.min(streak * 2, 20);
}

/** XP total por check-in de hábito */
export function habitCheckinXP(streak: number): number {
	return XP_HABIT_BASE + streakBonus(streak);
}

/** XP por completar meta semanal */
export const XP_WEEKLY_GOAL = 50;

/** XP por subir nota/media */
export const XP_NOTE = 5;

/** XP por sesión de Pomodoro */
export const XP_POMODORO = 15;
