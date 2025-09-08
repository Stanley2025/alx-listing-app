// 1. You can now remove the axios import, as we are using fetch.
import { useEffect, useState } from "react";
import PropertyCard from "@/components/property/PropertyCard";
import { Property } from "@/interfaces";
import React from "react";

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);

  // 2. This is the completed useEffect hook.
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        // Use the browser's built-in fetch API to call your endpoint
        const response = await fetch("/api/properties");
        
        // Check if the response was successful (status code 200-299)
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        // Parse the JSON data from the response
        const data = await response.json();
        
        // Set the component's state with the fetched data
        setProperties(data);

      } catch (error) {
        console.error("Error fetching properties:", error);
      } finally {
        // This will run whether the fetch succeeded or failed
        setLoading(false);
      }
    };

    fetchProperties();
  }, []); // The empty array ensures this function runs only once when the page loads

  // 3. This is the completed loading state.
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-2xl font-semibold animate-pulse">Loading properties...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-4xl font-bold mb-8">Featured Properties</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  );
}