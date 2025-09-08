import { Property } from '@/interfaces';
import Link from 'next/link'; // Import the Link component for navigation
import React from 'react';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  return (
    // Wrap the card in a Link to make it clickable
    <Link href={`/property/${property.id}`}>
      <div className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer">
        <img src={property.image} alt={property.name} className="w-full h-56 object-cover" />
        <div className="p-4 bg-white">
          <h3 className="font-bold text-lg truncate">{property.name}</h3>
          <p className="text-gray-600 text-sm">{property.address.city}, {property.address.country}</p>
          <div className="flex justify-between items-center mt-2">
            <p className="font-semibold">${property.price} <span className="font-normal text-gray-500">/ night</span></p>
            <p className="text-yellow-500 font-bold">★ {property.rating}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;