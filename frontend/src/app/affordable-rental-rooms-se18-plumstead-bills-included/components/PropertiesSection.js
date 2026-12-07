"use client";

import React, { useEffect, useState } from "react";
import PropertyCardSkeleton from "@/app/find-a-room/components/PropertyCardSkeleton";
import PropertyCard from "@/app/find-a-room/components/PropertyCard";

const PropertiesSection = () => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await fetch(
          // Search by postcode district: listings store "SE18 2BA" etc. but
          // their address/title rarely contains the word "Plumstead".
          `${process.env.NEXT_PUBLIC_API_URL}/listings/search?search=SE18`
        );

        const data = await response.json();

        if (data.success) {
          setRooms(data.listings);
        }
      } catch (error) {
        console.error("Error fetching rooms:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRooms();
  }, []);

  return (
    <section className="py-20 px-5 md:px-12 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-2">
            <h3 className="text-[#FF6B35] font-bold text-sm uppercase tracking-[3px]">
              Available Rooms
            </h3>

            <h2 className="text-[32px] md:text-[42px] font-semibold text-[#1A2332] font-playfair">
              List of Rental Rooms in Plumstead SE18, London
            </h2>
          </div>
        </div>

        {/* Listings */}
        <div className="grid grid-cols-1 gap-6">
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <PropertyCardSkeleton key={index} />
            ))
          ) : rooms.length > 0 ? (
            rooms.map((item) => (
              <PropertyCard key={item._id} data={item} />
            ))
          ) : (
            <div className="text-center py-20 bg-white rounded-[32px] border border-dashed border-gray-200">
              <div className="mb-4 text-4xl">🏘️</div>
              <p className="text-[#1A2332] font-semibold">
                No rooms currently listed.
              </p>
              <p className="text-gray-500 text-sm">
                Please check back later for new properties in Plumstead.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PropertiesSection;