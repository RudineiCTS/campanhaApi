import { FastifyInstance } from "fastify";

export async function telesalesRoutes(fastify: FastifyInstance) {
  fastify.post("/", async (request, reply) => {
     const data = request.body
    return { message: "Lista de usuários 🚀" };
  });
}
