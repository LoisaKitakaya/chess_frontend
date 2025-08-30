import { gql } from "graphql-request";

export const CREATE_USER = gql`
  mutation createUser(
    $username: String!
    $password: String!
    $confirm_password: String!
  ) {
    createUser(
      username: $username
      password: $password
      confirm_password: $confirm_password
    ) {
      success
      message
      id
    }
  }
`;

export const LOGIN_USER = gql`
  mutation authenticateUser($username: String!, $password: String!) {
    loginUser(username: $username, password: $password) {
      success
      message
      token
    }
  }
`;