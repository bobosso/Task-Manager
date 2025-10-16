import {
  Paper,
  Box,
  Typography,
  Select,
  MenuItem,
  Button,
  type SelectChangeEvent,
  TextField,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import { TaskItem, type TaskType } from "./TaskItem";
import { useDroppable } from "@dnd-kit/core";
import { useMemo, useState, type FormEvent } from "react";
import { useMutations } from "./useMutations";
import { Menu } from "./Menu";
import { EditColumnDialog } from "./EditColumnDialog";

type ColumnType = {
  id: string;
  name: string;
  position: number;
  tasks: TaskType[];
};

const sortOptions = [
  { value: "title", label: "Name" },
  { value: "createdAt", label: "Created At" },
];

export const Column = ({ name, tasks, id }: ColumnType) => {
  const { addTask, deleteColumn } = useMutations();
  const { setNodeRef, isOver } = useDroppable({
    id,
    data: { type: "column", columnId: id },
  });
  const [sortBy, setSortBy] = useState(sortOptions[0].value);
  const [reverse, setReverse] = useState(false);
  const handleSort = (e: SelectChangeEvent) => {
    setSortBy(e.target.value as string);
  };
  const [isEditing, setIsEditing] = useState(false);

  const [newTaskTitle, setNewTaskTitle] = useState("");
  const handleAddTask = async (e: FormEvent) => {
    e.preventDefault();
    const title = newTaskTitle;
    if (!title) return;
    await addTask({ variables: { title, columnId: id } });
    setNewTaskTitle("");
  };

  const sortedTasks = useMemo(() => {
    const sortFn = (a: TaskType, b: TaskType) => {
      const aValue = a[sortBy as keyof TaskType];
      const bValue = b[sortBy as keyof TaskType];

      return aValue.localeCompare(bValue);
    };
    const initialSorted = [...tasks].sort(sortFn);
    if (reverse) {
      initialSorted.reverse();
    }
    return initialSorted;
  }, [reverse, sortBy, tasks]);

  const menuItems = [
    {
      label: "Edit",
      onClick: () => setIsEditing(true),
    },
    {
      label: "Delete",
      onClick: () => deleteColumn({ variables: { id } }),
    },
  ];

  return (
    <>
      <Paper
        ref={setNodeRef}
        sx={{
          p: 2,
          minHeight: 280,
          bgcolor: isOver ? "action.hover" : undefined,
        }}
        elevation={2}
      >
        <Box>
          <Box
            flexDirection={"row"}
            display={"flex"}
            justifyContent={"space-between"}
          >
            <Typography variant="h6" sx={{ mb: 1 }}>
              {name}
            </Typography>
            <Menu items={menuItems} />
          </Box>
          <FormControlLabel
            labelPlacement="start"
            control={
              <Select value={sortBy} onChange={handleSort}>
                {sortOptions.map((option) => (
                  <MenuItem value={option.value}>{option.label}</MenuItem>
                ))}
              </Select>
            }
            label="Order by"
          />

          <FormControlLabel
            labelPlacement="start"
            control={
              <Checkbox value={reverse} onChange={() => setReverse(!reverse)} />
            }
            label="Reverse order"
          />
        </Box>
        <Box
          component="form"
          onSubmit={handleAddTask}
          sx={{ display: "flex", gap: 1, mb: 1 }}
        >
          <TextField
            size="small"
            label={`Add to ${name}`}
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            fullWidth
          />
          <Button type="submit" variant="outlined" disabled={!newTaskTitle}>
            Add
          </Button>
        </Box>

        <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
          {sortedTasks.map((t) => (
            <TaskItem
              key={t.id}
              id={t.id}
              title={t.title}
              columnId={id}
              createdAt={t.createdAt}
              description={t.description}
            />
          ))}
        </Box>
      </Paper>
      <EditColumnDialog
        onClose={() => setIsEditing(false)}
        open={isEditing}
        name={name}
        id={id}
      />
    </>
  );
};
