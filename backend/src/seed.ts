import { connectDatabase } from './config/database';
import { Client } from './models/client';
import { Invoice } from './models/invoice';

async function seed() {
  await connectDatabase();

  await Promise.all([
    Client.deleteMany({}),
    Invoice.deleteMany({}),
  ]);

  const clients = await Client.insertMany([
    { name: 'Ferney Vanegas', email: 'ferneyvanegas@gmail.com' },
    { name: 'Carlos López', email: 'carlos@example.com' },
    { name: 'Ana Martínez', email: 'ana@example.com' },
  ]);

  const now = new Date();

  await Invoice.insertMany([
    { clientId: clients[0]._id, amount: 1500, dueDate: new Date(now.getTime() - 15 * 86400000), status: 'primerrecordatorio' },
    { clientId: clients[0]._id, amount: 800, dueDate: new Date(now.getTime() - 5 * 86400000), status: 'pagada' },
    { clientId: clients[1]._id, amount: 2500, dueDate: new Date(now.getTime() - 30 * 86400000), status: 'segundorecordatorio' },
    { clientId: clients[1]._id, amount: 1200, dueDate: new Date(now.getTime() - 10 * 86400000), status: 'pagada' },
    { clientId: clients[2]._id, amount: 3200, dueDate: new Date(now.getTime() - 20 * 86400000), status: 'primerrecordatorio' },
    { clientId: clients[2]._id, amount: 600, dueDate: new Date(now.getTime() - 25 * 86400000), status: 'segundorecordatorio' },
    { clientId: clients[2]._id, amount: 900, dueDate: new Date(now.getTime() - 3 * 86400000), status: 'pagada' },
  ]);

  console.log('Seed completed: 3 clients and 7 invoices created');
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
