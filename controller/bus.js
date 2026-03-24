import Bus from "../models/bus.js";

export const getBusDetails = async (req, res) => {
    try {
        const { busId } = req.params;
        if (!busId) {
            return res.status(400).json({ error: "BusId is required" });
        }
        const bus = await Bus.findOne({ busId });
        if (!bus) {
            return res.status(404).json({ error: "Bus not found" });
        }

        res.status(200).json({
            success: true,
            data: {
                busId: bus.busId,
                from: bus.from,
                to: bus.to,
                departureTime: bus.departureTime,
                arrivalTime: bus.arrivalTime,
                duration: bus.duration,
                availableSeats: bus.availableSeats,
                price: bus.price,
                originalPrice: bus.originalPrice,
                company: bus.company,
                busType: bus.busType,
                rating: bus.rating,
                totalReviews: bus.totalReviews,
                badges: bus.badges,
                seats: bus.seats
            }
        })
    } catch (error) {
        console.log("Error in getting bus details", error);
        return res.status(500).json({ error: error.message });
    }
};

export const searchBuses = async (req, res) => {
    try {
        const { from, to, date } = req.query;
        if (!from || !to || !date) {
            return res.status(400).json({ error: "From, To and Date are required" });
        }

        const selectedDate = new Date(date);
        const startOfDay = new Date(selectedDate.setHours(0, 0, 0, 0));
        const endOfDay = new Date(selectedDate.setHours(23, 59, 59, 999));
       
        const buses = await Bus.find({ from, to, departureTime: { $gte: startOfDay, $lte: endOfDay } });
        res.status(200).json({
            success: true,
            data: {
                buses
            }
        })
       
    } catch (error) {
        console.log("Error in searching buses", error);
        return res.status(500).json({ error: error.message });
    }
};