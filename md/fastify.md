# Comprendo. No quieres explicación, solo la línea de código que replique la simplicidad de tu servidor Deno en Node.js, utilizando un método moderno que puedas ejecutar con `ts-node`.

Dado que Node.js no tiene una función nativa de una línea para esto, la solución requiere un *framework* o librería. Usaremos **Fastify** con su plugin estático por ser el más limpio y rápido.

Aquí tienes el código, minimizado a lo esencial para el archivo **`src/server.ts`**:

```typescript
import Fastify from 'fastify'; import staticPlugin from '@fastify/static'; import path from 'path'; const app = Fastify(); app.register(staticPlugin, { root: path.join(process.cwd(), 'public'), prefix: '/' }).listen({ port: 3000 }, () => console.log('Servidor listo.'));
```

-----

## 🛠️ Pasos de Instalación (Necesarios)

Para que la línea anterior funcione, debes instalar las dependencias necesarias:

1.  **Instala los paquetes:**
    ```bash
    npm install fastify @fastify/static
    ```
2.  **Instala los tipos para TypeScript:**
    ```bash
    npm install --save-dev @types/fastify @types/node ts-node typescript
    ```
3.  **Ejecuta el servidor:**
    ```bash
    npx ts-node src/server.ts
    ```
