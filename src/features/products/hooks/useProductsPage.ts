import { useEffect, useState, useMemo, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useProductsStore } from '../../../store/productsStore';
import { useAuthStore } from '../../../store/authStore';
import { useDebounce, useRowSelection } from '../../../shared/hooks';
import { AppConfig, Routes } from '../../../shared/config/app.config';
import type { Product, CreateProductDto, ProductFilters } from '../../../shared/types';

let nextLocalId = -1;

export function useProductsPage() {
  const navigate = useNavigate();
  const logout = useAuthStore((s) => s.logout);

  const products = useProductsStore((s) => s.products);
  const total = useProductsStore((s) => s.total);
  const page = useProductsStore((s) => s.page);
  const limit = useProductsStore((s) => s.limit);
  const loading = useProductsStore((s) => s.loading);
  const error = useProductsStore((s) => s.error);
  const search = useProductsStore((s) => s.search);
  const sortBy = useProductsStore((s) => s.sortBy);
  const sortOrder = useProductsStore((s) => s.sortOrder);
  const filters = useProductsStore((s) => s.filters);
  const categories = useProductsStore((s) => s.categories);

  const init = useProductsStore((s) => s.init);
  const loadProducts = useProductsStore((s) => s.loadProducts);
  const setPage = useProductsStore((s) => s.setPage);
  const setSearch = useProductsStore((s) => s.setSearch);
  const toggleSort = useProductsStore((s) => s.toggleSort);
  const setFilters = useProductsStore((s) => s.setFilters);
  const resetFilters = useProductsStore((s) => s.resetFilters);
  const addProduct = useProductsStore((s) => s.addProduct);
  const updateProduct = useProductsStore((s) => s.updateProduct);
  const deleteProduct = useProductsStore((s) => s.deleteProduct);
  const deleteProducts = useProductsStore((s) => s.deleteProducts);

  const { selectedIds, toggleRow, toggleAll, clearSelection } = useRowSelection();

  const [searchInput, setSearchInput] = useState(search);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [showBulkDelete, setShowBulkDelete] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const allProductIds = useMemo(() => products.map((p) => p.id), [products]);

  const isAllSelected = allProductIds.length > 0 && allProductIds.every((id) => selectedIds.has(id));
  const isIndeterminate = !isAllSelected && selectedIds.size > 0;

  const hasActiveFilters = !!(
    filters.category ||
    filters.priceMin ||
    filters.priceMax ||
    filters.ratingMin
  );

  useEffect(() => {
    init();
  }, [init]);

  useDebounce(searchInput, AppConfig.SEARCH_DEBOUNCE_MS, (value) => {
    if (value !== search) {
      setSearch(value);
    }
  });

  const handleSearchImmediate = useCallback(() => {
    setSearch(searchInput);
  }, [setSearch, searchInput]);

  const handleLogout = useCallback(() => {
    logout();
    navigate(Routes.LOGIN);
  }, [logout, navigate]);

  const handleAddProduct = useCallback((dto: CreateProductDto) => {
    const newProduct: Product = {
      id: nextLocalId--,
      title: dto.title,
      description: '',
      category: '',
      price: dto.price,
      discountPercentage: 0,
      rating: 0,
      stock: 0,
      tags: [],
      brand: dto.brand,
      sku: dto.sku,
      weight: 0,
      dimensions: { width: 0, height: 0, depth: 0 },
      warrantyInformation: '',
      shippingInformation: '',
      availabilityStatus: '',
      reviews: [],
      returnPolicy: '',
      minimumOrderQuantity: 0,
      meta: {
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        barcode: '',
        qrCode: '',
      },
      images: [],
      thumbnail: '',
    };

    addProduct(newProduct);
    setShowAddModal(false);
    toast.success('Товар успешно добавлен');
  }, [addProduct]);

  const handleEditProduct = useCallback((id: number, data: Partial<Product>) => {
    updateProduct(id, data);
    setEditingProduct(null);
    toast.success('Товар обновлён');
  }, [updateProduct]);

  const handleDeleteProduct = useCallback(() => {
    if (!deletingProduct) return;
    deleteProduct(deletingProduct.id);
    setDeletingProduct(null);
    toast.success('Товар удалён');
  }, [deleteProduct, deletingProduct]);

  const handleBulkDelete = useCallback(() => {
    const ids = Array.from(selectedIds);
    deleteProducts(ids);
    clearSelection();
    setShowBulkDelete(false);
    toast.success(`Удалено товаров: ${ids.length}`);
  }, [deleteProducts, selectedIds, clearSelection]);

  const handleToggleAll = useCallback(() => {
    toggleAll(allProductIds);
  }, [toggleAll, allProductIds]);

  return {
    products,
    total,
    page,
    limit,
    loading,
    error,
    search,
    sortBy,
    sortOrder,
    filters,
    categories,
    searchInput,
    setSearchInput,
    showAddModal,
    setShowAddModal,
    editingProduct,
    setEditingProduct,
    deletingProduct,
    setDeletingProduct,
    showBulkDelete,
    setShowBulkDelete,
    showFilters,
    setShowFilters,
    hasActiveFilters,
    handleSearchImmediate,
    handleLogout,
    handleAddProduct,
    handleEditProduct,
    handleDeleteProduct,
    handleBulkDelete,
    handleApplyFilters: setFilters as (filters: ProductFilters) => void,
    handleResetFilters: resetFilters,
    selectedIds,
    toggleRow,
    handleToggleAll,
    isAllSelected,
    isIndeterminate,
    clearSelection,
    setPage,
    toggleSort,
    loadProducts,
  };
}
