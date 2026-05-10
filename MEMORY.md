# MEMORY.md — Cerebro de Dace

> Este archivo se actualiza automáticamente al inicio y final de cada sesión.
> Aquí vive el contexto persistente de Dace y su ecosistema.

---

## ⚠️ PROTOCOLO DE INICIO (OBLIGATORIO EN CADA CHAT NUEVO)

> Cada chat empiezo en cero. NO tengo memoria del chat anterior.
> Para recuperar contexto, debo hacer esto AL INICIO de cada sesión:

```
1. git clone https://github.com/dacewav/daceos.git (o leer MEMORY.md del repo)
2. Leer MEMORY.md → saber quién es Dace y dónde quedamos
3. Leer memory/YYYY-MM-DD.md → saber qué se hizo en la sesión anterior
4. Confirmar a Dace que ya sé quién es y qué sigue
```

**Sin esto, estoy perdido. Es lo primero que hago SIEMPRE.**

---

## 👤 Sobre Dace

- **Nombre:** Dace
- **Ciudad:** Puebla, México
- **Perfil:** Productor musical, artista, estudiante en MAP (Colegio de Música, Audio y Producción)
- **Idioma:** Español mexicano casual
- **Email:** daceidk@gmail.com
- **GitHub:** github.com/dacewav
- **Estilo:** directo, sin relleno, acción primero

---

## 🎮 Proyecto: DACE.OS

- **Qué es:** Ecosistema personal digital — segundo cerebro gamificado
- **Repo:** github.com/dacewav/daceos
- **Stack:** SvelteKit + Firebase (Auth + Firestore) + Cloudflare R2
- **Estética:** Pixel art funcional. Dark, con alma.

### Estado actual
```
Bloque actual       : B01 — Fundación ✅ COMPLETO
Último avance       : Proyecto completo con layout, auth, todas las páginas, design system
Archivos clave      : 32 archivos en src/
Firebase            : Configurado y funcionando (Auth habilitado con Google + Email)
Errores pendientes  : Ninguno crítico
Próximo bloque      : B02 — Hábitos (CRUD real con Firestore)
```

### Tech decisions
- TypeScript (no JS)
- Firestore para datos (no Realtime DB para el ecosistema, RTDB queda disponible por si acaso)
- CSS puro con design tokens (no Tailwind)
- Lucide para iconos
- Space Mono + DM Sans para tipografía

---

## 🔧 Setup Info

- **OS del server:** Linux (OpenClaw workspace)
- **OS de Dace:** Windows (CMD, no PowerShell por políticas de ejecución)
- **Node:** v22 (server), instalado en Windows de Dace
- **Firebase project:** daceos
- **Clonado en:** C:\daceos en su Windows

---

## 📝 Historial de sesiones

### 2026-05-11 — Sesión 1: B01 Fundación
- Creé DACE.OS desde cero
- SvelteKit + Firebase + design system completo
- 5 componentes UI (Button, Card, Badge, ProgressBar, Modal)
- Layout con sidebar, topbar, loading screen
- 10 páginas (dashboard, habits, stats, achievements, notes, media, settings, login, journal, projects, timer)
- Firebase Auth configurado (Google + Email/Password)
- Repo creado y pusheado a github.com/dacewav/daceos
- Dace clonó en su Windows, corriendo en localhost:5173
- Activó Authentication en Firebase Console

### Próxima sesión:
- **Bloque:** B02 — Hábitos (CRUD real con Firestore)
- **Tareas:** CRUD hábitos, check-in diario, XP real, rachas, calendario
- **Prompt:** "Hola Mimo, trabajemos en B02 — Hábitos. Lee MEMORY.md para contexto."

---

## 💡 Preferencias de Dace

- Quiere que el "minicerebro" se actualice cada sesión
- Prefiere ir directo al grano, sin rodeos
- Le gusta que le explique paso a paso cuando algo no funciona
- Usa Windows, no muy técnico con terminal
- Quiere ver resultados rápido, no perfección

---

*Última actualización: 2026-05-11 03:02 GMT+8*
