// order-handler.ts

type Order = {
  products: string[];
  total: number;
  directionSend?: string;
};

// Handler Interface
interface Handler {
  setNext(handler: Handler): Handler;
  handle(order: Order): string | null;
}

// Handler base
abstract class BaseHandler implements Handler {
  private nextHandler: Handler | null = null;

  public setNext(handler: Handler): Handler {
    this.nextHandler = handler;
    return handler;
  }

  public handle(order: Order): string | null {
    if (this.nextHandler) {
      return this.nextHandler.handle(order);
    }
    return null;
  }
}

// Handler 1: products validate 
class ProductosHandler extends BaseHandler {
  public handle(order: Order): string | null {
    if (!order.products || order.products.length === 0) {
      return 'Error: El pedido no tiene productos';
    }
    return super.handle(order);
  }
}

// Handler 2: Valida que el total major than 0
class TotalHandler extends BaseHandler {
  public handle(order: Order): string | null {
    if (order.total <= 0) {
      return 'Error: El total debe ser mayor a 0';
    }
    return super.handle(order);
  }
}

// Handler 3: Validate that 
class SendHandler extends BaseHandler {
  public handle(order: Order): string | null {
    if (!order.directionSend) {
      return 'Error: Falta la dirección de envío';
    }
    return super.handle(order);
  }
}

// Configurate 
const productosHandler = new ProductosHandler();
const totalHandler = new TotalHandler();
const envioHandler = new SendHandler();

productosHandler.setNext(totalHandler).setNext(envioHandler);

// order simulating
const orders: Order[] = [
  { products: [], total: 100, directionSend: 'Calle 123' },
  { products: ['Libro'], total: 0, directionSend: 'Calle 123' },
  { products: ['Camiseta'], total: 50 },
  { products: ['Laptop'], total: 999, directionSend: 'Av. Principal' },
];

for (const order of orders) {
  const result = productosHandler.handle(order) ?? 'Pedido válido y listo para enviar';
  console.log(result);
}
