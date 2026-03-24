import mongoose from "mongoose";

const SeatSchema = new mongoose.Schema({
    seat_id: { type: Number },
    type: { type: String },
    booked: { type: Boolean },
});

const BusSchema = new mongoose.Schema({
    busId: { type: String, required: true, unique: true },
    from: { type: String, required: true },
    to: { type: String, required: true },
    departureTime: { type: Date, required: true },
    arrivalTime: { type: Date, required: true },
    duration: { type: String, required: true },
    availableSeats: { type: Number, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    company: { type: String, required: true },
    busType: { type: String, required: true },
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    badges: [{ type: String }],
    seats:[[SeatSchema]],
   
});



const Bus = mongoose.model("Bus", BusSchema);

export default Bus;