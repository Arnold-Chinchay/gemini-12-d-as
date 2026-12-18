# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña que permite a los usuarios escribir una carta dirigida a Santa Claus y recibir de inmediato una respuesta personalizada en formato de postal del Polo Norte, además de consultar las cartas enviadas recientemente.

El proyecto está construido desde cero con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**, configurado con salida `standalone` y empaquetado en contenedor Docker para desplegarse en **Google Cloud Run**.

---

## 2. Stack técnico

- **Framework:** Next.js 15 (App Router, `output: "standalone"`)
- **Lenguaje:** TypeScript 5 (`strict: true`)
- **UI y Estilos:** React 19 + Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Tipografías:** Google Fonts (`Plus Jakarta Sans` y `Merriweather`) vía `next/font/google`
- **Linting:** ESLint 9 (`eslint-config-next`)
- **Contenedor y despliegue:** Docker multi-etapa (Node.js 22 Alpine) en puerto `8080` (`0.0.0.0`), listo para Google Cloud Run

---

## 3. Funcionalidades

### Formulario de carta (`FormularioCarta`)
- Diseño responsivo en el panel izquierdo con tres campos obligatorios:
  - **Tu nombre** (`nombre`, máximo 80 caracteres)
  - **Tu ciudad** (`ciudad`, máximo 80 caracteres)
  - **Tu carta para Santa** (`carta`, máximo **500 caracteres** con contador en tiempo real)
- **Chips de sugerencias rápidas:** botones predefinidos que insertan o complementan el texto de la carta con un clic.
- **Validación:** verifica en cliente y servidor que ninguno de los 3 campos esté vacío (tras `.trim()`) y que la carta no exceda los 500 caracteres.
- **Estado de envío:** muestra `"Los elfos están entregando tu carta..."` mientras se procesa la solicitud.

### Postal de Santa (`PostalSanta` y `BuzonNavideno`)
- Al recibir la respuesta de `POST /api/carta`, se despliega la pestaña **"Postal de Santa"** en el panel derecho.
- Presenta un diseño de postal aérea del Polo Norte con franja navideña, sello postal, fecha/hora, destinatario (`nombre` y `ciudad`), la respuesta cálida de Santa y el extracto de la carta enviada.
- La respuesta se genera mediante `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts`, seleccionando entre 5 plantillas festivas en español que mencionan al remitente, su ciudad, los elfos, Rodolfo y el trineo.

### Cartas recientes (`BuzonNavideno` + `GET /api/carta`)
- Segunda pestaña en el buzón postal navideño: **"Cartas recientes"**, con contador dinámico de cartas almacenadas.
- Al cargar la página consulta `GET /api/carta` para listar las cartas enviadas en la sesión del servidor.
- Permite hacer clic en cualquier carta reciente para visualizar nuevamente su postal completa en la pestaña **"Postal de Santa"**.

---

## 4. Estructura de archivos

```text
Google_CodigoFacilito/
├── .dockerignore                  # Excluye node_modules, .next, .git, .env* y archivos no requeridos en la imagen
├── .gcloudignore                  # Excluye archivos innecesarios al desplegar con gcloud
├── .gitignore                     # Reglas estándar de Next.js + .env*
├── Dockerfile                     # Build multi-etapa (deps -> builder -> runner) en puerto 8080
├── SPEC.md                        # Especificación técnica del proyecto
├── eslint.config.mjs              # Configuración de ESLint para Next.js + TypeScript
├── next.config.ts                 # Configuración de Next.js con output: "standalone"
├── package.json                   # Dependencias y scripts (dev, build, start, lint)
├── postcss.config.mjs             # Plugin PostCSS para Tailwind CSS v4
├── tsconfig.json                  # Configuración de TypeScript
├── public/                        # Recursos estáticos públicos
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts       # Endpoints GET y POST /api/carta
    │   ├── globals.css            # Estilos globales, paleta cálida navideña y borde postal
    │   ├── layout.tsx             # Layout raíz (lang="es"), fuentes y metadatos
    │   └── page.tsx               # Página principal de dos paneles
    ├── components/
    │   ├── BuzonNavideno.tsx      # Panel derecho con pestañas "Postal de Santa" y "Cartas recientes"
    │   ├── FormularioCarta.tsx    # Panel izquierdo con formulario, contador y chips de sugerencias
    │   └── PostalSanta.tsx        # Tarjeta en formato postal con la respuesta de Santa
    └── lib/
        ├── cartas-store.ts        # Almacenamiento en memoria del servidor (límite: 50 cartas)
        └── santa.ts               # Tipos compartidos, MAX_CARTA_LENGTH y generarRespuesta()
```

