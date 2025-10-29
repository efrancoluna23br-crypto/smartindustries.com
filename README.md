# Frontend de Smart Industries

Este es el repositorio del frontend para smartindustries.com, construido con Next.js 15 (App Router), TypeScript y Tailwind CSS.

## Tabla de Contenidos

1.  [Requisitos Previos](#requisitos-previos)
2.  [Instalación](#instalación)
3.  [Variables de Entorno](#variables-de-entorno)
4.  [Scripts Disponibles](#scripts-disponibles)
5.  [Despliegue con PM2](#despliegue-con-pm2)
6.  [Gestión de Contenido](#gestión-de-contenido)
    -   [Cambiar Textos (i18n)](#cambiar-textos-i18n)
    -   [Cambiar Imágenes y Logos](#cambiar-imágenes-y-logos)
    -   [Añadir Datos (Fixtures)](#añadir-datos-fixtures)
7.  [Conexión con el Backend](#conexión-con-el-backend)

---

## Requisitos Previos

-   Node.js >= 18.x
-   `pnpm` (o `npm`/`yarn`)

## Instalación

1.  Clona el repositorio:
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd frontend
    ```

2.  Instala las dependencias:
    ```bash
    pnpm install
    ```

3.  Crea un archivo `.env` a partir del ejemplo y configúralo:
    ```bash
    cp .env.example .env
    ```

## Variables de Entorno

El archivo `.env` contiene las siguientes variables:

```env
# URL pública del sitio, usada para generar metadatos de SEO y sitemaps.
NEXT_PUBLIC_SITE_URL=https://smartindustries.com

# Prefijo para las llamadas a la API. Por defecto es /api para el proxy.
NEXT_PUBLIC_API_BASE=/api

# Puerto en el que correrá la aplicación.
FRONTEND_PORT=4086
```

## Scripts Disponibles

-   `pnpm dev`: Inicia el servidor de desarrollo en `http://localhost:4086`.
-   `pnpm build`: Compila la aplicación para producción.
-   `pnpm start`: Inicia el servidor de producción en el puerto `4086`.
-   `pnpm lint`: Ejecuta el linter de Next.js para revisar el código.

## Despliegue con PM2

Para producción, se recomienda usar un gestor de procesos como PM2.

1.  Asegúrate de haber compilado la aplicación:
    ```bash
    pnpm build
    ```

2.  Inicia la aplicación con PM2 usando el archivo de configuración provisto:
    ```bash
    pm2 start ecosystem.config.js
    ```

3.  Guarda la configuración de PM2 para que se reinicie automáticamente:
    ```bash
    pm2 save
    ```

La aplicación quedará corriendo en `127.0.0.1:4086` y deberá ser expuesta al público a través de un servidor proxy como Nginx o LiteSpeed.

## Gestión de Contenido

### Cambiar Textos (i18n)

Los textos de la interfaz (navegación, botones, títulos, etc.) se gestionan a través de archivos de internacionalización (i18n). Puedes encontrarlos en:

-   `app/i18n/es.json` (Español)
-   `app/i18n/pt.json` (Portugués)
-   `app/i18n/en.json` (Inglés)

Modifica los valores en estos archivos para actualizar el contenido en todos los idiomas.

### Cambiar Imágenes y Logos

-   Los logos de marcas y clientes se encuentran en `public/logos/`.
-   Las imágenes para Open Graph (SEO) están en `public/og/`.

Para usar una nueva imagen, simplemente agrégala al directorio correspondiente y actualiza la ruta en el componente que la utiliza.

### Añadir Datos (Fixtures)

El contenido dinámico como casos de éxito, productos y posts del blog se gestiona a través de archivos JSON en el directorio `fixtures/`.

-   **Casos de Éxito**: `fixtures/cases.json`
-   **Productos de IA**: `fixtures/products.json`
-   **Posts/Recursos**: `fixtures/posts.json`
-   **KPIs de la Home**: `fixtures/kpis.json`

Para agregar una nueva entrada, sigue la estructura existente en el archivo JSON correspondiente. La aplicación leerá los cambios automáticamente.

## Conexión con el Backend

Actualmente, el formulario de contacto funciona con un *mock* que simula una respuesta exitosa. Para conectarlo al backend real de NestJS (que se asume corre en el puerto `3519`), sigue estos pasos:

1.  **Configura el Proxy:** Tu servidor web (LiteSpeed, Nginx) debe redirigir todas las peticiones que empiecen con `/api/` al backend.
    
    *Ejemplo de configuración de proxy (LiteSpeed):*
    ```
    RewriteRule ^api/(.*)$ http://127.0.0.1:3519/$1 [P,L]
    ```

2.  **Modifica la Ruta API:** El archivo `app/api/lead/route.ts` actualmente contiene el mock. Debes modificarlo para que actúe como un proxy hacia tu servicio de NestJS.

    *Ejemplo de cómo podría quedar `app/api/lead/route.ts`:*
    ```typescript
    import { NextResponse } from 'next/server';

    const BACKEND_URL = 'http://127.0.0.1:3519/leads'; // URL del endpoint en NestJS

    export async function POST(req: Request) {
      try {
        const payload = await req.json();
        
        const backendRes = await fetch(BACKEND_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            // Añadir cualquier otra cabecera necesaria (ej. API Key)
          },
          body: JSON.stringify(payload),
        });

        const data = await backendRes.json();

        if (!backendRes.ok) {
          return NextResponse.json(data, { status: backendRes.status });
        }

        return NextResponse.json(data, { status: 201 });

      } catch (error) {
        console.error('API Route Error:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
      }
    }
    ```
    *Nota: Si el proxy del servidor web ya está configurado, la función `postLead` en `lib/api.ts` debería funcionar sin cambios, ya que apunta a `/api/lead`.*
