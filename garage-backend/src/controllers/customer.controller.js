
import Customer from '../models/customer.model.js';

// CREATE customer
export const createCustomer = async (req, res) => {
  try {
    const { full_name, phone, email } = req.body;

    if (!full_name?.trim() || !phone?.trim())
      return res.status(400).json({ success: false, message: 'Full name and phone are required' });

    const customer = await Customer.create({
      full_name: full_name.trim(),
      phone: phone.trim(),
      email: email?.trim() || null,
    });

    return res.status(201).json({
      success: true,
      message: 'Customer created successfully',
      data: customer,
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError')
      return res.status(409).json({ success: false, message: 'This phone number is already registered' });

    return res.status(500).json({ success: false, message: 'Failed to create customer' });
  }
};

// GET all customers
export const getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.findAll({
      order: [['created_at', 'DESC']],
    });

    return res.status(200).json({
      success: true,
      data: customers,
    });
  } catch (error) {
    console.error('Get customers error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch customers',
    });
  }
};

// GET customer by ID
export const getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
    }

    return res.status(200).json({
      success: true,
      data: customer,
    });
  } catch (error) {
    console.error('Get customer error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to fetch customer',
    });
  }
};

// UPDATE customer
export const updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
    }

    const { full_name, phone, email } = req.body;

    if (
      full_name !== undefined &&
      (typeof full_name !== 'string' || !full_name.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Full name cannot be empty',
      });
    }

    if (
      phone !== undefined &&
      (typeof phone !== 'string' || !phone.trim())
    ) {
      return res.status(400).json({
        success: false,
        message: 'Phone cannot be empty',
      });
    }

    if (email !== undefined && email !== null && typeof email !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Email must be a string or null',
      });
    }

    await customer.update({
      ...(full_name !== undefined && {
        full_name: full_name.trim(),
      }),
      ...(phone !== undefined && { phone: phone.trim() }),
      ...(email !== undefined && {
        email: email?.trim() || null,
      }),
    });

    return res.status(200).json({
      success: true,
      message: 'Customer updated successfully',
      data: customer,
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({
        success: false,
        message: 'This phone number is already registered',
      });
    }

    console.error('Update customer error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to update customer',
    });
  }
};

// DELETE customer
export const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByPk(req.params.id);

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found',
      });
    }

    await customer.destroy();

    return res.status(200).json({
      success: true,
      message: 'Customer deleted successfully',
    });
  } catch (error) {
    console.error('Delete customer error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to delete customer',
    });
  }
};
