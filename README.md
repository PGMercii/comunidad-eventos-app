# Comunidad Eventos - App móvil (React Native + Expo)

Plantilla inicial de una aplicación para que una comunidad gestione eventos y actividades.

## Contenido
- App básica con pantallas: Home, Crear Evento, Detalle de Evento, Perfil.
- Almacenamiento local de eventos usando `@react-native-async-storage/async-storage`.
- Estructura lista para inicializar con `expo` o adaptar a bare workflow/EAS.

## Instrucciones rápidas para usar localmente

1. Instalar dependencias (requiere Node >= 16):
   ```bash
   npm install
   # o
   yarn
   ```
2. Iniciar Expo:
   ```bash
   npx expo start
   ```
3. Opcional: crear repositorio en GitHub y subir
   ```bash
   # Inicializar git
   git init
   git add .
   git commit -m "Initial commit - plantilla Comunidad Eventos"
   # Crear repo remoto (con GitHub CLI)
   gh repo create comunidad-eventos-app --public --source=. --remote=origin --push
   # O manualmente en https://github.com/new y luego:
   git remote add origin https://github.com/<TU_USUARIO>/comunidad-eventos-app.git
   git branch -M main
   git push -u origin main
   ```

## Siguientes pasos recomendados
- Agregar autenticación (Expo Auth + backend).
- Reemplazar almacenamiento local por backend (Firebase / Node + DB).
- Añadir notificaciones push para recordatorios de eventos.
