import { z } from "zod";

export const SearchIntentSchema = z.object({
  origin: z.string().nullable(),
  destination: z.string().nullable(),
  departureDate: z.string().nullable(),
  returnDate: z.string().nullable(),
  layoverMinHours: z.number().nullable(),
  layoverMaxHours: z.number().nullable(),
  preferredLayoverCities: z.array(z.string()),
  mustLeaveAirport: z.boolean(),
  oneTicketOnly: z.boolean(),
});

export type SearchIntent = z.infer<typeof SearchIntentSchema>;

