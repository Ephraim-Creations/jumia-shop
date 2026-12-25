'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  BarChart3,
  Box,
  CheckCircle2,
  Edit3,
  ImagePlus,
  Loader2,
  Package,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  Upload,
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
  stock: '20',
  image:
    'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600&q=80&auto=format&fit=crop',
  description: '',
  isFlashSale: false,
};

export function AdminDashboardClient({
  initialProducts,
  initialOrders,
  customers,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [tab, setTab] = useState<'overview' | 'products' | 'orders' | 'customers'>(
    'products'
  );
  const [products, setProducts] = useState<AdminProduct[]>(initialProducts);
  const [orders, setOrders] = useState<AdminOrder[]>(initialOrders);

  // Filters
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  // Product modal + Image Upload state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [formError, setFormError] = useState('');

  // Analytics
  const totalRevenue = useMemo(
    () =>
      orders
        .filter((o) => o.orderStatus !== 'cancelled')
        .reduce((sum, o) => sum + o.totalAmount, 0),
    [orders]
  );
  const pendingOrders = useMemo(
    () => orders.filter((o) => o.orderStatus === 'pending').length,
    [orders]
  );
  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= 10),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (productCategoryFilter !== 'All' && p.category !== productCategoryFilter) {
        return false;
      }
      if (q && !`${p.name} ${p.category}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [products, productSearch, productCategoryFilter]);

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'all') return orders;
    return orders.filter((o) => o.orderStatus === orderStatusFilter);
  }, [orders, orderStatusFilter]);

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

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError('');
    setUploadingImage(true);

    try {
      const fd = new FormData();
      fd.append('file', file);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || 'Image upload failed.');
      } else if (data.url) {
        setForm((prev) => ({ ...prev, image: data.url }));
      }
    } catch {
      setFormError('Network error while uploading image.');
    } finally {
      setUploadingImage(false);
    }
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
        stock: Number(form.stock || 20),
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
      <div className="flex flex-wrap items-end justify-between gap-4 rounded-[8px] bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#2638b8] p-6 text-white shadow-sm">
        <div>
          <p className="text-[10px] font-bold tracking-[1.4px] text-[#5eead4] uppercase">
            SokoHub Store Control Center
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-xs text-white/75">
            Real-time inventory, direct image uploads, order fulfillment, and
            customer directory.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 rounded-[5px] bg-[#00a896] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#008f80]"
        >
          <Plus className="h-4 w-4" />
          Add New Product
        </button>
      </div>

      {/* KPI cards */}
      <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <p className="text-[11px] font-semibold text-[#64748b]">
            Total Revenue
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-[#0f172a]">
            {formatPrice(totalRevenue)}
          </p>
        </div>
        <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <p className="text-[11px] font-semibold text-[#64748b]">
            Orders ({pendingOrders} pending)
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-[#2638b8]">
            {orders.length}
          </p>
        </div>
        <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <p className="text-[11px] font-semibold text-[#64748b]">
            Live Products ({lowStockProducts.length} low stock)
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-[#0f172a]">
            {products.length}
          </p>
        </div>
        <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-4 shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <p className="text-[11px] font-semibold text-[#64748b]">
            Registered Customers
          </p>
          <p className="mt-1 font-display text-xl font-extrabold text-[#008a7b]">
            {customers.length}
          </p>
        </div>
      </section>

      {/* Tabs */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto border-b border-[#e2e8f0]">
        {[
          { key: 'products', label: `Products (${products.length})`, icon: Box },
          { key: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
          { key: 'overview', label: 'Analytics & Stock', icon: BarChart3 },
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
              className={`inline-flex shrink-0 items-center gap-1.5 border-b-2 px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                active
                  ? 'border-[#2638b8] text-[#2638b8]'
                  : 'border-transparent text-[#64748b] hover:text-[#0f172a]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Overview / Low Stock Tab */}
      {tab === 'overview' && (
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-5">
            <div className="flex items-center gap-2 text-[#b45309]">
              <AlertTriangle className="h-4 w-4" />
              <h2 className="font-display text-sm font-bold text-[#0f172a]">
                Low Stock Alerts (10 or fewer left)
              </h2>
            </div>
            {lowStockProducts.length === 0 ? (
              <p className="mt-3 text-xs text-[#64748b]">
                All products are well stocked!
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-[#f1f5f9] text-xs">
                {lowStockProducts.map((p) => (
                  <li
                    key={p.id}
                    className="flex items-center justify-between py-2.5"
                  >
                    <div>
                      <p className="font-semibold text-[#0f172a]">{p.name}</p>
                      <p className="text-[11px] text-[#64748b]">{p.category}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#fef3c7] px-2 py-0.5 font-bold text-[#b45309]">
                        {p.stock} left
                      </span>
                      <button
                        type="button"
                        onClick={() => openEditModal(p)}
                        className="font-bold text-[#2638b8] hover:underline"
                      >
                        Restock
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-5">
            <h2 className="font-display text-sm font-bold text-[#0f172a]">
              Catalog Breakdown by Category
            </h2>
            <ul className="mt-3 space-y-2 text-xs">
              {PRODUCT_CATEGORIES.map((cat) => {
                const count = products.filter((p) => p.category === cat).length;
                const pct = products.length
                  ? Math.round((count / products.length) * 100)
                  : 0;
                return (
                  <li key={cat}>
                    <div className="flex justify-between font-medium text-[#334155]">
                      <span>{cat}</span>
                      <span>{count} items</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[#e2e8f0]">
                      <div
                        className="h-full bg-[#2638b8]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* Products Manager Tab */}
      {tab === 'products' && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center gap-3 rounded-[8px] border border-[#e2e8f0] bg-white p-3.5">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748b]" />
              <input
                type="search"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder="Search products by name or category..."
                className="h-9 w-full rounded-[5px] border border-[#cbd5e1] bg-[#f8fafc] pr-3 pl-9 text-xs outline-none focus:border-[#2638b8] focus:bg-white"
              />
            </div>
            <select
              value={productCategoryFilter}
              onChange={(e) => setProductCategoryFilter(e.target.value)}
              className="h-9 rounded-[5px] border border-[#cbd5e1] bg-white px-3 text-xs font-semibold text-[#0f172a] outline-none focus:border-[#2638b8]"
            >
              <option value="All">All Categories</option>
              {PRODUCT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto rounded-[8px] border border-[#e2e8f0] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
            <table className="w-full min-w-[780px] text-left text-xs">
              <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] font-bold text-[#64748b] uppercase">
                <tr>
                  <th className="px-4 py-3">Product</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Flash Deal</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f5f9]">
                {filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-[#f8fafc]">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={p.image}
                          alt={p.name}
                          className="h-10 w-10 shrink-0 rounded-[4px] border border-[#e2e8f0] object-cover"
                        />
                        <span className="font-semibold text-[#0f172a]">
                          {p.name}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-[#475569]">{p.category}</td>
                    <td className="px-4 py-3">
                      <span className="font-bold text-[#0f172a]">
                        {formatPrice(p.price)}
                      </span>{' '}
                      {p.oldPrice > p.price && (
                        <span className="text-[11px] text-[#94a3b8] line-through">
                          {formatPrice(p.oldPrice)}
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          p.stock <= 10
                            ? 'bg-[#fef3c7] text-[#b45309]'
                            : 'bg-[#e6f7f5] text-[#007a6d]'
                        }`}
                      >
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {p.isFlashSale ? (
                        <span className="rounded-full bg-[#eef2ff] px-2 py-0.5 text-[10px] font-bold text-[#2638b8]">
                          Flash Deal
                        </span>
                      ) : (
                        <span className="text-[#94a3b8]">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          className="inline-flex items-center gap-1 rounded border border-[#cbd5e1] px-2.5 py-1 text-[11px] font-semibold text-[#0f172a] hover:border-[#2638b8] hover:text-[#2638b8]"
                        >
                          <Edit3 className="h-3 w-3" /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p.id, p.name)}
                          className="inline-flex items-center gap-1 rounded border border-[#cbd5e1] px-2.5 py-1 text-[11px] font-semibold text-[#b42318] hover:border-[#b42318]"
                        >
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Orders Management Tab */}
      {tab === 'orders' && (
        <section className="space-y-3">
          <div className="flex flex-wrap gap-2">
            {['all', 'pending', 'confirmed', 'shipped', 'delivered', 'cancelled'].map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setOrderStatusFilter(st)}
                  className={`rounded-full border px-3 py-1 text-xs font-bold capitalize transition ${
                    orderStatusFilter === st
                      ? 'border-[#2638b8] bg-[#eef2ff] text-[#2638b8]'
                      : 'border-[#cbd5e1] bg-white text-[#475569]'
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>

          {filteredOrders.length === 0 ? (
            <div className="rounded-[8px] border border-[#e2e8f0] bg-white p-10 text-center text-sm text-[#64748b]">
              <Package className="mx-auto mb-2 h-8 w-8 text-[#94a3b8]" />
              No orders in this status.
            </div>
          ) : (
            filteredOrders.map((order) => (
              <article
                key={order.id}
                className="rounded-[8px] border border-[#e2e8f0] bg-white p-5 shadow-[0_1px_3px_rgba(15,23,42,0.03)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#f1f5f9] pb-3">
                  <div>
                    <p className="font-display text-sm font-extrabold text-[#0f172a]">
                      {order.orderNumber} · {order.customerName}
                    </p>
                    <p className="text-xs text-[#64748b]">
                      {order.customerEmail} · {order.deliveryLocation}
                      {order.deliveryNote ? ` (${order.deliveryNote})` : ''}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded bg-[#f1f5f9] px-2 py-1 text-[11px] font-semibold text-[#475569] uppercase">
                      {order.paymentMethod} · {order.paymentStatus}
                    </span>
                    <select
                      aria-label={`Update status for ${order.orderNumber}`}
                      value={order.orderStatus}
                      onChange={(e) =>
                        handleOrderStatusChange(order.id, e.target.value)
                      }
                      className="rounded-[5px] border border-[#cbd5e1] bg-white px-2.5 py-1 text-xs font-bold text-[#0f172a] outline-none focus:border-[#2638b8]"
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                    <strong className="font-display text-sm font-extrabold text-[#2638b8]">
                      {formatPrice(order.totalAmount)}
                    </strong>
                  </div>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#475569]">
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

      {/* Customers Tab */}
      {tab === 'customers' && (
        <section className="overflow-x-auto rounded-[8px] border border-[#e2e8f0] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.03)]">
          <table className="w-full min-w-[640px] text-left text-xs">
            <thead className="border-b border-[#e2e8f0] bg-[#f8fafc] text-[11px] font-bold text-[#64748b] uppercase">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Email</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Verified</th>
                <th className="px-4 py-3">Location</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f1f5f9]">
              {customers.map((c) => (
                <tr key={c.id}>
                  <td className="px-4 py-3 font-semibold text-[#0f172a]">
                    {c.name}
                  </td>
                  <td className="px-4 py-3 text-[#475569]">{c.email}</td>
                  <td className="px-4 py-3 font-bold uppercase text-[#2638b8]">
                    {c.role}
                  </td>
                  <td className="px-4 py-3">
                    {c.emailVerified ? (
                      <span className="inline-flex items-center gap-1 font-semibold text-[#008a7b]">
                        <CheckCircle2 className="h-3.5 w-3.5" /> Yes
                      </span>
                    ) : (
                      <span className="text-[#94a3b8]">Pending</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-[#475569]">
                    {c.defaultLocation || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}

      {/* Create / Edit Product Modal with Direct Image Upload */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-[8px] bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#e2e8f0] pb-3">
              <h2 className="font-display text-lg font-extrabold text-[#0f172a]">
                {editingId ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="rounded-full p-1 text-[#64748b] hover:bg-[#f1f5f9]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-4 space-y-3.5">
              {/* Image Preview + Direct File Upload */}
              <div className="rounded-[6px] border border-dashed border-[#cbd5e1] bg-[#f8fafc] p-3.5">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-[6px] border border-[#e2e8f0] bg-white">
                    {form.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={form.image}
                        alt="Product preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center text-[#94a3b8]">
                        <ImagePlus className="h-6 w-6" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-[#0f172a]">
                      Product Photo (Real-Time Synced)
                    </p>
                    <p className="text-[11px] text-[#64748b]">
                      Upload JPG, PNG, or WebP directly (max 5MB) or paste a URL
                      below.
                    </p>
                    <label className="mt-2 inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] bg-[#2638b8] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#1d2c96]">
                      {uploadingImage ? (
                        <>
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                          Uploading...
                        </>
                      ) : (
                        <>
                          <Upload className="h-3.5 w-3.5" />
                          Upload Photo from Device
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/avif"
                        onChange={handleImageUpload}
                        disabled={uploadingImage}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
                <input
                  type="url"
                  required
                  value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })}
                  placeholder="Or paste image URL (https://...)"
                  className="mt-2.5 w-full rounded-[4px] border border-[#cbd5e1] bg-white px-2.5 py-1.5 text-xs outline-none focus:border-[#2638b8]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#0f172a]">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-[4px] border border-[#cbd5e1] px-3 py-2 text-sm outline-none focus:border-[#2638b8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0f172a]">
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
                    className="w-full rounded-[4px] border border-[#cbd5e1] px-3 py-2 text-sm outline-none focus:border-[#2638b8]"
                  >
                    {PRODUCT_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0f172a]">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: e.target.value })
                    }
                    className="w-full rounded-[4px] border border-[#cbd5e1] px-3 py-2 text-sm outline-none focus:border-[#2638b8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0f172a]">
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
                    className="w-full rounded-[4px] border border-[#cbd5e1] px-3 py-2 text-sm outline-none focus:border-[#2638b8]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-bold text-[#0f172a]">
                    Old Price (KSh)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={form.oldPrice}
                    onChange={(e) =>
                      setForm({ ...form, oldPrice: e.target.value })
                    }
                    className="w-full rounded-[4px] border border-[#cbd5e1] px-3 py-2 text-sm outline-none focus:border-[#2638b8]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-[#0f172a]">
                  Description *
                </label>
                <textarea
                  rows={3}
                  required
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full rounded-[4px] border border-[#cbd5e1] px-3 py-2 text-sm outline-none focus:border-[#2638b8]"
                />
              </div>

              <label className="flex items-center gap-2 text-xs font-semibold text-[#0f172a]">
                <input
                  type="checkbox"
                  checked={form.isFlashSale}
                  onChange={(e) =>
                    setForm({ ...form, isFlashSale: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#2638b8]"
                />
                Feature in Flash Deals
              </label>

              {formError && (
                <p className="rounded bg-[#fef3f2] px-3 py-2 text-xs font-semibold text-[#b42318]">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-[5px] border border-[#cbd5e1] px-4 py-2 text-xs font-bold text-[#0f172a]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || uploadingImage}
                  className="rounded-[5px] bg-[#2638b8] px-5 py-2 text-xs font-bold text-white hover:bg-[#1d2c96] disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Save Changes'
                      : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
