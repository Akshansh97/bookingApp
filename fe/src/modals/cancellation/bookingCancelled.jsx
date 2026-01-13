//booking cancellation modal
import React from "react";
import { Modal, Box, Typography, Button } from "@mui/material";
import CancelIcon from "@mui/icons-material/Cancel";
import axios from "axios";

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

export default function BookingCancelled({ open, onClose }) {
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
            <CancelIcon sx={{ fontSize: 20, color: "red" }} /> Booking Cancelled
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Your booking has been cancelled
          </Typography>
          <Button sx={{ mt: 2 }} variant="contained" onClick={onClose}>
            Close
          </Button>
        </Box>
      </Modal>
    </div>
  );
}
