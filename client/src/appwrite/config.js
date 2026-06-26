import { Client, ID, TablesDB, Storage, Query } from "appwrite";
import conf from "../conf/conf";

export class Service {
  client = new Client();
  tablesDB;
  storage;

  constructor() {
    this.client.setEndpoint(conf.appwriteUrl).setProject(conf.projectId);

    this.tablesDB = new TablesDB(this.client);
    this.storage = new Storage(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.tablesDB.createRow(
        conf.databaseId,
        conf.tableId,
        ID.unique(),
        {
          title,
          content,
          featuredImage,
          status,
          userId: slug,
        },
      );
    } catch (error) {
      console.log("Appwrite Service :: Create Post :: Error : ", error);
      throw error;
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      return await this.tablesDB.updateRow(
        conf.databaseId,
        conf.tableId,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
        },
      );
    } catch (error) {
      console.log("Appwrite Service :: Update Post :: Error : ", error);
      throw error;
    }
  }

  async deletePost(slug) {
    try {
      await this.tablesDB.deleteRow(conf.databaseId, conf.tableId, slug);
      return true;
    } catch (error) {
      console.log("Appwrite Service :: Delete Post :: Error : ", error);
      return false;
    }
  }

  async getPost(slug) {
    try {
      return await this.tablesDB.getRow(conf.databaseId, conf.tableId, slug);
    } catch (error) {
      console.log("Appwrite Service :: Get Post :: Error : ", error);
      return false;
    }
  }

  async getAllPosts(queries = [Query.equal("status", "Active")]) {
    try {
      return await this.tablesDB.listRows(
        conf.databaseId,
        conf.tableId,
        queries,
      );
    } catch (error) {
      console.log("Appwrite Service :: Get All Posts :: Error : ", error);
      return false;
    }
  }

  //File Uploads

  async uploadFile(file) {
    try {
      await this.storage.createFile(conf.bucketId, ID.unique(), file);
      return true;
    } catch (error) {
      console.log("Appwrite Service :: Upload File :: Error : ", error);
      return false;
    }
  }

  async deleteFile(fileId) {
    try {
      await this.storage.deleteFile(conf.bucketId, fileId);
      return true;
    } catch (error) {
      console.log("Appwrite Service :: Delete File :: Error : ", error);
      return false;
    }
  }

  async getFilePreview(fileId) {
    try {
      return await this.storage.getFilePreview(conf.bucketId, fileId);
    } catch (error) {
      console.log("Appwrite Service :: File Preview :: Error : ", error);
      return false;
    }
  }
}

const service = new Service();

export default service;
