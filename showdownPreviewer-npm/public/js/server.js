import Fastify from "fastify";
import staticPlugin from "@fastify/static";
import path from "path";
const app = Fastify();
app.register(staticPlugin, {
    root: path.join(process.cwd(), "public"),
    prefix: "/",
}).listen({ port: 3000 }, () => console.log("Servidor listo."));
//# sourceMappingURL=server.js.map