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

export const ALL_ACTIVE_GAMES = gql`
  query fetchAllActiveGames {
    activeGames {
      id
      player1 {
        id
        username
        rank
      }
      player2 {
        id
        username
        rank
      }
      # isAi
      variant
      status
      # createdAt
    }
  }
`;

export const ALL_ENDED_GAMES = gql`
  query fetchAllEndedGames {
    endedGames {
      id
      player1 {
        id
        username
        rank
      }
      player2 {
        id
        username
        rank
      }
      # isAi
      variant
      status
      result
      # createdAt
    }
  }
`;
