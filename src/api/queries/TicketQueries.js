import { gql } from '@apollo/client';

const TicketQueries = {
  GET_ONE: () => gql`
  query GetTicket($id: ObjectID) {
    {
  Ticket(id: $id) {
     _id
    name
    initial_message
    user {
      _id
      name
      avatar 
    }
    is_active
    ticket_no
    discussion {
      _id
      text
      sender_id
      updatedAt
      createdAt
    }
    createdAt
    updatedAt
  }
}

  }
`,

  GET: () => gql`
    query GetTickets($first: Int, $from: Int, $filters: FilterTicketFields) {
      Tickets(first: $first, from: $from, status: all, filters: $filters) {
        _id
        name
        initial_message
        user {
          _id
          name
          avatar
        }
        is_active
        ticket_no
        discussion {
          _id
          text
          sender_id
          updatedAt
          createdAt
        }
        createdAt
        updatedAt
      }
    }
  `,

  COUNT: () => gql`
    query CountTickets($filters: FilterTicketFields) {
      TicketsCount(status: all, filters: $filters)
    }
  `,

  UPDATE: () => gql`
    mutation UpdateTicket($_id: ObjectID!, $data: UpdateTicketData!) {
      updateTicket(_id: $_id, data: $data) {
        _id
        random_id
        name
        is_active
        is_premium
        coin
      }
    }
  `,

  MESSAGE: () => gql`
    mutation SendTicketMessage(
      $ticket_id: ObjectID!
      $sender_id: ObjectID!
      $message: String!
    ) {
      sendTicketMessage(
        ticket_id: $ticket_id
        message: $message
        sender_id: $sender_id
      ) {
        _id
        text
        sender_id
        updatedAt
        createdAt
      }
    }
  `,

  CLOSE: () => gql`
    mutation CloseTicket($ticket_id: ObjectID!) {
      closeTicket(ticket_id: $ticket_id) {
        _id
      }
    }
  `,
};

export default TicketQueries;
