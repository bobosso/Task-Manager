import express from "express";
import cors from "cors";
import { json } from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import { typeDefs, resolvers } from "./schema.js";

const PORT = process.env.PORT ?? 4000;

async function start() {
  const app = express();
  app.use(cors({ origin: "http://localhost:5173" })); // Vite default port
  app.use(json());

  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();

  app.use("/graphql", expressMiddleware(server));

  app.get("/health", (_req, res) => res.send("ok"));

  app.listen(PORT, () => {
    console.log(`GraphQL ready at http://localhost:${PORT}/graphql`);
  });
}

start().catch((e) => {
  console.error(e);
  process.exit(1);
});
