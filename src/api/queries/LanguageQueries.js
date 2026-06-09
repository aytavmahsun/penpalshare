import { gql } from '@apollo/client';

const LanguageQueries = {
  GET_AVAILABLE: () => gql`
    query GetAvailable {
      AvailableAppLanguages {
        id
        name
        default
      }
    }
  `,

  GET: () => gql`
    query GetAppLanguages(
      $first: Int
      $from: Int
      $filters: FilterLanguageFields
    ) {
      AppLanguages(first: $first, from: $from, filters: $filters)
    }
  `,

  COUNT: () => gql`
    query CountWordCodes($filters: FilterLanguageFields) {
      WordCodesCount(filters: $filters)
    }
  `,

  UPDATE: () => gql`
    mutation UpdateTranslation($id: ID!, $wordCode: String!, $text: String!) {
      updateTranslation(id: $id, wordCode: $wordCode, text: $text)
    }
  `,

  ADD: () => gql`
    mutation AddAppLanguage($name: String!) {
      addAppLanguage(name: $name) {
        id
        name
        default
      }
    }
  `,

  REMOVE: () => gql`
    mutation DeleteAppLanguage($id: ID!) {
      deleteAppLanguage(id: $id) {
        ok
        deletedCount
      }
    }
  `,
};

export default LanguageQueries;
