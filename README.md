# La Granja de Elisa

Base inicial con `React Native`, `Django` y `Docker` desde el inicio.

## Archivos locales sensibles

Los archivos `.env` reales no se suben al repositorio.

Antes de arrancar, crea tus archivos locales a partir de los ejemplos:

```bash
cp .env.example .env
cp backend/.env.example backend/.env
cp mobile/.env.example mobile/.env
```

## Estructura

- `backend/`: API con Django y Django REST Framework.
- `mobile/`: app React Native usando Expo.
- `docker-compose.yml`: levanta backend, entorno mobile y version web.

## Requisitos

- Docker y Docker Compose.
- Expo Go en tu movil o un emulador configurado localmente.

## Levantar el proyecto

```bash
docker compose up --build
```

Para abrir directamente la app en navegador:

```bash
docker compose up --build backend web
```

Servicios:

- Backend Django: `http://localhost:8010/api/health/`
- Expo mobile: puertos `8081`, `19000`, `19001`
- Expo web: `http://localhost:19002`

Si alguno de esos puertos ya esta ocupado, cambialo en el archivo `.env` de la raiz:

```env
BACKEND_PORT=8010
EXPO_METRO_PORT=8082
EXPO_DEVTOOLS_PORT=19010
EXPO_MANIFEST_PORT=19011
EXPO_WEB_PORT=19012
```

## Nota importante sobre React Native y Docker

React Native dentro de Docker sirve para estandarizar el entorno, pero en desarrollo movil real tiene limitaciones normales:

- El telefono no puede usar `localhost` para llegar a Django.
- Si pruebas en un movil fisico, cambia tu `mobile/.env` local para usar la IP local de tu maquina, por ejemplo:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.25:8010/api
```

- Si necesitas menos friccion, puedes seguir usando el backend en Docker y lanzar Expo fuera del contenedor con `npm install` y `npm start` dentro de `mobile/`.

## Siguientes pasos recomendados

1. Crear una app Django de dominio real, por ejemplo productos, pedidos o usuarios.
2. Sustituir SQLite por PostgreSQL si el proyecto va a crecer.
3. Agregar navegacion en React Native con `@react-navigation/native`.
4. Separar configuraciones `development` y `production`.
