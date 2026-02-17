import { Pool } from "pg";
console.log("Connecting to DB with URL:", process.env.DB_URL)
export const db = new Pool({
  
  connectionString: "postgresql://postgres:Adarsh790@localhost/fueleu"
});
