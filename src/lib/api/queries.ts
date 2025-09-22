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
      variant
      status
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
      variant
      status
      result
    }
  }
`;

export const ALL_USERS_ACTIVE_AI_GAMES = gql`
  query fetchUsersActiveAiGames {
    usersActiveAiGames {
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
      variant
      status
    }
  }
`;

export const ALL_USER_ENDED_AI_GAMES = gql`
  query fetchUsersEndedAiGames {
    usersEndedAiGames {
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
      variant
      status
      result
    }
  }
`;

export const ALL_USER_ENDED_PVP_GAMES = gql`
  query fetchUsersEndedPvpGames {
    usersEndedPvpGames {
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
      variant
      status
      result
    }
  }
`;

export const USER_WIN_RATE = gql`
  query fetchUsersWinRate($user_id: ID!) {
    userWinRate(user_id: $user_id) {
      general_win_rate
      standard_win_rate
      ranked_win_rate
    }
  }
`;

export const USER_TOTAL_GAMES = gql`
  query fetchUsersTotalGames($user_id: ID!) {
    totalGamesPlayed(user_id: $user_id) {
      total_games_played
      total_standard_games_played
      total_ranked_games_played
    }
  }
`;

export const MOST_ACTIVE_USERS = gql`
  query fetchMostActiveUsers {
    mostActiveUsers {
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

export const AVERAGE_PLAYER_ELO = gql`
  query fetchAverageEloCompletedGames {
    averageEloCompletedGames {
      average_elo
    }
  }
`;

export const USER_RANKING_DISTRIBUTION = gql`
  query fetchUserRankingDistribution {
    userRankingDistribution {
      rank
      count
    }
  }
`;
