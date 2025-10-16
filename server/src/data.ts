export type Task = {
  id: string;
  title: string;
  createdAt: string;
  columnId: string;
  description: string;
};

export type Column = {
  id: string;
  name: string;
  position: number;
};

export const columns: Column[] = [
  { id: "col-backlog", name: "Backlog", position: 0 },
  { id: "col-todo", name: "Todo", position: 1 },
  { id: "col-ongoing", name: "Ongoing", position: 2 },
  { id: "col-done", name: "Done", position: 3 },
];

export const tasks: Task[] = [
  {
    id: "t1",
    title: "Do something",
    createdAt: new Date().toISOString(),
    columnId: "col-backlog",
    description: "",
  },
  {
    id: "t2",
    title: "DO something else",
    createdAt: new Date().toISOString(),
    columnId: "col-todo",
    description: "",
  },
];
