import { gql } from "graphql-request";

export const MY_PROFILE = gql`
  query fetchUserProfile {
    me {
      id
      username
      wins
      draws
      losses
      elo
      rank
    }
  }
`;

export const LEADERBOARD = gql`
  query fetchAllUsers {
    users {
      id
      username
      wins
      draws
      losses
      elo
      rank
    }
  }
`;

export const USER_PROFILE = gql`
  query fetchUser($id: ID!) {
    user(id: $id) {
      id
      username
      wins
      draws
      losses
      elo
      rank
    }
  }
`;