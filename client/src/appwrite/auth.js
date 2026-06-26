// appwrite.service.js

import { Client, Account, ID } from "appwrite";
import conf from "../conf/conf";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client.setEndpoint(conf.appwriteUrl).setProject(conf.projectId);

    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create({
        userId: ID.unique(),
        email: email,
        password: password,
        name: name,
      });

      if (userAccount) {
        return this.login({ email, password });
      } else {
        return userAccount;
      }
    } catch (error) {
      console.log("Appwrite Service :: Create Account :: Error : ", error);
      throw error;
    }
  }

  async login({ email, password }) {
    try {
      const user = await this.account.createEmailPasswordSession({
        email: email,
        password: password,
      });
      return user;
    } catch (error) {
      console.log("Appwrite Service :: Login :: Error : ", error);
      throw error;
    }
  }

  async getCurrentUser() {
    try {
      const user = await this.account.get();
      return user;
    } catch (error) {
      console.log("Appwrite Service :: Get Current User :: Error : ", error);
      //   throw error;
    }
    return null;
  }

  async logout() {
    try {
      await this.account.deleteSessions();
    } catch (error) {
      console.log("Appwrite Service :: Logout User :: Error : ", error);
      throw error;
    }
  }
}

const authService = new AuthService();

export default authService;
