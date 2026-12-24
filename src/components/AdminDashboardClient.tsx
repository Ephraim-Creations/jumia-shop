'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Box,
  CheckCircle2,
  Edit3,
  Package,
  Plus,
  ShoppingBag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { CATEGORIES, formatPrice } from '@/data/products';

interface AdminProduct {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice: number;
  discountBadge: string;
  rating: number;
  description: string;
  image: string;
  stock: number;
  isFlashSale: boolean;
}

interface AdminOrder {
  id: number;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  deliveryLocation: string;
  deliveryNote: string | null;
  paymentMethod: string;
  paymentStatus: string;
  orderStatus: string;
  totalAmount: number;
  createdAt: string;
  items: {
    id: number;
    productName: string;
    quantity: number;
    lineTotal: number;
  }[];
}

interface AdminCustomer {
  id: string;
  name: string;
  email: string;
  role: string;
  emailVerified: boolean;
  defaultLocation: string | null;
  createdAt: string;
}

interface AdminDashboardClientProps {
  initialProducts: AdminProduct[];
  initialOrders: AdminOrder[];
  customers: AdminCustomer[];
}

const PRODUCT_CATEGORIES = CATEGORIES.filter((c) => c !== 'All products');

const EMPTY_FORM = {
  name: '',
  category: PRODUCT_CATEGORIES[0],
  price: '',
  oldPrice: '',
  stock: '25',
  image:
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80&auto=format&fit=crop',
  description: '',
  isFlashSale: false,
};

