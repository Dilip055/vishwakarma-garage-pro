
import Service from '../models/service.model.js';

// GET /api/services
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.findAll({ where: { isActive: true }, order: [['id', 'ASC']] });
    return res.status(200).json({
      success: true,
      message: 'Services fetched successfully',
      data: services,
    });
  } catch (error) {
    console.error('Error fetching services:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch services' });
  }
};

// GET /api/services/:id
export const getServiceById = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service)
      return res.status(404).json({ success: false, message: 'Service not found' });

    return res.status(200).json({ success: true, data: service });
  } catch (error) {
    console.error('Error fetching service:', error);
    return res.status(500).json({ success: false, message: 'Failed to fetch service' });
  }
};

// POST /api/services
export const createService = async (req, res) => {
  try {
    const { name, description, price, durationMinutes } = req.body;
    if (!name?.trim() || !price || !durationMinutes || !description)
        return res.status(400).json({ success: false, message: 'Name, description, price, and duration are required' });

    const service = await Service.create({
      name: name.trim(),
      description: description.trim(),
      price,
      durationMinutes,
    });

    return res.status(201).json({
      success: true,
      message: 'Service created successfully',
      data: service,
    });
  } catch (error) {
    console.error('Error creating service:', error);
    return res.status(500).json({ success: false, message: 'Failed to create service' });
  }
};

