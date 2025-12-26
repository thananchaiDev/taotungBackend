import { Elysia, t } from 'elysia';
import { db, schema } from '../db';
import { eq, desc } from 'drizzle-orm';

export const ordersRoutes = new Elysia({ prefix: '/orders' })
  // Get all orders
  .get('/', () => {
    const orders = db.select().from(schema.orders)
      .orderBy(desc(schema.orders.createdAt))
      .all();

    return {
      success: true,
      orders: orders.map(order => ({
        ...order,
        items: JSON.parse(order.items)
      }))
    };
  })

  // Get order by ID
  .get('/:id', ({ params: { id } }) => {
    const orders = db.select().from(schema.orders)
      .where(eq(schema.orders.id, id))
      .all();

    const order = orders[0];

    if (!order) {
      return {
        success: false,
        error: 'Order not found'
      };
    }

    return {
      success: true,
      order: {
        ...order,
        items: JSON.parse(order.items)
      }
    };
  })

  // Create new order
  .post('/', ({ body }) => {
    const orderId = crypto.randomUUID();
    const orderData = {
      id: orderId,
      orderNumber: body.orderNumber,
      total: body.total,
      cashier: body.cashier,
      items: JSON.stringify(body.items)
    };

    db.insert(schema.orders).values(orderData).run();

    return {
      success: true,
      order: {
        ...orderData,
        items: body.items
      }
    };
  }, {
    body: t.Object({
      orderNumber: t.String(),
      total: t.Number(),
      cashier: t.String(),
      items: t.Array(t.Any())
    })
  })

  // Get today's orders
  .get('/today/summary', () => {
    const today = new Date().toISOString().split('T')[0];

    const allOrders = db.select().from(schema.orders).all();

    const todayOrders = allOrders.filter(order => {
      const orderDate = order.createdAt?.split('T')[0];
      return orderDate === today;
    });

    const totalSales = todayOrders.reduce((sum, order) => sum + order.total, 0);

    return {
      success: true,
      summary: {
        totalOrders: todayOrders.length,
        totalSales: totalSales,
        orders: todayOrders.map(order => ({
          ...order,
          items: JSON.parse(order.items)
        }))
      }
    };
  })

  // Delete order
  .delete('/:id', ({ params: { id } }) => {
    db.delete(schema.orders).where(eq(schema.orders.id, id)).run();

    return {
      success: true,
      message: 'Order deleted successfully'
    };
  });
