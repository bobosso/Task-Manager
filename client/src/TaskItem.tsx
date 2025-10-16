import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import { ListItem, ListItemText, Paper } from "@mui/material";
import { useMutations } from "./useMutations";
import { useState } from "react";
import { EditTaskDialog } from "./EditTaskDialog";
import { Menu } from "./Menu";

export type TaskType = {
  id: string;
  title: string;
  createdAt: string;
  columnId: string;
  description: string;
};

export function TaskItem({ id, title, columnId, description }: TaskType) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id,
    data: { type: "task", taskId: id, columnId },
  });
  const { deleteTask } = useMutations();
  const [isEditing, setIsEditing] = useState(false);

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const menuItems = [
    {
      label: "Edit",
      onClick: () => setIsEditing(true),
    },
    {
      label: "Delete",
      onClick: () => deleteTask({ variables: { id } }),
    },
  ];

  return (
    <>
      <Paper
        component="div"
        ref={setNodeRef}
        style={style}
        elevation={isDragging ? 6 : 1}
        sx={{ mb: 1, cursor: "grab" }}
        {...attributes}
        {...listeners}
      >
        <ListItem secondaryAction={<Menu items={menuItems} />}>
          <ListItemText primary={title} secondary={description} />
        </ListItem>
      </Paper>
      <EditTaskDialog
        onClose={() => setIsEditing(false)}
        open={isEditing}
        title={title}
        id={id}
      />
    </>
  );
}
