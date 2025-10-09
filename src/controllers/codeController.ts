import type { Request, Response } from "express";

const getCode = async (req: Request, res: Response) => {
  try {
    const { code } = req.body;

    if (!code) {
      return res.status(400).json({ message: "Code is required" });
    }

    return res.status(200).json({ success: true, code });
    
  } catch (error) {
    console.error("Error in getCode:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {getCode}