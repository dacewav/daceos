// ============================================
// DACE.OS — Date Utilities
// ============================================

/** Obtener fecha de hoy en formato YYYY-MM-DD */
export function today(): string {
	return formatDate(new Date());
}

/** Formatear fecha como YYYY-MM-DD */
export function formatDate(date: Date): string {
	return date.toISOString().split('T')[0];
}

/** Formatear fecha para mostrar: "11 may 2026" */
export function displayDate(dateStr: string): string {
	const d = new Date(dateStr + 'T00:00:00');
	return d.toLocaleDateString('es-MX', {
		day: 'numeric',
		month: 'short',
		year: 'numeric'
	});
}

/** Formatear hora: "2:30 PM" */
export function displayTime(date: Date): string {
	return date.toLocaleTimeString('es-MX', {
		hour: 'numeric',
		minute: '2-digit',
		hour12: true
	});
}

/** Obtener día de la semana (0=dom, 6=sáb) */
export function dayOfWeek(dateStr: string): number {
	return new Date(dateStr + 'T00:00:00').getDay();
}

/** Nombres de días cortos */
export const DAYS_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

/** Nombres de meses cortos */
export const MONTHS_SHORT = [
	'ene', 'feb', 'mar', 'abr', 'may', 'jun',
	'jul', 'ago', 'sep', 'oct', 'nov', 'dic'
];

/** Obtener fecha de hace N días */
export function daysAgo(n: number): string {
	const d = new Date();
	d.setDate(d.getDate() - n);
	return formatDate(d);
}

/** Diferencia en días entre dos fechas */
export function daysBetween(a: string, b: string): number {
	const dateA = new Date(a + 'T00:00:00');
	const dateB = new Date(b + 'T00:00:00');
	return Math.round((dateB.getTime() - dateA.getTime()) / (1000 * 60 * 60 * 24));
}
