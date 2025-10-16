import { gql } from "graphql-tag";
import {
  tasks,
  columns,
  type Task as TaskT,
  type Column as ColumnT,
} from "./data.js";

const sortByPos = <T extends { position: number }>(arr: T[]) =>
  arr.sort((a, b) => a.position - b.position);

export const typeDefs = gql`
  type Task {
    id: ID!
    title: String!
    createdAt: String!
    columnId: ID!
    description: String
  }

  type Column {
    id: ID!
    name: String!
    position: Int!
    tasks: [Task!]!
  }

  type Query {
    columns: [Column!]!
    column(id: ID!): Column
    tasks: [Task!]!
  }

  type Mutation {
    addColumn(name: String!): Column!
    renameColumn(id: ID!, name: String!): Column!
    deleteColumn(id: ID!): Boolean!

    addTask(title: String!, columnId: ID!): Task!
    moveTask(id: ID!, toColumnId: ID!, toIndex: Int): Task!
    updateTask(id: ID!, title: String!, description: String): Task!
    deleteTask(id: ID!): Boolean!
  }
`;

export const resolvers = {
  Column: {
    tasks: (col: ColumnT) => tasks.filter((t) => t.columnId === col.id),
  },
  Query: {
    columns: () => sortByPos(columns),
    column: (_: unknown, { id }: { id: string }) =>
      columns.find((c) => c.id === id) || null,
    tasks: () => tasks,
  },
  Mutation: {
    addColumn: (_: unknown, { name }: { name: string }): ColumnT => {
      const position = columns.length
        ? Math.max(...columns.map((c) => c.position)) + 1
        : 0;
      const col: ColumnT = { id: crypto.randomUUID(), name, position };
      columns.push(col);
      return col;
    },
    renameColumn: (
      _: unknown,
      { id, name }: { id: string; name: string }
    ): ColumnT => {
      const c = columns.find((c) => c.id === id);
      if (!c) throw new Error("Column not found");
      c.name = name;
      return c;
    },
    deleteColumn: (_: unknown, { id }: { id: string }): boolean => {
      const idx = columns.findIndex((c) => c.id === id);
      if (idx === -1) return false;
      for (let i = tasks.length - 1; i >= 0; i--)
        if (tasks[i].columnId === id) tasks.splice(i, 1);
      columns.splice(idx, 1);
      return true;
    },
    addTask: (
      _: unknown,
      { title, columnId }: { title: string; columnId: string }
    ): TaskT => {
      const col = columns.find((c) => c.id === columnId);
      if (!col) throw new Error("Column not found");
      const task: TaskT = {
        id: crypto.randomUUID(),
        title,
        createdAt: new Date().toISOString(),
        columnId,
        description: "",
      };
      tasks.push(task);
      return task;
    },
    updateTask: (
      _: unknown,
      {
        title,
        description,
        id,
      }: { title: string; description: string; id: string }
    ): TaskT => {
      const t = tasks.find((t) => t.id === id);
      if (!t) throw new Error("Task not found");

      t.title = title;
      t.description = description;

      return t;
    },
    moveTask: (
      _: unknown,
      { id, toColumnId }: { id: string; toColumnId: string }
    ): TaskT => {
      const t = tasks.find((t) => t.id === id);
      if (!t) throw new Error("Task not found");
      const targetCol = columns.find((c) => c.id === toColumnId);
      if (!targetCol) throw new Error("Target column not found");

      t.columnId = toColumnId;

      return t;
    },
    deleteTask: (_: unknown, { id }: { id: string }): boolean => {
      const idx = tasks.findIndex((t) => t.id === id);
      if (idx === -1) return false;
      tasks.splice(idx, 1);
      return true;
    },
  },
};
