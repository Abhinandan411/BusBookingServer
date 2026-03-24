import dotenv from "dotenv";
import mongoose from "mongoose";
import { buses, generateSeats, locations } from "./seedData.js";
import Bus from "./models/bus.js";

dotenv.config();

const generateRandomTime = (baseData) => {
    const hour = Math.floor(Math.random() * 12) + 6;
    const minute = Math.random() > 0.5 ? 30 : 0;

    const dateTime = new Date(baseData)
    dateTime.setHours(hour, minute, 0, 0);

    return dateTime;
}

async function seedDataBase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("db connected");
        
        await Bus.deleteMany({});
        console.log("Old Bus data deleted ");

        const busesToinsert = [];
        for (let i = 0; i < locations.length; i++) {
            for (let j = i + 1; j < locations.length; j++) {
                const from = locations[i];
                const to = locations[j];
                const baseDate = new Date();

                for(let dayOffset = 0; dayOffset < 7; dayOffset++) {
                    const travelDate = new Date(baseDate);
                    travelDate.setDate(baseDate.getDate() + dayOffset);

                    const returnDate = new Date(travelDate);
                    returnDate.setDate(travelDate.getDate() + 1);

                    buses.forEach((bus) => {
                        const departureTime = generateRandomTime(travelDate);
                        const arrivalTime = generateRandomTime(travelDate);
                        
                        busesToinsert.push({
                            busId: `${bus.busId}_${from}_${to}_${dayOffset}`,
                            from,
                            to,
                            departureTime,
                            arrivalTime,
                            duration:"9h 30m",
                            availableSeats:28,
                            price: bus.price,
                            originalPrice: bus.originalPrice,
                            company: bus.company,
                            busType: bus.busType,
                            rating: bus.rating,
                            totalReviews: bus.totalReviews,
                            badges: bus.badges,
                            seats: generateSeats()
                        })

                         busesToinsert.push({
                            busId: `${bus.busId}_${to}_${from}_${dayOffset+1}`,
                            from: to,
                            to: from,
                            departureTime:generateRandomTime(returnDate),
                            arrivalTime:generateRandomTime(returnDate),
                            duration:"9h 30m",
                            availableSeats:28,
                            price: bus.price,
                            originalPrice: bus.originalPrice,
                            company: bus.company,
                            busType: bus.busType,
                            rating: bus.rating,
                            totalReviews: bus.totalReviews,
                            badges: bus.badges,
                            seats: generateSeats()
                        })


                    })
                }


            }
        }

        await Bus.insertMany(busesToinsert);
        console.log("Bus data inserted successfully");


    }
    catch (error) {
        console.log(error);
    }
}

seedDataBase();