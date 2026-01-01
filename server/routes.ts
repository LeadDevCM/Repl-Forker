import type { Express } from "express";
import { type Server } from "http";
import { storage } from "./storage";
import { insertEmailSignupSchema, insertPartnerContactSchema } from "@shared/schema";
import { z } from "zod";
import { sendPartnerContactEmail, sendEmailSignupNotification } from "./email";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Email signup endpoint
  app.post("/api/email-signup", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertEmailSignupSchema.parse(req.body);
      
      // Check if email already exists
      const existingSignup = await storage.getEmailSignupByEmail(validatedData.email);
      if (existingSignup) {
        return res.status(400).json({ 
          message: "This email is already registered for updates!" 
        });
      }
      
      // Create new email signup
      const emailSignup = await storage.createEmailSignup(validatedData);
      
      // Send email notification
      const emailSent = await sendEmailSignupNotification({
        email: validatedData.email
      });
      
      if (!emailSent) {
        console.error("Failed to send email signup notification");
        // Still return success since the signup was saved
      }
      
      res.status(201).json({ 
        message: "Successfully signed up for updates!",
        email: emailSignup.email
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: error.errors[0].message 
        });
      }
      
      res.status(500).json({ 
        message: "An error occurred while signing up. Please try again." 
      });
    }
  });

  // Get all email signups (for admin purposes)
  app.get("/api/email-signups", async (req, res) => {
    try {
      const signups = await storage.getAllEmailSignups();
      res.json(signups);
    } catch (error) {
      res.status(500).json({ 
        message: "An error occurred while fetching signups." 
      });
    }
  });

  // Partner contact endpoint
  app.post("/api/partner-contact", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertPartnerContactSchema.parse(req.body);
      
      // Store the contact in database
      const partnerContact = await storage.createPartnerContact(validatedData);
      
      // Send email notification
      const emailSent = await sendPartnerContactEmail({
        contactName: validatedData.contactName,
        email: validatedData.email,
        companyName: validatedData.companyName,
        phone: validatedData.phone,
        website: validatedData.website,
        message: validatedData.message
      });
      
      if (!emailSent) {
        console.error("Failed to send partner contact email");
        // Still return success since the contact was saved
      }
      
      res.status(201).json({ 
        message: "Thank you for your interest! We'll be in touch soon.",
        id: partnerContact.id
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: error.errors[0].message 
        });
      }
      
      res.status(500).json({ 
        message: "An error occurred while submitting your contact form. Please try again." 
      });
    }
  });

  // Get all partner contacts (for admin purposes)
  app.get("/api/partner-contacts", async (req, res) => {
    try {
      const contacts = await storage.getAllPartnerContacts();
      res.json(contacts);
    } catch (error) {
      res.status(500).json({ 
        message: "An error occurred while fetching partner contacts." 
      });
    }
  });

  return httpServer;
}
