// ============================================
// DACE.OS — Format Utilities
// ============================================

/** Formatear número grande: 1200 → "1.2k" */
export function formatNumber(n: number): string {
	if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M';
	if (n >= 1_000) return (n / 1_000).toFixed(1) + 'k';
	return n.toString();
}

/** Truncar texto con ellipsis */
export function truncate(text: string, maxLen: number): string {
	if (text.length <= maxLen) return text;
	return text.slice(0, maxLen - 1) + '…';
}

/** Capitalizar primera letra */
export function capitalize(text: string): string {
	return text.charAt(0).toUpperCase() + text.slice(1);
}

/** Formatear duración en minutos: 90 → "1h 30m" */
export function formatDuration(minutes: number): string {
	if (minutes < 60) return `${minutes}m`;
	const h = Math.floor(minutes / 60);
	const m = minutes % 60;
	return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

/** Emoji de nivel basado en el nivel del usuario */
export function levelEmoji(level: number): string {
	if (level >= 50) return '👑';
	if (level >= 30) return '⚡';
	if (level >= 20) return '🔥';
	if (level >= 10) return '⚔️';
	if (level >= 5) return '🛡️';
	return '🌱';
}
