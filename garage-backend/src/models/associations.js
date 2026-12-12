import Customer from './customer.model.js';
import Bike from './bike.model.js';

Customer.hasMany(Bike, {
  foreignKey: 'customer_id',
  as: 'bikes',
});

Bike.belongsTo(Customer, {
  foreignKey: 'customer_id',
  as: 'customer',
});