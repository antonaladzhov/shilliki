"use client";

import Link from "next/link";
import { Property } from "@/lib/types";
import { formatPrice, formatRating } from "@/lib/utils";
import { Bed, Bath, Users, Star } from "lucide-react";
import ImgWithFallback from "@/components/ui/img-with-fallback";
import { motion } from "framer-motion";

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <Link href={property.href} className="group block">
        <div className="overflow-hidden rounded-2xl shadow-sm transition-all group-hover:shadow-xl bg-white">
          <div className="aspect-[4/3] overflow-hidden">
            <ImgWithFallback
              src={property.imageUrl || "https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&dpr=1"}
              alt={property.imageAlt}
              width={800}
              height={600}
              className="h-full w-full object-cover transition-transform group-hover:scale-105"
            />
          </div>
          
          <div className="p-4">
            <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
              {property.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-3">
              {property.location}
            </p>
            
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Bed className="h-4 w-4" />
                  <span>{property.beds}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Bath className="h-4 w-4" />
                  <span>{property.baths}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4" />
                  <span>{property.guests}</span>
                </div>
              </div>
              
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-medium">{formatRating(4.8)}</span>
              </div>
            </div>
            
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
