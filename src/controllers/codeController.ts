
import type e = require("express");

const getCode = async (req: e.Request, res: e.Response) => {
  try {
    const { code, questionId, languageId   } = req.body;

    if (!code || !questionId) {
      return res.status(400).json({ message: "Code and Question ID are required" });
    }

    return res.status(200).json({ success: true, code, questionId });

  } catch (error) {
    console.error("Error in getCode:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { getCode };