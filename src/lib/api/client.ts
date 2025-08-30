import { GraphQLClient } from "graphql-request";

const graphqlBackend = import.meta.env.VITE_ARIADNE_BACKEND;

export const client = new GraphQLClient(graphqlBackend);
