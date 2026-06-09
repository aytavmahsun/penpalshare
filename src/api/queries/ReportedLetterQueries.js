import { gql } from '@apollo/client';

const LetterQueries = {
  GET: () => gql`
    query GetLetters($first: Int, $from: Int, $filters: FilterLetterFields) {
      Letters(first: $first, from: $from, status: all, filters: $filters) {
        _id
        random_id
        sender {
          _id
          user_pin
        }
        reciever {
          _id
          user_pin
        }
        send_time
        delevery_time
        is_read
        read_time
        is_replied
        is_deleted_by_sender
        is_deleted_by_reciever
        is_reported
        paper {
          paper
        }
        text
      }
    }
  `,

  COUNT: () => gql`
    query CountLetters($filters: FilterLetterFields) {
      LettersCount(status: all, filters: $filters)
    }
  `,
};

export default LetterQueries;
