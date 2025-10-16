import { Menu as MenuIcon } from "@mui/icons-material";
import { IconButton, MenuItem, Menu as MuiMenu } from "@mui/material";
import { useState } from "react";

type MenuItemType = {
  label: string;
  onClick: () => void;
};

type MenuProps = {
  items: MenuItemType[];
};

export const Menu = ({ items }: MenuProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <>
      <IconButton onClick={handleClick}>
        <MenuIcon />
      </IconButton>
      <MuiMenu
        id="long-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        {items.map((option) => (
          <MenuItem key={option.label} onClick={option.onClick}>
            {option.label}
          </MenuItem>
        ))}
      </MuiMenu>
    </>
  );
};
