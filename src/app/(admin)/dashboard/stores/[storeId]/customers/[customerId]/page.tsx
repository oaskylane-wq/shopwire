'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Users, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Separator } from '@/components/ui/separator';
import type { Customer, Order, OrderStatus } from '@/types';

const statusVariants: Record<OrderStatus, 'default' | 'secondary' | 'destructive' | 'success' | 'warning'> = {
  pending: 'warning',
  paid: 'success',
  processing: 'default',
  shipped: 'default',
  delivered: 'success',
  cancelled: 'destructive',
};

export default function StoreCustomerDetailPage({ params }: { params: Promise<{ storeId: string; customerId: string }> }) {
  const { storeId, customerId } = React.use(params);
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCustomer() {
      try {
        const res = await fetch(`/api/stores/${storeId}/customers/${customerId}`);
        const json = await res.json();
        if (json.data) {
          setCustomer(json.data);
        }
      } catch {
        // Failed to fetch
      } finally {
        setLoading(false);
      }
    }
    fetchCustomer();
  }, [storeId, customerId]);

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-3xl font-bold text-zinc-100">Customer Details</h1>
        <p className="text-zinc-500">Loading...</p>
      </div>
    );
  }

  if (!customer) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <Link href={`/dashboard/stores/${storeId}/customers`}>
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold text-zinc-100">Customer Not Found</h1>
        </div>
        <div className="empty-state">
          <Users className="empty-state-icon" />
          <h2 className="empty-state-title">Customer not found</h2>
          <p className="empty-state-description">
            This customer may have been removed or does not exist.
          </p>
          <Link href={`/dashboard/stores/${storeId}/customers`}>
            <Button>Back to Customers</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center space-x-4">
        <Link href={`/dashboard/stores/${storeId}/customers`}>
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold text-zinc-100">
            {customer.name || 'Unnamed Customer'}
          </h1>
          <p className="text-sm text-zinc-500">{customer.email}</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-zinc-500">Name</p>
              <p className="text-sm font-medium text-zinc-100">{customer.name || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-zinc-500">Email</p>
              <p className="text-sm font-medium text-zinc-100">{customer.email}</p>
            </div>
            <div>
              <p className="text-sm text-zinc-500">Phone</p>
              <p className="text-sm font-medium text-zinc-100">{customer.phone || 'N/A'}</p>
            </div>
            <div>
              <p className="text-sm text-zinc-500">Customer Since</p>
              <p className="text-sm font-medium text-zinc-100">
                {new Date(customer.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Addresses */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Addresses</CardTitle>
          </CardHeader>
          <CardContent>
            {!customer.addresses || customer.addresses.length === 0 ? (
              <p className="text-sm text-zinc-500">No addresses on file</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {customer.addresses.map((addr) => (
                  <div key={addr.id} className="p-3 rounded-lg bg-zinc-900 text-sm text-zinc-300 space-y-1">
                    <p className="font-medium text-zinc-100">
                      {addr.name}
                      {addr.isDefault && (
                        <Badge variant="secondary" className="ml-2 text-xs">Default</Badge>
                      )}
                    </p>
                    <p>{addr.line1}</p>
                    {addr.line2 && <p>{addr.line2}</p>}
                    <p>{addr.city}, {addr.state} {addr.postalCode}</p>
                    <p>{addr.country}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Order History */}
      <Card>
        <CardHeader>
          <CardTitle>Order History</CardTitle>
        </CardHeader>
        <CardContent>
          {!customer.orders || customer.orders.length === 0 ? (
            <p className="text-sm text-zinc-500">No orders yet</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Order</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customer.orders.map((order: Order) => (
                  <TableRow key={order.id}>
                    <TableCell className="font-medium text-zinc-100">
                      {order.orderNumber}
                    </TableCell>
                    <TableCell>
                      {new Date(order.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariants[order.status]}>
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      ${Number(order.totalAmount).toFixed(2)}
                    </TableCell>
                    <TableCell className="text-right">
                      <Link href={`/dashboard/stores/${storeId}/orders/${order.id}`}>
                        <Button variant="ghost" size="icon">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
