import {
  Container,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Box,
} from "@mui/material";
import { useState, useEffect } from "react";
import axios from "axios";
import BookingCancelled from "../modals/cancellation/bookingCancelled.jsx";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import StarIcon from "@mui/icons-material/Star";
import DateRangeIcon from "@mui/icons-material/DateRange";
import StatusIcon from "@mui/icons-material/CheckCircleOutline";
import AreYouSure from "../modals/cancellation/areYouSure.jsx";

export default function Profile() {
  const [bookings, setBookings] = useState([]);
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const [openCancelledModal, setOpenCancelledModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [cancelledSeat, setCancelledSeat] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) return;

    axios
      .get("http://localhost:8888/api/bookings/" + user.email)
      .then((res) => {
        setBookings(res.data);
      });
  }, []);

  const confirmCancelBooking = () => {
    if (!selectedBooking) return;

    axios
      .get("http://localhost:8888/api/bookings/cancel/" + selectedBooking._id)
      .then(() => {
        setBookings((prev) =>
          prev.filter((b) => b._id !== selectedBooking._id)
        );
        setCancelledSeat(selectedBooking.seat);
        setOpenConfirmModal(false);
        setOpenCancelledModal(true);
        setSelectedBooking(null);
      });
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        My Bookings
      </Typography>

      {bookings.map((b) => (
        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={4}>
                <Typography variant="h6">
                  {b.tripId.from} → {b.tripId.to}
                </Typography>
                <Typography color="text.secondary">
                  {b.tripId.operators}
                </Typography>
              </Grid>
            </Grid>
            <Grid container spacing={2} alignItems="center" sx={{ mt: 1 }}>
              <Grid item xs={6} md={2}>
                <Typography>{b.tripId.departure}</Typography>
                <Typography color="text.secondary">Departure</Typography>
              </Grid>
              <Grid item xs={6} md={2}>
                <Typography>{b.tripId.arrival}</Typography>
                <Typography color="text.secondary">Arrival</Typography>
              </Grid>
              <Grid item xs={6} md={2}>
                <Typography>
                  <StarIcon /> {b.tripId.rating}
                </Typography>
              </Grid>
              <Grid item xs={6} md={2}>
                <Typography><EventSeatIcon />  {b.seat}</Typography>
              </Grid>
              <Grid item xs={12} md={2}>
                <Typography>
                  <DateRangeIcon /> {b.tripId.date}
                </Typography>
              </Grid>
              <Grid item xs={12} md={2}>
                <Typography color="green">
                  <StatusIcon /> CONFIRMED
                </Typography>
              </Grid>
            </Grid>
            <Button
              variant="contained"
              color="error"
              onClick={() => {
                setSelectedBooking(b);
                setOpenConfirmModal(true);
              }}
              sx={{ mt: 2 }}
            >
              Cancel Booking
            </Button>
          </CardContent>
        </Card>
      ))}

      <AreYouSure
        open={openConfirmModal}
        onClose={() => setOpenConfirmModal(false)}
        onConfirm={confirmCancelBooking}
      />

      <BookingCancelled
        open={openCancelledModal}
        seat={cancelledSeat}
        onClose={() => setOpenCancelledModal(false)}
      />
    </Container>
  );
}
