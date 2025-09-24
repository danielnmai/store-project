'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Order, CartItem, CustomerInfo } from '@/types';
import { dummyOrders } from '@/data';

interface OrdersState {
  orders: Order[];
}

type OrdersAction = 
  | {
      type: 'ADD_ORDER';
      payload: { customerInfo: CustomerInfo; items: CartItem[] };
    }
  | {
      type: 'UPDATE_ORDER_STATUS';
      payload: { orderId: string; status: Order['status'] };
    };

const OrdersContext = createContext<{
  state: OrdersState;
  dispatch: React.Dispatch<OrdersAction>;
} | null>(null);

const ordersReducer = (state: OrdersState, action: OrdersAction): OrdersState => {
  switch (action.type) {
    case 'ADD_ORDER':
      const newOrder: Order = {
        id: Date.now().toString(),
        customerInfo: action.payload.customerInfo,
        items: action.payload.items,
        total: action.payload.items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0),
        status: 'pending',
        createdAt: new Date(),
      };
      return {
        ...state,
        orders: [newOrder, ...state.orders],
      };
    case 'UPDATE_ORDER_STATUS':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.orderId
            ? { ...order, status: action.payload.status }
            : order
        ),
      };
    default:
      return state;
  }
};

export const OrdersProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(ordersReducer, {
    orders: dummyOrders,
  });

  return (
    <OrdersContext.Provider value={{ state, dispatch }}>
      {children}
    </OrdersContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrdersContext);
  if (!context) {
    throw new Error('useOrders must be used within an OrdersProvider');
  }
  return context;
};
