export function placeOrder(user: User | undefined, order: Order | undefined): string {
  if (user) {
    if (user.active) {
      if (order) {
        const id = submit(user.id, order);
        audit(user.id, id);
        notify(user.email, id);
        return id;
      } else {
        return "missing-order";
      }
    } else {
      return "inactive";
    }
  } else {
    return "anonymous";
  }
}

interface User { id: string; email: string; active: boolean }
interface Order { sku: string; qty: number }
declare function submit(user: string, order: Order): string;
declare function audit(user: string, id: string): void;
declare function notify(email: string, id: string): void;
