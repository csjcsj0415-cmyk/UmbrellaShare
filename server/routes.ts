import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRentalSchema, insertAdvertiserSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  
  app.post("/api/rentals", async (req, res) => {
    try {
      const validatedData = insertRentalSchema.parse(req.body);
      const rental = await storage.createRental(validatedData);
      res.json(rental);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/rentals", async (req, res) => {
    try {
      const rentals = await storage.getAllRentals();
      res.json(rentals);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/advertisers", async (req, res) => {
    try {
      const validatedData = insertAdvertiserSchema.parse(req.body);
      const advertiser = await storage.createAdvertiser(validatedData);
      res.json(advertiser);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  });

  app.get("/api/advertisers", async (req, res) => {
    try {
      const advertisers = await storage.getAllAdvertisers();
      res.json(advertisers);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/admin/login", async (req, res) => {
    const { username, password } = req.body;
    
    if (username === "admin" && password === "980415") {
      res.json({ success: true });
    } else {
      res.status(401).json({ success: false, message: "Invalid credentials" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
