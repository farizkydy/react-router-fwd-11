// TODO (branch 01):
//   1. Ambil productId dari URL:  const { productId } = useParams();
//   2. Fetch detail: fetchProduct(productId) di dalam useEffect, simpan ke state.
//   3. Tampilkan name, category, price, description.
//   4 (opsional, branch 01): baca ?variant=... memakai useSearchParams.
function ProductDetail() {
  return (
    <div className="page">
      <h1>Detail Produk</h1>
      <p className="status">
        🚧 Halaman ini belum diimplementasikan. Lihat <code>HINTS.md</code> di
        branch <code>01-basic-routing</code>.
      </p>
    </div>
  );
}

export default ProductDetail;
