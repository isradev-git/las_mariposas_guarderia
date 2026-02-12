# Guía de Despliegue - Las Mariposas Guardería

Esta guía detalla cómo generar la versión de producción del sitio web y cómo desplegarla tanto en un hosting tradicional (como DonDominio) como en Vercel.

## 1. Generación de Archivos Estáticos (Build)

Antes de subir el sitio a cualquier servidor, debes generar la versión optimizada para producción.

1.  Abre la terminal en la carpeta del proyecto.
2.  Ejecuta el siguiente comando:

    ```bash
    npm run build
    ```

3.  Al finalizar, se creará una carpeta llamada `dist/` en la raíz del proyecto.
4.  Esta carpeta contiene todos los archivos necesarios (`index.html`, CSS, JS e imágenes optimizadas). **Esta es la carpeta que debes subir.**

---

## 2. Despliegue en DonDominio (Hosting Tradicional / cPanel)

Si tienes un hosting contratado en DonDominio (o cualquier proveedor similar con cPanel/Plesk):

### Requisitos
- Acceso al Panel de Control del Hosting o acceso FTP.
- Un cliente FTP como **FileZilla** (recomendado) o usar el "Administrador de Archivos" del panel web.

### Pasos
1.  **Genera el build** (Paso 1).
2.  **Conéctate al FTP** usando las credenciales proporcionadas por DonDominio.
3.  Navega a la carpeta pública de tu servidor. Usualmente se llama `public_html` o `www`.
4.  **Sube el CONTENIDO** de la carpeta `dist/`.
    *   ⚠️ **Importante**: No subas la carpeta `dist` completa. Entra en `dist`, selecciona todos los archivos y súbelos a la raíz de `public_html`.
    *   Deberías ver el archivo `index.html` directamente dentro de `public_html`.
5.  ¡Listo! Tu sitio debería estar visible en tu dominio (ej: `tudominio.com`).

---

## 3. Despliegue en Vercel (Gratuito)

Vercel es ideal para proyectos React/Vite y ofrece un plan gratuito muy generoso.

### Opción A: Usando Git (Recomendada)
1.  Sube tu proyecto a un repositorio de **GitHub**, **GitLab** o **Bitbucket**.
2.  Crea una cuenta en [Vercel](https://vercel.com).
3.  En el panel de Vercel, haz clic en **"Add New..."** -> **"Project"**.
4.  Importa tu repositorio de Git.
5.  Vercel detectará automáticamente que es un proyecto **Vite**.
    *   **Build Command**: `npm run build` (por defecto)
    *   **Output Directory**: `dist` (por defecto)
6.  Haz clic en **Deploy**.
7.  Vercel construirá y desplegará tu sitio automáticamente cada vez que hagas un cambio en el repositorio.

### Opción B: Usando Vercel CLI (Manual)
1.  Instala Vercel CLI globalmente:
    ```bash
    npm i -g vercel
    ```
2.  Inicia sesión en la terminal:
    ```bash
    vercel login
    ```
3.  En la carpeta raíz de tu proyecto, ejecuta:
    ```bash
    vercel
    ```
4.  Sigue las instrucciones en pantalla (acepta los valores por defecto).
5.  Para desplegar a producción:
    ```bash
    vercel --prod
    ```
