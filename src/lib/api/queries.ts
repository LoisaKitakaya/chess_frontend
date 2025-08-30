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
