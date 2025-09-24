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
      id
    }
  }
`;

export const CREATE_NEW_PVP_GAME = gql`
  mutation createPvpGame($player_2_id: ID, $is_ai: Boolean, $variant: String!) {
    createPvpGame(player_2_id: $player_2_id, is_ai: $is_ai, variant: $variant) {
      success
      message
      id
    }
  }
`;

export const CREATE_NEW_AI_GAME = gql`
  mutation createAiGame($player_2_id: ID, $is_ai: Boolean, $variant: String!) {
    createAiGame(player_2_id: $player_2_id, is_ai: $is_ai, variant: $variant) {
      success
      message
      id
    }
  }
`;

export const JOIN_NEW_GAME = gql`
  mutation joinPvPGame($game_id: ID!) {
    joinPvpGame(game_id: $game_id) {
      success
      message
      id
    }
  }
`;