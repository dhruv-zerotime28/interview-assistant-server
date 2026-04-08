import {getAllRoles} from "../services/index.js";
import { Response } from "express";

export const getAllRolesController = async (req: Request,res:Response) => {
  try {
    const roles = await getAllRoles();
    res.json({message: "Roles fetched successfully", data : roles});
  } catch (error) {
    console.error("Error fetching roles:", error);
    throw error;
  }
};