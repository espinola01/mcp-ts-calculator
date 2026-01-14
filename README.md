# MCP TypeScript Calculator

Este proyecto es una calculadora de ejemplo implementada con el protocolo Model Context Protocol (MCP) usando TypeScript. Incluye una arquitectura cliente-servidor para demostrar la comunicación y el procesamiento de operaciones matemáticas básicas.

## Requisitos previos

-   Node.js >= 16.x
-   npm >= 8.x

## Instalación de dependencias

Ejecuta el siguiente comando en la raíz del proyecto:

```
npm install
```

Esto instalará todos los paquetes necesarios definidos en `package.json`.

## Estructura del proyecto

```
├── src/
│   ├── client/
│   │   └── index.ts
│   ├── server/
│   │   └── index.ts
├── build/
│   ├── client/
│   │   └── index.js
│   ├── server/
│   │   └── index.js
├── package.json
├── tsconfig.json
├── .gitignore
```

## Cómo iniciar el proyecto

1. Instala las dependencias con `npm install`.
2. Compila el proyecto:
    ```
    npm run build
    ```
3. Inicia el servidor:
    ```
    npm run start:server
    ```
4. Inicia el cliente (si aplica):
    ```
    npm run start:client
    ```

## Resumen de los archivos principales

### src/client/index.ts

Este archivo contiene la lógica del cliente MCP. Se encarga de:

-   Enviar solicitudes de operaciones matemáticas al servidor.
-   Recibir y mostrar los resultados.
-   Gestionar la comunicación usando el protocolo MCP.

### src/server/index.ts

Este archivo implementa el servidor MCP. Sus responsabilidades incluyen:

-   Recibir solicitudes del cliente.
-   Procesar operaciones matemáticas (suma, resta, multiplicación, división).
-   Enviar respuestas al cliente con los resultados.
-   Mantener la lógica de negocio y la interfaz MCP.

## Scripts útiles

-   `npm run build`: Compila el código TypeScript a JavaScript en la carpeta `build`.
-   `npm run start:server`: Inicia el servidor MCP.
-   `npm run start:client`: Inicia el cliente MCP.

## Notas

-   Asegúrate de tener configurado correctamente el archivo `tsconfig.json` para la compilación.
-   El proyecto está preparado para ser extendido con nuevas operaciones o funcionalidades MCP.

---