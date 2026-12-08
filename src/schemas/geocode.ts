import { z } from "zod";

export const GeocodeSchema = z.array(
    z.object({
        name: z.string(),
        local_names: z
            .record(z.string(), z.string())
            .optional(), // Handles dynamic language codes + internal fields (ascii, feature_name)
        lat: z.number(),
        lon: z.number(),
        country: z.string(),
        state: z.string().optional(), // Only returned where available
    })
);

// Direct & Reverse geocoding endpoints return an array of matching locations
export const GeocodingResponseSchema = z.array(GeocodeSchema);

// // Inferred TypeScript types for your React components/hooks
// export type GeocodingLocation = z.infer<typeof GeocodingLocationSchema>;
// export type GeocodingResponse = z.infer<typeof GeocodingResponseSchema>;