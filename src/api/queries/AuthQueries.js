import { gql } from '@apollo/client';

const AuthQueries = {
  LOGIN: () => gql`
    query Login($email: String!, $password: String!) {
      login(email: $email, password: $password) {
        token
        user {
          _id
          name
          email
          is_admin
        }
      }
    }
  `,
};

export default AuthQueries;
