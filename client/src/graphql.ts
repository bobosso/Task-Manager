import { gql } from "@apollo/client";

export const COLUMNS = gql`
  query Columns {
    columns {
      id
      name
      position
      tasks {
        id
        title
        createdAt
        columnId
        description
      }
    }
  }
`;

export const ADD_COLUMN = gql`
  mutation AddColumn($name: String!) {
    addColumn(name: $name) {
      id
      name
      position
    }
  }
`;

export const RENAME_COLUMN = gql`
  mutation RenameColumn($id: ID!, $name: String!) {
    renameColumn(id: $id, name: $name) {
      id
      name
    }
  }
`;

export const DELETE_COLUMN = gql`
  mutation DeleteColumn($id: ID!) {
    deleteColumn(id: $id)
  }
`;

export const ADD_TASK = gql`
  mutation AddTask($title: String!, $columnId: ID!) {
    addTask(title: $title, columnId: $columnId) {
      id
      title
      columnId
      description
    }
  }
`;

export const UPDATE_TASK = gql`
  mutation UpdateTask($title: String!, $description: String, $id: ID!) {
    updateTask(title: $title, description: $description, id: $id) {
      id
      title
      description
    }
  }
`;

export const MOVE_TASK = gql`
  mutation MoveTask($id: ID!, $toColumnId: ID!, $toIndex: Int) {
    moveTask(id: $id, toColumnId: $toColumnId, toIndex: $toIndex) {
      id
      columnId
    }
  }
`;

export const DELETE_TASK = gql`
  mutation DeleteTask($id: ID!) {
    deleteTask(id: $id)
  }
`;
