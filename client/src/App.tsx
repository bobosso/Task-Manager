import { type FormEvent, useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import { COLUMNS, ADD_COLUMN, MOVE_TASK } from "./graphql";
import {
  DndContext,
  PointerSensor,
  useSensors,
  useSensor,
  type DragEndEvent,
  closestCorners,
} from "@dnd-kit/core";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Column } from "./Column";
import type { TaskType } from "./TaskItem";

type Column = { id: string; name: string; position: number; tasks: TaskType[] };

type ColumnsData = { columns: Column[] };

export default function App() {
  const { data, loading, error } = useQuery<ColumnsData>(COLUMNS);
  const [addColumn] = useMutation(ADD_COLUMN, {
    refetchQueries: [{ query: COLUMNS }],
  });
  const [moveTask] = useMutation(MOVE_TASK, {
    refetchQueries: [{ query: COLUMNS }],
  });

  const [newColName, setNewColName] = useState("");

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  const cols = data?.columns ?? [];

  const handleAddColumn = async (e: FormEvent) => {
    e.preventDefault();
    if (!newColName) return;
    await addColumn({ variables: { name: newColName } });
    setNewColName("");
  };

  const onDragEnd = async (e: DragEndEvent) => {
    const { active, over } = e;
    if (!over) return;
    const draggedId = String(active.id);
    const overData = over.data?.current;
    const targetColumnId = overData?.columnId ?? String(over.id);
    await moveTask({
      variables: { id: draggedId, toColumnId: targetColumnId },
    });
  };

  if (loading) return <Typography sx={{ p: 2 }}>Loading…</Typography>;
  if (error)
    return (
      <Typography color="error" sx={{ p: 2 }}>
        Error: {error.message}
      </Typography>
    );
  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <Typography variant="h4" fontWeight={700}>
          Tasks Board
        </Typography>
        <Box
          component="form"
          onSubmit={handleAddColumn}
          sx={{ display: "flex", gap: 1 }}
        >
          <TextField
            size="small"
            label="New column"
            value={newColName}
            onChange={(e) => setNewColName(e.target.value)}
          />
          <Button type="submit" variant="contained">
            Add
          </Button>
        </Box>
      </Stack>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragEnd={onDragEnd}
      >
        <Grid container spacing={2} columns={cols.length || 1}>
          {cols.map((col) => (
            <Grid key={col.id} size={{ xs: 1 }}>
              <Column {...col} />
            </Grid>
          ))}
        </Grid>
      </DndContext>
    </Container>
  );
}
