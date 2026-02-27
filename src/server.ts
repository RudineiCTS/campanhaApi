import Fastify from "fastify";
import { telesalesRoutes } from "./routes/campaign/telesales";

const fastify = Fastify({
  logger: true,
});

async function bootstrap() {
  await fastify.register(telesalesRoutes, {
    prefix: "/telesales",
  });

  try {
    await fastify.listen({ port: 3000 });
    console.log("Servidor rodando em http://localhost:3000 🚀");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}
bootstrap();