---

## 5. Cómo correr en local

### Requisitos previos
- Node.js 20+ (probado con Node.js 22+ / npm)

### Pasos
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
3. Abrir en el navegador: `http://localhost:3000`

### Otros comandos útiles
- Verificar linting:
  ```bash
  npm run lint
  ```
- Compilar para producción (genera `.next/standalone`):
  ```bash
  npm run build
  ```
- Ejecutar el servidor standalone localmente en el puerto 8080:
  ```bash
  PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
  ```

---

## 6. Cómo desplegar en Google Cloud Run

El proyecto incluye `Dockerfile` (escuchando en `0.0.0.0:8080`), `.dockerignore`, `.gcloudignore` y `output: "standalone"` en `next.config.ts`.

### Opción A: Despliegue directo desde código fuente con `gcloud`
```bash
gcloud run deploy la-correspondencia-de-santa \
  --source . \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```

### Opción B: Construir imagen con Docker / Cloud Build y desplegar
```bash
# Construir imagen en Artifact Registry / Cloud Build
gcloud builds submit --tag gcr.io/TU_PROJECT_ID/la-correspondencia-de-santa

# Desplegar en Cloud Run
gcloud run deploy la-correspondencia-de-santa \
  --image gcr.io/TU_PROJECT_ID/la-correspondencia-de-santa \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA por ahora:** `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` utiliza 5 plantillas en español seleccionadas de forma determinista según la longitud de los campos. Se aisló en su propio módulo para poder reemplazarla fácilmente por una llamada asíncrona a un modelo de IA sin modificar la interfaz ni las validaciones de la API.
- **Almacenamiento en memoria (`globalThis`):** `src/lib/cartas-store.ts` guarda hasta 50 cartas recientes en memoria del proceso Node.js (`MAX_CARTAS_EN_MEMORIA = 50`). Esto evita dependencias externas en la primera versión, aunque los datos se reinician cuando la instancia de Cloud Run escala a cero o se redespliega.
- **Validación en cliente y servidor:** El límite de 500 caracteres (`MAX_CARTA_LENGTH`) y la obligatoriedad de los 3 campos se validan tanto en `FormularioCarta.tsx` como en `POST /api/carta`.
- **Next.js `output: "standalone"`:** Reduce significativamente el tamaño de la imagen Docker final al copiar únicamente las dependencias necesarias para producción.

---

## 8. Pendientes

- [ ] **Conectar un modelo de IA para las respuestas de Santa:** Reemplazar la lógica de plantillas en `generarRespuesta()` (`src/lib/santa.ts`) por una integración con Gemini (Vertex AI / Gemini API) para generar respuestas contextualizadas según el contenido real de cada carta, manteniendo un fallback seguro si el modelo falla.
- [ ] **Persistencia permanente de cartas:** Sustituir el arreglo en memoria (`src/lib/cartas-store.ts`) por una base de datos persistente (por ejemplo, Cloud Firestore, Cloud SQL / PostgreSQL o Memorystore) para conservar el historial entre reinicios y múltiples réplicas en Cloud Run.
- [ ] **Pruebas automatizadas:** Agregar pruebas unitarias para `generarRespuesta` y pruebas de integración para `/api/carta`.
