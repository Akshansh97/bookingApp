import {
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  emphasize,
  Container
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import EventSeatIcon from "@mui/icons-material/EventSeat";
import axios from "axios";
import { useState } from "react";
import AreYouSure from "../modals/confirmation/areYouSure";
import BookingConfirmed from "../modals/confirmation/bookingConfirmed";

export default function TripCard({ trip }) {
  console.log(trip);
  const [capacity, setCapacity] = useState(trip.capacity);
  const [openConfirmedModal, setOpenConfirmedModal] = useState(false);
  const [openConfirmModal, setOpenConfirmModal] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);

  async function BookSeat() {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user) {
      alert("Please login to book a seat");
      return;
    }
    console.log(user.email, trip._id);

    await axios.post("http://localhost:8888/api/bookings", {
      email: user.email,
      tripId: trip._id,
    });
    setCapacity((prev) => prev - 1);
    setOpenConfirmedModal(true);
  }
  return (
    <Container>
      <Card sx={{ mb: 2 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={3}>
              <Typography variant="h6">
                {trip.from} → {trip.to}
              </Typography>
              <Typography color="text.secondary">{trip.operators}</Typography>
            </Grid>

            <Grid item xs={6} md={2}>
              <Typography>{trip.departure}</Typography>
              <Typography color="text.secondary">Departure</Typography>
            </Grid>

            <Grid item xs={6} md={2}>
              <Typography>{trip.arrival}</Typography>
              <Typography color="text.secondary">Arrival</Typography>
            </Grid>

            <Grid item xs={6} md={2}>
              <Typography>
                <StarIcon fontSize="small" /> {trip.rating}
              </Typography>
            </Grid>

            <Grid item xs={6} md={1}>
              <Typography>
                <EventSeatIcon /> {capacity}
              </Typography>
            </Grid>

            <Grid item xs={12} md={2}>
              <Typography variant="h6">₹{trip.price}</Typography>
              <Button
                variant="contained"
                fullWidth
                disabled={capacity === 0}
                onClick={BookSeat}
              >
                Book Seat
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
      <AreYouSure
        open={openConfirmModal}
        onClose={() => setOpenConfirmModal(false)}
        onConfirm={BookSeat}
      />
      <BookingConfirmed
        open={openConfirmedModal}
        onClose={() => setOpenConfirmedModal(false)}
      />
    </Container>
  );
}
