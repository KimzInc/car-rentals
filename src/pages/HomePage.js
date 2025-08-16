import React, { useEffect, useState } from "react";
import CarCard from "../components/CarCard";
import FilterSection from "../components/FilterSection";
import { useNavigate } from "react-router-dom";
import { handleRentalSubmission } from "../services/rentalService";
import api from "../services/api";

const HomePage = () => {
  const navigate = useNavigate();
  const [notification, setNotification] = useState(null);

  // Sample car data using your actual images

  const sampleCars = [
    {
      id: 1,
      make: "Mazda",
      model: "CX-30",
      type: "suv",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 70,
      image: "/cars/Mazda/Mazda_CX-30_2020.jpg",
      featured: true,
      year: 2020,
      fuelType: "Gasoline",
      mileage: 40000,
      //location: "Yokohama, Japan",
    },
    {
      id: 2,
      make: "Volvo",
      model: "XC60",
      type: "suv",
      seats: 7,
      transmission: "automatic",
      pricePerDay: 100,
      image: "/cars/Volvo/Volvo_XC60_T5_2018.jpg",
      featured: true,
      year: 2018,
      fuelType: "Gasoline",
      mileage: 33000,
      //location: "Incheon, Korea",
    },
    {
      id: 3,
      make: "Honda",
      model: "Civic Type R",
      type: "sport",
      seats: 5,
      transmission: "manual",
      pricePerDay: 60,
      image: "/cars/Honda/Honda_Civic_Type_R_Base_2024.jpg",
      featured: true,
      year: 2024,
      fuelType: "Gasoline",
      mileage: 33000,
      //location: "Incheon, Korea",
    },
    {
      id: 4,
      make: "Toyota",
      model: "RAV4",
      type: "suv",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 50,
      image: "/cars/Toyota/Toyota_RAV4_2018.jpg",
      featured: false,
      year: 2018,
      fuelType: "Gasoline",
      mileage: 50000,
      //location: "Hakata, Japan",
    },
    {
      id: 5,
      make: "Ford",
      model: "Explorer",
      type: "suv",
      seats: 6,
      transmission: "automatic",
      pricePerDay: 90,
      image: "/cars/Ford/Ford_Explorer_Limited_2020.jpg",
      featured: false,
      year: 2020,
      fuelType: "Gasoline",
      mileage: 19000,
      //location: "Tokyo, Japan",
    },
    {
      id: 6,
      make: "Lexus",
      model: "ES250",
      type: "sedan",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 120,
      image: "/cars/Lexus/Lexus_ES_250_2021.jpg",
      featured: true,
      year: 2021,
      fuelType: "Gasoline",
      mileage: 33000,
      //location: "Singapore",
    },
    {
      id: 7,
      make: "Audi",
      model: "S4",
      type: "hatchback",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 80,
      image: "/cars/Audi/Audi_S4_Prestige_2018.jpg",
      featured: false,
      year: 2018,
      fuelType: "Gasoline",
      mileage: 2000,
      //location: "Hiroshima, Japan",
    },
    {
      id: 8,
      make: "Subaru",
      model: "Ascent",
      type: "suv",
      seats: 7,
      transmission: "automatic",
      pricePerDay: 50,
      image: "/cars/Subaru/Subaru_Ascent_Onyx_2024.jpg",
      featured: true,
      year: 2024,
      fuelType: "Gasoline",
      mileage: 2000,
      //location: "New York, USA",
    },
    {
      id: 9,
      make: "Land Rover",
      model: "Range Rover Velar",
      type: "luxury",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 150,
      image:
        "/cars/Land-Rover/Land_Rover_Range_Rover_Velar_P250_SE_R-Dynamic_2024.jpg",
      featured: true,
      year: 2024,
      fuelType: "Gasoline",
      mileage: 2000,
      //location: "London, UK",
    },
    {
      id: 10,
      make: "Nissan",
      model: "Rogue",
      type: "suv",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 40,
      image: "/cars/Nissan/Nissan_Rogue_SL_2024.jpg",
      featured: false,
      year: 2024,
      fuelType: "Gasoline",
      mileage: 2000,
      //location: "Dubai, UAE",
    },
  ];

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const response = await api.get("/cars/");
        setCars(response.data);
      } catch (error) {
        console.error("Error fetching cars:", error);
        // Fallback to sample cars if API fails (remove in production)
        setCars(sampleCars);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleFilter = (filters) => {
    let filteredCars = [...sampleCars];

    if (filters.carType) {
      filteredCars = filteredCars.filter((car) => car.type === filters.carType);
    }

    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split("-").map(Number);
      if (max) {
        filteredCars = filteredCars.filter(
          (car) => car.pricePerDay >= min && car.pricePerDay <= max
        );
      } else {
        filteredCars = filteredCars.filter((car) => car.pricePerDay >= min);
      }
    }

    if (filters.transmission) {
      filteredCars = filteredCars.filter(
        (car) => car.transmission === filters.transmission
      );
    }

    setCars(filteredCars);
  };

  const handleRental = async (rentalData) => {
    try {
      await handleRentalSubmission(
        rentalData,
        navigate, // Pass navigate function
        (rental) => {
          setNotification({
            type: "success",
            message: `Successfully rented ${rental.car.make} ${rental.car.model}`,
          });
        },
        (error) => {
          setNotification({
            type: "error",
            message: error.message,
          });
        }
      );
    } catch (error) {
      setNotification({
        type: "error",
        message: error.message,
      });
    }
  };

  return (
    <div className="home-page">
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      <FilterSection onFilter={handleFilter} />

      {loading ? (
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading cars...</p>
        </div>
      ) : (
        <div className="cars-grid">
          {cars.map((car) => (
            <CarCard key={car.id} car={car} onRentSubmit={handleRental} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
