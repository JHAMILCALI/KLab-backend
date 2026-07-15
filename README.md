# Backend Course

Repositorio con ejercicios practicos de backend usando Node.js. Actualmente contiene dos proyectos: `clase 07` y `Clase 10`.

## Requisitos

- Node.js instalado
- npm instalado
- Terminal o PowerShell

Para verificar que los tienes instalados:

```powershell
node -v
npm -v
```

## Proyectos

### clase 07

Proyecto basico de Node.js para practicar el uso de paquetes externos.

Este proyecto usa:

- `node-emoji`: permite mostrar emojis desde JavaScript.

Archivo principal:

- `app.js`: genera un emoji aleatorio y lo muestra en consola.

Para ejecutarlo:

```powershell
cd "C:\Klab-backend\clase 07"
npm install
node app.js
```

Salida esperada:

```text
Nice post! [emoji aleatorio]
```

### Clase 10

Mini red social creada con Express. Permite abrir paginas desde el navegador, escribir publicaciones y ver publicaciones recientes.

Este proyecto usa:

- `express`: servidor web para crear rutas.
- `chalk`: colores para los mensajes de consola.
- HTML, CSS y JavaScript en la carpeta `public`.

Rutas disponibles:

- `/`: pagina principal.
- `/write`: formulario para escribir una publicacion.
- `/posts`: pagina para ver publicaciones recientes.
- `/api/posts`: API que devuelve las publicaciones.

Para ejecutarlo:

```powershell
cd "C:\Klab-backend\Clase 10"
npm install
npm start
```

Luego abre en el navegador:

```text
http://localhost:3000
```

Si aparece el error `EADDRINUSE`, significa que el puerto `3000` ya esta ocupado. Puedes detener el proceso con:

```powershell
netstat -ano | findstr :3000
taskkill /PID NUMERO_DEL_PID /F
```

Despues ejecuta otra vez:

```powershell
npm start
```

## Estructura general

```text
Klab-backend/
+-- clase 07/
|   +-- app.js
|   +-- dateFormat.js
|   +-- hello.js
|   +-- math.js
|   +-- package.json
|   +-- package-lock.json
+-- Clase 10/
|   +-- app.js
|   +-- package.json
|   +-- package-lock.json
|   +-- public/
|       +-- index.html
|       +-- posts.html
|       +-- write.html
|       +-- css/
|       |   +-- styles.css
|       +-- js/
|           +-- posts.js
|           +-- write.js
+-- README.md
```

## Notas

- Cada proyecto tiene sus propias dependencias, por eso se recomienda ejecutar `npm install` dentro de cada carpeta.
- La mini red social de `Clase 10` guarda las publicaciones en memoria. Si detienes el servidor, las publicaciones agregadas se pierden.
- `node_modules` se genera automaticamente al instalar dependencias y no se edita manualmente.
