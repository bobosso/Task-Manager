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

type EditColumnProps = {
  onClose: () => void;
  open: boolean;
  name: string;
  id: string;
};

export const EditColumnDialog = ({
  onClose,
  open,
  name,
  id,
}: EditColumnProps) => {
  const [newName, setNewName] = useState(name);
  const { renameColumn } = useMutations();
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    renameColumn({ variables: { id, name: newName } });
    onClose();
  };
  return (
    <Dialog onClose={onClose} open={open}>
      <DialogTitle>Update name</DialogTitle>
      <Box
        component="form"
        onSubmit={handleSubmit}
        noValidate
        p={2}
        minWidth={"200px"}
      >
        <Stack spacing={2}>
          <TextField
            label="Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
            fullWidth
          />
          <Button type="submit" variant="contained" disabled={!newName.trim()}>
            Save
          </Button>
        </Stack>
      </Box>
    </Dialog>
  );
};
