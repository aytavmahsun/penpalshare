import { gql } from '@apollo/client';

const ConstantQueries = {
  GET: () => gql`
    query GetConstants(
      $first: Int
      $from: Int
      $filters: FilterConstantFields
    ) {
      Constants(first: $first, from: $from, filters: $filters) {
        _id
        name
        code
        value
      }
    }
  `,

  COUNT: () => gql`
    query CountConstants($filters: FilterConstantFields) {
      ConstantsCount(filters: $filters)
    }
  `,

  UPDATE: () => gql`
    mutation UpdateConstant($_id: ObjectID!, $data: UpdateConstantData!) {
      updateConstant(_id: $_id, data: $data) {
        _id
        name
        code
        value
      }
    }
  `,
};

export default ConstantQueries;
