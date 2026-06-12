/** یک آیتم داخل سفارش (ذخیره به صورت JSON در دیتابیس) */
export interface OrderLineItem {
  menuItemId: number;
  name: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}