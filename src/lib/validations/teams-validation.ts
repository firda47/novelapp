import { z } from "zod";
// Define the Zod schema for TeamMembers
export const TeamMembersSchema = z.object({
  source_team_id: z.number().int().positive(), // Ensure it's a positive integer
  source_user_id: z.number().int().positive(), // Ensure it's a positive integer
  role: z.enum(["member", "admin", "owner"]), // Adjust based on your TeamRole definition
  joined_at: z.date(), // Ensure it's a valid date
  // deletedAt: z.date().optional(), // Uncomment if you want to include DeletedAt
});
