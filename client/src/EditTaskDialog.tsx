import {
  Box,
  Button,
  Dialog,
  DialogTitle,
  Stack,
  TextField,
} from "@mui/material";
import { useState, type FormEvent } from "react";
import { useMutations } from "./useMutations";

type EditTaskProps = {
  onClose: () => void;
  open: boolean;
  title: string;
  id: string;
};

export const EditTaskDialog = ({ onClose, open, title, id }: EditTaskProps) => {
  const [newTitle, setNewTitle] = useState(title);
  const [newDescription, setNewDescription] = useState("");
  const { updateTask } = useMutations();
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    updateTask({
      variables: { id, title: newTitle, description: newDescription },
    });
    onClose();
  };
  return (
    <Dialog onClose={onClose} open={open}>
      <DialogTitle>Edit task</DialogTitle>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        p={2}
        minWidth={"500px"}
      >
        <Stack spacing={2}>
          <TextField
            label="Title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            required
            fullWidth
          />
          <TextField
            label="Description"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            required
            multiline
            fullWidth
          />
          <Button type="submit" variant="contained" disabled={!newTitle.trim()}>
            Save
          </Button>
        </Stack>
      </Box>
    </Dialog>
  );
};
