// src/components/RecentRecommendations.jsx
import React, { useEffect, useState } from "react";

import { getAllBikes } from "../store/services/bikeServices";
import { getAllCars } from "../store/services/carServices";
import { getAllMobiles } from "../store/services/mobileServices";
import { getAllLaptops } from "../store/services/laptopServices";

export default function RecentRecommendations() {
  const [data, setData] = useState({
    bikes: [],
    cars: [],
    mobiles: [],
    laptops: [],
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAll = async () => {
      try {
        const [bikes, cars, mobiles, laptops] = await Promise.all([
          getAllBikes(),
          getAllCars(),
          getAllMobiles(),
          getAllLaptops(),
        ]);

        const getLatestTwo = (list) =>
          list
            ?.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
            .slice(0, 2);

        setData({
          bikes: getLatestTwo(bikes),
          cars: getLatestTwo(cars),
          mobiles: getLatestTwo(mobiles),
          laptops: getLatestTwo(laptops),
        });
      } catch (err) {
        console.error("Failed to load recommendations", err);
      } finally {
        setLoading(false);
      }
    };

    loadAll();
  }, []);

  if (loading)
    return <p className="text-center py-10">Loading recommendations…</p>;

  return (
    <section className="container mx-auto px-4 py-12">
      <h2 className="text-3xl font-bold mb-10 text-center">
        Latest Recommendations
      </h2>

      {Object.entries(data).map(([category, items]) => (
        <CategoryBlock key={category} title={category} items={items} />
      ))}
    </section>
  );
}
function CategoryBlock({ title, items }) {
  if (!items.length) return null;

  return (
    <div className="mb-12">
      <h3 className="text-2xl font-semibold mb-4 capitalize">{title}</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((item) => {
          const image =
            item.images?.[0]?.image_link ||
            "https://via.placeholder.com/350x230?text=No+Image";

          return (
            <div
              key={item.id || item.bike_id || item.car_id}
              className="bg-white rounded-xl shadow hover:shadow-xl transition hover:-translate-y-1"
            >
              <img
                src={image}
                className="h-48 w-full object-cover rounded-t-xl"
                alt=""
              />
              <div className="p-4">
                <p className="text-blue-600 font-bold text-lg">
                  ₹{" "}
                  {item.price?.toLocaleString() || item.prize?.toLocaleString()}
                </p>
                <h4 className="font-semibold mt-1">
                  {item.brand} {item.model}
                </h4>
                <p className="text-sm text-gray-500 mt-1">
                  {item.manufactureYear || "Year N/A"} •{" "}
                  {item.kilometersDriven
                    ? `${item.kilometersDriven} km`
                    : "N/A"}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
