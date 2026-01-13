//are you sure you want to cancel booking modal
import React from "react";
import { Modal, Box, Typography, Button } from "@mui/material";

//import WarningIcon from "@mui/icons-material/Warning";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};

export default function AreYouSure({ open, onClose, onConfirm }) {
  return (
    <div>
      <Modal
        open={open}
        onClose={onClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            <WarningAmberIcon sx={{ fontSize: 20, color: "red" }} /> Are you sure you want to cancel this booking?
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Your booking will be cancelled
          </Typography>
          <Button sx={{ mt: 2, backgroundColor: "green" }} variant="contained" onClick={onConfirm}>
            Yes
          </Button>
            <Button sx={{ mt: 2 , ml: 4, backgroundColor: "red" }} variant="contained" onClick={onClose}>
            No
          </Button>
        </Box>
      </Modal>
    </div>
  );
}
