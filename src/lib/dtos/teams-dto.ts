// Define the TeamRole type (you may need to adjust this based on your actual implementation)
export type TeamRole = "member" | "admin" | "owner"; // Example roles

export interface TeamMemberResponse {
  source_team_id: number; // Using number for int64
  source_user_id: number; // Using number for int64
  role: TeamRole;
  joined_at: Date; // Using Date for time.Time
  // deletedAt?: Date; // Uncomment if you want to include DeletedAt
}
