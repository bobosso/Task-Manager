import { useMutation } from "@apollo/client/react";
import {
  ADD_COLUMN,
  ADD_TASK,
  COLUMNS,
  DELETE_COLUMN,
  DELETE_TASK,
  MOVE_TASK,
  RENAME_COLUMN,
  UPDATE_TASK,
} from "./graphql";

export const useMutations = () => {
  const [addColumn] = useMutation(ADD_COLUMN, {
    refetchQueries: [{ query: COLUMNS }],
  });
  const [renameColumn] = useMutation(RENAME_COLUMN, {
    refetchQueries: [{ query: COLUMNS }],
  });
  const [deleteColumn] = useMutation(DELETE_COLUMN, {
    refetchQueries: [{ query: COLUMNS }],
  });
  const [addTask] = useMutation(ADD_TASK, {
    refetchQueries: [{ query: COLUMNS }],
  });
  const [updateTask] = useMutation(UPDATE_TASK, {
    refetchQueries: [{ query: COLUMNS }],
  });
  const [moveTask] = useMutation(MOVE_TASK, {
    refetchQueries: [{ query: COLUMNS }],
  });
  const [deleteTask] = useMutation(DELETE_TASK, {
    refetchQueries: [{ query: COLUMNS }],
  });

  return {
    addColumn,
    addTask,
    moveTask,
    updateTask,
    deleteTask,
    deleteColumn,
    renameColumn,
  };
};