export function AdminDashboardClient({
  initialProducts,
  initialOrders,
  customers,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<'products' | 'orders' | 'customers'>(
    'products'
  );
  const [products, setProducts] = useState<AdminProduct[]>(initialProducts);
  const [orders, setOrders] = useState<AdminOrder[]>(initialOrders);

  // Product modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  // KPIs
  const totalRevenue = orders
    .filter((o) => o.orderStatus !== 'cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter((o) => o.orderStatus === 'pending').length;

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
    setModalOpen(true);
  };

  const openEditModal = (p: AdminProduct) => {
    setEditingId(p.id);
    setForm({
      name: p.name,
      category: p.category as (typeof PRODUCT_CATEGORIES)[number],
      price: String(p.price),
      oldPrice: String(p.oldPrice),
      stock: String(p.stock),
      image: p.image,
      description: p.description,
      isFlashSale: p.isFlashSale,
    });
    setFormError('');
    setModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError('');
    setSaving(true);

    try {
      const payload = {
        name: form.name,
        category: form.category,
        price: Number(form.price),
        oldPrice: Number(form.oldPrice || form.price),
        stock: Number(form.stock || 25),
        image: form.image,
        description: form.description,
        isFlashSale: form.isFlashSale,
      };

      const url = editingId ? `/api/products/${editingId}` : '/api/products';
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok) {
        setFormError(data.error || 'Could not save product.');
        setSaving(false);
        return;
      }

      if (editingId) {
        setProducts((prev) =>
          prev.map((item) => (item.id === editingId ? data.product : item))
        );
      } else {
        setProducts((prev) => [...prev, data.product]);
      }

      setModalOpen(false);
      router.refresh();
    } catch {
      setFormError('Network error while saving product.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (id: number, name: string) => {
    if (!window.confirm(`Delete "${name}" from SokoHub?`)) return;
    const res = await fetch(`/api/products/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      router.refresh();
    }
  };

  const handleOrderStatusChange = async (
    orderId: number,
    orderStatus: string
  ) => {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderStatus }),
    });
    if (res.ok) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, orderStatus } : o))
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[10px] font-bold tracking-[1.2px] text-[#9a571b] uppercase">
            Store Administration
          </p>
          <h1 className="mt-0.5 font-display text-2xl font-extrabold text-[#313133] sm:text-3xl">
            SokoHub Admin Dashboard
          </h1>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 rounded-[4px] bg-[#f68b1e] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e07b15]"
        >
          <Plus className="h-4 w-4" />
          Add New Product
        </button>
      </div>

      {/* KPI cards */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-[6px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <p className="text-[11px] font-semibold text-[#75757a]">
            Total Revenue
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-[#313133]">
            {formatPrice(totalRevenue)}
          </p>
        </div>
        <div className="rounded-[6px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <p className="text-[11px] font-semibold text-[#75757a]">
            Total Orders
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-[#313133]">
            {orders.length}{' '}
            <span className="text-xs font-semibold text-[#bc5d00]">
              ({pendingOrders} pending)
            </span>
          </p>
        </div>
        <div className="rounded-[6px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <p className="text-[11px] font-semibold text-[#75757a]">
            Catalog Products
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-[#313133]">
            {products.length}
          </p>
        </div>
        <div className="rounded-[6px] bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
          <p className="text-[11px] font-semibold text-[#75757a]">
            Registered Users
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-[#313133]">
            {customers.length}
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-[#e6e6e8]">
        {[
          { key: 'products', label: `Products (${products.length})`, icon: Box },
          {
            key: 'orders',
            label: `Orders (${orders.length})`,
            icon: ShoppingBag,
          },
          {
            key: 'customers',
            label: `Customers (${customers.length})`,
            icon: Users,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = tab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => setTab(item.key as typeof tab)}
              className={`inline-flex items-center gap-1.5 border-b-2 px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                active
                  ? 'border-[#f68b1e] text-[#bc5d00]'
                  : 'border-transparent text-[#66666b] hover:text-[#313133]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Products Table */}
      {tab === 'products' && (
        <section className="overflow-x-auto rounded-[6px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
          <table className="w-full min-w-[720px] text-left text-xs">
            <thead className="border-b border-[#ececee] bg-[#fafafa] text-[11px] font-bold text-[#75757a] uppercase">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Flash Sale</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eeeeee]">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-[#fafafa]">
                  <td className="px-4 py-3 font-semibold text-[#313133]">
                    {p.name}
                  </td>
                  <td className="px-4 py-3 text-[#66666b]">{p.category}</td>
                  <td className="px-4 py-3">
                    <span className="font-bold text-[#313133]">
                      {formatPrice(p.price)}
                    </span>{' '}
                    <span className="text-[11px] text-[#99999d] line-through">
                      {formatPrice(p.oldPrice)}
                    </span>
                  </td>
                  <td className="px-4 py-3">{p.stock}</td>
                  <td className="px-4 py-3">
                    {p.isFlashSale ? (
                      <span className="rounded-full bg-[#fff4e8] px-2 py-0.5 text-[10px] font-bold text-[#bc5d00]">
                        Active
                      </span>
                    ) : (
                      <span className="text-[#99999d]">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEditModal(p)}
                        className="inline-flex items-center gap-1 rounded border border-[#dedee1] px-2.5 py-1 text-[11px] font-semibold text-[#313133] hover:border-[#f68b1e] hover:text-[#bc5d00]"
                      >
                        <Edit3 className="h-3 w-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(p.id, p.name)}
                        className="inline-flex items-center gap-1 rounded border border-[#dedee1] px-2.5 py-1 text-[11px] font-semibold text-[#b42318] hover:border-[#b42318]"
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Orders List */}
      {tab === 'orders' && (
        <section className="space-y-3">
          {orders.length === 0 ? (
            <div className="rounded-[6px] bg-white p-10 text-center text-sm text-[#75757a]">
              <Package className="mx-auto mb-2 h-8 w-8 text-[#c4c4c8]" />
              No customer orders yet.
            </div>
          ) : (
            orders.map((order) => (
              <article
                key={order.id}
                className="rounded-[6px] bg-white p-5 shadow-[0_1px_4px_rgba(0,0,0,0.04)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eeeeee] pb-3">
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#313133]">
                      {order.orderNumber} · {order.customerName}
                    </p>
                    <p className="text-xs text-[#75757a]">
                      {order.customerEmail} · {order.deliveryLocation}
                      {order.deliveryNote ? ` (${order.deliveryNote})` : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded bg-[#f5f5f6] px-2 py-1 text-[11px] font-semibold text-[#515156] uppercase">
                      {order.paymentMethod} · {order.paymentStatus}
                    </span>
                    <select
                      aria-label={`Update status for ${order.orderNumber}`}
                      value={order.orderStatus}
                      onChange={(e) =>
                        handleOrderStatusChange(order.id, e.target.value)
                      }
                      className="rounded-[4px] border border-[#dedee1] bg-white px-2.5 py-1 text-xs font-bold text-[#313133] outline-none focus:border-[#f68b1e]"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <strong className="font-display text-sm font-extrabold text-[#bc5d00]">
                      {formatPrice(order.totalAmount)}
                    </strong>
                  </div>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#515156]">
                  {order.items.map((i) => (
                    <span key={i.id}>
                      {i.productName} × {i.quantity} ({formatPrice(i.lineTotal)})
                    </span>
                  ))}
                </div>
              </article>
            ))
          )}
        </section>
      )}

      {/* Customers Table */}
      {tab === 'customers' && (
        <section className="overflow-x-auto rounded-[6px] bg-white shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="border-b border-[#ececee] bg-[#fafafa] text-[11px] font-bold text-[#75757a] uppercase">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Verified</th>
                <th className="px-4 py-3">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eeeeee]">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 font-semibold text-[#313133]">
                    {c.name}
                  </td>
                  <td className="px-4 py-3 text-[#515156]">{c.email}</td>
                  <td className="px-4 py-3 uppercase">{c.role}</td>
                  <td className="px-4 py-3">
                    {c.emailVerified ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#27703a]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Yes
                      </span>
                    ) : (
                      <span className="text-[#99999d]">Pending</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-[#66666b]">
                    {c.defaultLocation || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Create / Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-[6px] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#eeeeee] pb-3">
              <h2 className="font-display text-lg font-bold text-[#313133]">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-full p-1 text-[#75757a] hover:bg-[#f1f1f2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-bold text-[#313133]">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-[4px] border border-[#dedee1] px-3 py-2 text-sm outline-none focus:border-[#f68b1e]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#313133]">
                    Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target
                          .value as (typeof PRODUCT_CATEGORIES)[number],
                      })
                    }
                    className="w-full rounded-[4px] border border-[#dedee1] px-3 py-2 text-sm outline-none focus:border-[#f68b1e]"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#313133]">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: e.target.value })
                    }
                    className="w-full rounded-[4px] border border-[#dedee1] px-3 py-2 text-sm outline-none focus:border-[#f68b1e]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#313133]">
                    Price (KSh) *
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className="w-full rounded-[4px] border border-[#dedee1] px-3 py-2 text-sm outline-none focus:border-[#f68b1e]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#313133]">
                    Old Price (KSh)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.oldPrice}
                    onChange={(e) =>
                      setForm({ ...form, oldPrice: e.target.value })
                    }
                    className="w-full rounded-[4px] border border-[#dedee1] px-3 py-2 text-sm outline-none focus:border-[#f68b1e]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#313133]">
                  Image URL (Unsplash) *
                </label>
                <input
                  type="url"
                  required
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  className="w-full rounded-[4px] border border-[#dedee1] px-3 py-2 text-sm outline-none focus:border-[#f68b1e]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#313133]">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-[4px] border border-[#dedee1] px-3 py-2 text-sm outline-none focus:border-[#f68b1e]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-[#313133]">
                <input
                  type="checkbox"
                  checked={form.isFlashSale}
                  onChange={(e) =>
                    setForm({ ...form, isFlashSale: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#f68b1e]"
                />
                Feature in Flash Sales
              </label>

              {formError && (
                <p className="text-xs font-semibold text-[#b42318]">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-[4px] border border-[#dedee1] px-4 py-2 text-xs font-bold text-[#313133]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-[4px] bg-[#f68b1e] px-5 py-2 text-xs font-bold text-white hover:bg-[#e07b15] disabled:opacity-60"
                >
                  {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
