import { FastifyInstance } from "fastify";

export async function telesalesRoutes(fastify: FastifyInstance) {
  fastify.get("/", async (request, reply) => {
    return { message: "Lista de usuários 🚀" };
  });
}
