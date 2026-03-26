import { ProgressBar } from '../../shared/ui';
import {
  ProductsHeader,
  ProductsToolbar,
  ProductsTable,
  ProductsPagination,
  AddProductModal,
  EditProductModal,
  FilterPanel,
  ConfirmDialog,
  useProductsPage,
} from '../../features/products';
import styles from './ProductsPage.module.css';

export function ProductsPage() {
  const {
    products,
    total,
    page,
    limit,
    loading,
    error,
    sortBy,
    sortOrder,
    filters,
    categories,
    searchInput,
    showAddModal,
    editingProduct,
    deletingProduct,
    showBulkDelete,
    showFilters,
    hasActiveFilters,
    selectedIds,
    isAllSelected,
    isIndeterminate,
    setSearchInput,
    setShowAddModal,
    setEditingProduct,
    setDeletingProduct,
    setShowBulkDelete,
    setShowFilters,
    setPage,
    toggleSort,
    loadProducts,
    handleSearchImmediate,
    handleLogout,
    handleAddProduct,
    handleEditProduct,
    handleDeleteProduct,
    handleBulkDelete,
    handleApplyFilters,
    handleResetFilters,
    toggleRow,
    handleToggleAll,
  } = useProductsPage();

  return (
    <div className={styles.page}>
      <ProductsHeader
        searchInput={searchInput}
        onSearchChange={setSearchInput}
        onSearchSubmit={handleSearchImmediate}
        onLogout={handleLogout}
      />

      <div className={styles.content}>
        <ProductsToolbar
          onRefresh={loadProducts}
          onAdd={() => setShowAddModal(true)}
          onFilter={() => setShowFilters(true)}
          hasActiveFilters={hasActiveFilters}
          selectedCount={selectedIds.size}
          onDeleteSelected={() => setShowBulkDelete(true)}
        />

        <ProgressBar visible={loading} />

        {!loading && error && (
          <div className={styles.empty}>
            Не удалось загрузить товары.{' '}
            <button className={styles.retryBtn} onClick={loadProducts}>Повторить</button>
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className={styles.empty}>Товары не найдены</div>
        )}

        <ProductsTable
          products={products}
          sortBy={sortBy}
          sortOrder={sortOrder}
          onSort={toggleSort}
          selectedIds={selectedIds}
          onToggleRow={toggleRow}
          isAllSelected={isAllSelected}
          isIndeterminate={isIndeterminate}
          onToggleAll={handleToggleAll}
          onEditProduct={setEditingProduct}
          onDeleteProduct={setDeletingProduct}
        />

        <ProductsPagination
          page={page}
          total={total}
          limit={limit}
          onPageChange={setPage}
        />
      </div>

      {showAddModal && (
        <AddProductModal
          onClose={() => setShowAddModal(false)}
          onAdd={handleAddProduct}
        />
      )}

      {editingProduct && (
        <EditProductModal
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleEditProduct}
        />
      )}

      {deletingProduct && (
        <ConfirmDialog
          title="Удалить товар?"
          message={`Вы уверены, что хотите удалить «${deletingProduct.title}»?`}
          onConfirm={handleDeleteProduct}
          onCancel={() => setDeletingProduct(null)}
        />
      )}

      {showBulkDelete && (
        <ConfirmDialog
          title="Удалить выбранные товары?"
          message={`Будет удалено товаров: ${selectedIds.size}. Это действие нельзя отменить.`}
          onConfirm={handleBulkDelete}
          onCancel={() => setShowBulkDelete(false)}
        />
      )}

      {showFilters && (
        <FilterPanel
          categories={categories}
          filters={filters}
          onApply={handleApplyFilters}
          onReset={handleResetFilters}
          onClose={() => setShowFilters(false)}
        />
      )}
    </div>
  );
}
