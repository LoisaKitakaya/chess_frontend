import { GraphQLClient } from "graphql-request";
import { auth } from "../store/authStore";

const graphqlBackend = import.meta.env.VITE_ARIADNE_BACKEND;

export const client = new GraphQLClient(graphqlBackend);
export const client2 = new GraphQLClient(graphqlBackend, {
  headers: { Authorization: `Bearer ${auth.token}` },
});
