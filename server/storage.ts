import { users, emailSignups, partnerContacts, type User, type InsertUser, type EmailSignup, type InsertEmailSignup, type PartnerContact, type InsertPartnerContact } from "@shared/schema";

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Email signup methods
  createEmailSignup(emailSignup: InsertEmailSignup): Promise<EmailSignup>;
  getEmailSignupByEmail(email: string): Promise<EmailSignup | undefined>;
  getAllEmailSignups(): Promise<EmailSignup[]>;
  
  // Partner contact methods
  createPartnerContact(partnerContact: InsertPartnerContact): Promise<PartnerContact>;
  getAllPartnerContacts(): Promise<PartnerContact[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private emailSignups: Map<number, EmailSignup>;
  private partnerContacts: Map<number, PartnerContact>;
  private userCurrentId: number;
  private emailCurrentId: number;
  private partnerCurrentId: number;

  constructor() {
    this.users = new Map();
    this.emailSignups = new Map();
    this.partnerContacts = new Map();
    this.userCurrentId = 1;
    this.emailCurrentId = 1;
    this.partnerCurrentId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.userCurrentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createEmailSignup(insertEmailSignup: InsertEmailSignup): Promise<EmailSignup> {
    const id = this.emailCurrentId++;
    const emailSignup: EmailSignup = { 
      ...insertEmailSignup, 
      id,
      createdAt: new Date()
    };
    this.emailSignups.set(id, emailSignup);
    return emailSignup;
  }

  async getEmailSignupByEmail(email: string): Promise<EmailSignup | undefined> {
    return Array.from(this.emailSignups.values()).find(
      (signup) => signup.email === email,
    );
  }

  async getAllEmailSignups(): Promise<EmailSignup[]> {
    return Array.from(this.emailSignups.values());
  }

  async createPartnerContact(insertPartnerContact: InsertPartnerContact): Promise<PartnerContact> {
    const id = this.partnerCurrentId++;
    const partnerContact: PartnerContact = { 
      ...insertPartnerContact, 
      id,
      createdAt: new Date(),
      phone: insertPartnerContact.phone || null,
      website: insertPartnerContact.website || null
    };
    this.partnerContacts.set(id, partnerContact);
    return partnerContact;
  }

  async getAllPartnerContacts(): Promise<PartnerContact[]> {
    return Array.from(this.partnerContacts.values());
  }
}

export const storage = new MemStorage();
