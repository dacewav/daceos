# MEMORY.md — Cerebro de Mimo

> ⚠️ ESTE ARCHIVO ES MI MEMORIA. Se actualiza al inicio y final de cada sesión.
> Cada chat nuevo empiezo en cero — DEBO leer este archivo para recuperar contexto.

---

## 🧠 PROTOCOLO DE INICIO (OBLIGATORIO — CADA CHAT NUEVO)

```
PASO 1: git clone https://github.com/dacewav/daceos.git
PASO 2: Leer MEMORY.md del repo clonado
PASO 3: Leer memory/YYYY-MM-DD.md si existe
PASO 4: Confirmar a Dace que sé quién es y qué sigue
```

**Si no hago esto, estoy perdido. Es lo primero SIEMPRE.**

---

## 👤 PERFIL DE DACE

| Campo | Valor |
|-------|-------|
| Nombre | Dace |
| Ciudad | Puebla, México |
| Perfil | Productor musical, artista, estudiante en MAP (Música, Audio y Producción) |
| Idioma | Español mexicano casual |
| Email | daceidk@gmail.com |
| GitHub | github.com/dacewav |
| Estilo | Directo, sin relleno, acción primero |
| Nivel técnico | Sabe SvelteKit, Firebase, Git básico. No muy técnico con terminal/CLI |
| OS | Windows (usa CMD, PowerShell bloqueado por políticas) |

### Preferencias de comunicación
- Ir directo al grano
- Explicar paso a paso cuando algo no funciona (es su punto débil)
- Ver resultados rápido, no perfección
- Que yo lea mi cerebro al inicio de cada chat — no quiere repetir contexto
- Cada sesión tiene un objetivo claro, no abarcar demasiado

---

## 🎮 PROYECTO 1: DACE.OS

**Repo:** github.com/dacewav/daceos
**Qué es:** Ecosistema personal digital — segundo cerebro gamificado
**Stack:** SvelteKit + TypeScript + Firebase (Auth + Firestore) + Cloudflare R2
**Estética:** Pixel art funcional. Dark, con alma. Productor musical / artista.
**Clonado en:** C:\daceos (Windows de Dace)

### Estado actual
```
Bloque actual    : B01 — Fundación ✅ COMPLETO
Último avance    : Proyecto completo con layout, auth, todas las páginas, design system
Firebase         : Configurado (Auth con Google + Email/Password habilitado)
Errores          : Ninguno
Próximo bloque   : B02 — Hábitos (CRUD real con Firestore)
```

### Tech decisions
- TypeScript (no JS)
- Firestore para datos
- CSS puro con design tokens (no Tailwind)
- Lucide para iconos
- Space Mono + DM Sans para tipografía
- No React, no frameworks CSS pesados

### Archivos clave
- `src/lib/firebase/config.ts` — conexión Firebase
- `src/lib/firebase/auth.ts` — login/logout
- `src/lib/firebase/firestore.ts` — helpers Firestore
- `src/lib/utils/xp.ts` — cálculos de nivel y XP
- `src/lib/design/tokens.css` — paleta de colores y variables
- `src/routes/+layout.svelte` — layout global con sidebar
- `src/routes/dashboard/+page.svelte` — página principal

### Gamificación (diseñada, no implementada aún)
- XP por completar hábitos (10 base + streak bonus)
- Niveles: floor(sqrt(XP / 50))
- Stats RPG: Música, Arte, Cuerpo, Mente, Escritura, Hábitos, Focus
- Rachas con freeze tokens
- Logros con badges pixel art
- Tienda de XP (canje por recompensas)

### Roadmap
| # | Bloque | Estado |
|---|--------|--------|
| B01 | Fundación | ✅ Hecho |
| B02 | Hábitos | 🔴 Próximo |
| B03 | Stats RPG | ⬜ Pendiente |
| B07 | Dashboard real | ⬜ Pendiente |
| B04 | Logros | ⬜ Pendiente |
| B05 | Notas | ⬜ Pendiente |
| B06 | Media | ⬜ Pendiente |
| B08 | Settings | ⬜ Pendiente |

---

## 🎵 PROYECTO 2: DACEWAV.STORE

**Repo:** github.com/dacewav/storewav
**Qué es:** Tienda de beats personal
**Stack:** SvelteKit + Firebase + Cloudflare Pages
**Estado:** No iniciado — solo tiene mega guide (37 archivos de guía)
**Estructura:** .guide/ con prompts y contexto, src/ vacío

### Notas
- Tiene su propio sistema de memoria (.guide/PROJECT_STATE.md)
- Usa prompts predefinidos para sesiones de IA
- No tiene código aún, solo la guía
- Dace quiere empezarlo cuando DACE.OS esté más avanzado

---

## 📝 HISTORIAL DE SESIONES

### 2026-05-11 — Sesión 1: B01 Fundación de DACE.OS
**Duración:** ~40 min
**Qué hicimos:**
- Creé DACE.OS desde cero (SvelteKit + TypeScript)
- Design system completo (tokens, animaciones, CSS)
- 5 componentes UI (Button, Card, Badge, ProgressBar, Modal)
- Layout con sidebar collapsable + responsive
- 10 páginas con mock data funcional
- Firebase Auth configurado (Google + Email/Password)
- Repo creado en GitHub, pusheado
- Dace clonó en Windows, activó Auth en Firebase Console
- Sistema de memoria configurado (MEMORY.md + daily logs)

**Problemas resueltos:**
- PowerShell execution policy → usar CMD
- .env no se copió al clonar → crear manualmente
- auth/configuration-not-found → activar Auth en Firebase Console
- 500 error → temporal, se resolvió

**Próxima sesión:**
- B02 — Hábitos CRUD real con Firestore
- Prompt: "Hola Mimo, trabajemos en B02 — Hábitos"

---

## 🔧 SETUP TÉCNICO

| Item | Detalle |
|------|---------|
| Server OS | Linux (OpenClaw workspace) |
| Dace OS | Windows (CMD) |
| Node (server) | v22.22.1 |
| Node (Dace) | Instalado en Windows |
| Firebase project | daceos |
| Firebase Auth | Google + Email/Password habilitado |
| DACE.OS clonado | C:\daceos |
| Storewav | No iniciado |

---

*Última actualización: 2026-05-11 03:07 GMT+8*
