import React, { useState } from "react";
import CarCard from "../components/CarCard";
import FilterSection from "../components/FilterSection";

const HomePage = () => {
  // Sample car data - later we'll fetch this from Django API
  const sampleCars = [
    {
      id: 1,
      make: "Toyota",
      model: "Camry",
      type: "sedan",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 65,
      image: "https://via.placeholder.com/300x200?text=Toyota+Camry",
    },
    {
      id: 2,
      make: "Honda",
      model: "CR-V",
      type: "suv",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 85,
      image: "https://via.placeholder.com/300x200?text=Honda+CR-V",
    },
    {
      id: 3,
      make: "Ford",
      model: "Focus",
      type: "hatchback",
      seats: 5,
      transmission: "manual",
      pricePerDay: 45,
      image: "https://via.placeholder.com/300x200?text=Ford+Focus",
    },
    {
      id: 4,
      make: "BMW",
      model: "X5",
      type: "luxury",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 120,
      image: "https://via.placeholder.com/300x200?text=BMW+X5",
    },
    {
      id: 5,
      make: "Tesla",
      model: "Model 3",
      type: "sedan",
      seats: 5,
      transmission: "automatic",
      pricePerDay: 95,
      image: "https://via.placeholder.com/300x200?text=Tesla+Model+3",
    },
    {
      id: 6,
      make: "Jeep",
      model: "Wrangler",
      type: "suv",
      seats: 4,
      transmission: "manual",
      pricePerDay: 75,
      image: "https://via.placeholder.com/300x200?text=Jeep+Wrangler",
    },
  ];

  const [cars, setCars] = useState(sampleCars);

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

  return (
    <div className="home-page">
      <FilterSection onFilter={handleFilter} />
      <div className="cars-grid">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} />
        ))}
      </div>
    </div>
  );
};

export default HomePage;
