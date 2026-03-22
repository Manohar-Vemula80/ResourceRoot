import Equipment from "../Model/Equipment.js";

// GET /api/equipment
export const getEquipment = async (req, res) => {
  const { category, availability } = req.query;

  const query = {};
  if (category) query.category = category;
  if (availability) query.available = availability === "true";

  const equipment = await Equipment.find(query);
  res.json(equipment);
};

// POST /api/equipment
// POST /api/equipment
export const addEquipment = async (req, res) => {
  try {
    const { name, category } = req.body;
    // status defaults to Available in Schema usually, but let's be explicit
    const equipment = await Equipment.create({ 
      name, 
      category, 
      status: "Available" 
    });
    
    // Return the object so the frontend gets the NEW _id from MongoDB
    res.status(201).json({ message: "Equipment added", equipment });
  } catch (error) {
    res.status(500).json({ message: "Failed to add equipment" });
  }
};
// PUT /api/equipment/:id
export const updateEquipment = async (req, res) => {
  const equipment = await Equipment.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json({ message: "Equipment updated", equipment });
};

// DELETE /api/equipment/:id
export const deleteEquipment = async (req, res) => {
  await Equipment.findByIdAndDelete(req.params.id);
  res.json({ message: "Equipment deleted" });
};
export const getAllEquipment = async (req, res) => {
  try {
    // This finds EVERYTHING regardless of status
    const equipment = await Equipment.find({}); 
    res.status(200).json(equipment);
  } catch (error) {
    res.status(500).json({ message: "Error fetching catalog" });
  }
};