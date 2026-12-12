import express from 'express';
import { createCustomer, getAllCustomers, getCustomerById, updateCustomer, deleteCustomer } from '../controllers/customer.controller.js';


const router = express.Router();

// Create a new customer
router.post('/', createCustomer);

// Get all customers
router.get('/', getAllCustomers);

// Get a customer by ID
router.get('/:id', getCustomerById);

// Update a customer
router.put('/:id', updateCustomer);

// Delete a customer
router.delete('/:id', deleteCustomer);

export default router;