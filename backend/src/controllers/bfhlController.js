import { buildGraph } from "../utils/graphUtils.js";

export const processData = (req, res) => {
  try {
    const { data } = req.body;

    const result = buildGraph(data);

    res.json({
      user_id: "yourname_ddmmyyyy",
      email_id: "yourcollege@email.com",
      college_roll_number: "yourroll",
      ...result
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};