import { 
  users, rentals, advertisers,
  type User, type InsertUser,
  type Rental, type InsertRental,
  type Advertiser, type InsertAdvertiser
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createRental(rental: InsertRental): Promise<Rental>;
  getAllRentals(): Promise<Rental[]>;
  
  createAdvertiser(advertiser: InsertAdvertiser): Promise<Advertiser>;
  getAllAdvertisers(): Promise<Advertiser[]>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createRental(insertRental: InsertRental): Promise<Rental> {
    const [rental] = await db
      .insert(rentals)
      .values(insertRental)
      .returning();
    return rental;
  }

  async getAllRentals(): Promise<Rental[]> {
    return await db.select().from(rentals).orderBy(rentals.createdAt);
  }

  async createAdvertiser(insertAdvertiser: InsertAdvertiser): Promise<Advertiser> {
    const [advertiser] = await db
      .insert(advertisers)
      .values(insertAdvertiser)
      .returning();
    return advertiser;
  }

  async getAllAdvertisers(): Promise<Advertiser[]> {
    return await db.select().from(advertisers).orderBy(advertisers.createdAt);
  }
}

export const storage = new DatabaseStorage();
