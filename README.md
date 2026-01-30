# 🎲 Mi Ludoteca

Una página web sencilla para mostrar y buscar en tu base de datos de juegos de mesa. Los datos se cargan directamente desde Google Sheets.

## Características

- 📊 Conexión automática a Google Sheets
- 🔍 Búsqueda en tiempo real
- 📱 Diseño responsivo (funciona en móvil, tablet y desktop)
- 🎨 Interfaz moderna y colorida
- 🔄 Botón para actualizar datos

## Instalación en GitHub Pages

1. **Crea un repositorio** en GitHub llamado `ludoteca` (o el nombre que prefieras)

2. **Clona y copia los archivos:**
   ```bash
   git clone https://github.com/tuusuario/ludoteca.git
   cd ludoteca
   ```

3. **Copia los archivos** de este proyecto:
   - `index.html`
   - `styles.css`
   - `script.js`

4. **Configura GitHub Pages:**
   - Ve a Settings → Pages
   - Selecciona "Deploy from a branch"
   - Elige la rama `main` y carpeta `/ (root)`
   - Haz clic en Save

5. **Accede a tu página** en: `https://tuusuario.github.io/ludoteca`

## Estructura de tu Google Sheet

El script espera las siguientes columnas en tu Sheet:
- `Juego` - Nombre del juego
- `Jugadores` - Número de jugadores (ej: 2-4)
- `Duración` - Tiempo de juego (ej: 30 min)
- `Edad` - Edad recomendada
- `Categoría` - Tipo de juego
- `Notas` - Observaciones adicionales

## Personalización

### Cambiar el título y colores
Abre `styles.css` y busca los colores (ej: `#667eea`) para cambiarlos.

### Cambiar las columnas mostradas
Edita `index.html` (tabla) y `script.js` (renderTable) para mostrar otros datos.

### Cambiar el Google Sheet
En `script.js`, reemplaza la URL de `SHEET_URL` por la tuya.

## Notas importantes

⚠️ **El Google Sheet debe estar publicado y accesible públicamente** para que funcione.

🔗 La URL debe ser del tipo:
```
https://docs.google.com/spreadsheets/d/[ID]/pub?gid=[SHEET_ID]&single=true&output=csv
```

## Desarrollo local

Puedes abrir `index.html` directamente en el navegador o usar un servidor local:

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (npx http-server)
npx http-server
```

Luego accede a `http://localhost:8000`

## Licencia

Libre para usar y modificar 🎉
