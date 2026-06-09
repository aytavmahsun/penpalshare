import { gql } from '@apollo/client';

const AvatarQueries = {
  GET: () => gql`
    query GetAvatars($first: Int, $from: Int, $filters: FilterAvatarFields) {
      Avatars(first: $first, from: $from, status: all, filters: $filters) {
        _id
        random_id
        name
        is_active
        is_premium
        coin
        avatar
      }
    }
  `,

  COUNT: () => gql`
    query CountAvatars($filters: FilterAvatarFields) {
      AvatarsCount(status: all, filters: $filters)
    }
  `,

  UPDATE: () => gql`
    mutation UpdateAvatar($_id: ObjectID!, $data: UpdateAvatarData!) {
      updateAvatar(_id: $_id, data: $data) {
        _id
        random_id
        name
        is_active
        is_premium
        coin
      }
    }
  `,

  CREATE: () => gql`
    mutation AddAvatar(
      $random_id: ID
      $name: String!
      $is_active: Boolean
      $is_premium: Boolean
      $coin: Int
      $avatar: Upload!
    ) {
      addAvatar(
        random_id: $random_id
        name: $name
        is_active: $is_active
        is_premium: $is_premium
        coin: $coin
        avatar: $avatar
      ) {
        _id
        random_id
        name
        is_active
        is_premium
        coin
        avatar
      }
    }
  `,

  DELETE: () => gql`
    mutation DeleteAvatar($_id: ObjectID!) {
      deleteAvatar(_id: $_id) {
        ok
      }
    }
  `,
};

export default AvatarQueries;
