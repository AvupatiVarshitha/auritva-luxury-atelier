import { useEffect, useRef, useState } from "react";
import { ImagePlus, ShieldAlert, Sparkles, Upload } from "lucide-react";
import { products } from "@/lib/storefront";

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;

export function TryOnStudio() {
  const [productSlug, setProductSlug] = useState(products[0]?.slug ?? "");
  const [modelPreset, setModelPreset] = useState("studio");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imageError, setImageError] = useState("");
  const [imagePreview, setImagePreview] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const selectedProduct = products.find((product) => product.slug === productSlug) ?? products[0];

  useEffect(() => {
    if (!imageFile) {
      setImagePreview("");
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setImagePreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  function chooseImage(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setImageFile(null);
      setImageError("Choose an image file to preview.");
      return;
    }
    if (file.size > MAX_IMAGE_SIZE) {
      setImageFile(null);
      setImageError("Choose an image smaller than 10 MB.");
      return;
    }

    setImageFile(file);
    setImageError("");
  }

  function clearImage() {
    setImageFile(null);
    setImageError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  return (
    <section className="studio-page">
      <header className="studio-heading">
        <p className="eyebrow">PRODUCT OWNER WORKSPACE · PROTOTYPE</p>
        <h1 className="serif-heading">A new point of view.</h1>
        <p>
          Prepare a product image for an AI try-on preview, then review the result before it reaches
          the collection.
        </p>
      </header>

      <aside className="studio-notice" role="note">
        <ShieldAlert size={19} strokeWidth={1.5} aria-hidden="true" />
        <p>
          <strong>Prototype only.</strong> This page is publicly accessible. Owner sign-in, secure
          storage, and AI generation are not connected. Images are previewed in this browser only
          and are not uploaded or saved.
        </p>
      </aside>

      <div className="studio-workspace">
        <section className="studio-panel" aria-labelledby="studio-source-title">
          <div className="studio-panel__heading">
            <span className="studio-step">01</span>
            <div>
              <p className="eyebrow">SOURCE</p>
              <h2 id="studio-source-title">Choose a piece</h2>
            </div>
          </div>

          <div className="studio-fields">
            <div className="field">
              <label htmlFor="studio-product">Catalog product</label>
              <select
                id="studio-product"
                value={productSlug}
                onChange={(event) => setProductSlug(event.target.value)}
              >
                {products.map((product) => (
                  <option key={product.slug} value={product.slug}>
                    {product.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="studio-model">Model direction</label>
              <select
                id="studio-model"
                value={modelPreset}
                onChange={(event) => setModelPreset(event.target.value)}
              >
                <option value="studio">Full-length studio</option>
                <option value="editorial">Soft editorial</option>
                <option value="closeup">Detail-focused crop</option>
              </select>
            </div>
          </div>

          <div className="studio-upload">
            <div className="studio-upload__top">
              <div>
                <p className="eyebrow">PRODUCT IMAGE</p>
                <p className="studio-upload__hint">Use a clear front-facing image, up to 10 MB.</p>
              </div>
              <Upload size={17} strokeWidth={1.5} aria-hidden="true" />
            </div>
            <label
              className="studio-dropzone"
              htmlFor="studio-image"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                chooseImage(event.dataTransfer.files[0]);
              }}
            >
              <input
                ref={fileInputRef}
                id="studio-image"
                type="file"
                accept="image/*"
                onChange={(event) => chooseImage(event.currentTarget.files?.[0])}
              />
              <ImagePlus size={23} strokeWidth={1.3} aria-hidden="true" />
              <span>{imageFile ? imageFile.name : "Drop an image here or browse"}</span>
              <small>{imageFile ? "Local preview selected" : "JPG, PNG, or WebP"}</small>
            </label>
            {imageError && (
              <p className="studio-error" role="alert">
                {imageError}
              </p>
            )}
            {imageFile && (
              <button className="studio-clear" type="button" onClick={clearImage}>
                REMOVE SELECTED IMAGE
              </button>
            )}
          </div>

          {selectedProduct && (
            <div className="studio-product-summary">
              <img src={selectedProduct.image} alt="" />
              <div>
                <span className="eyebrow">SELECTED PIECE</span>
                <strong>{selectedProduct.name}</strong>
                <span>
                  {selectedProduct.gender} · {selectedProduct.category}
                </span>
              </div>
            </div>
          )}
        </section>

        <section
          className="studio-panel studio-panel--result"
          aria-labelledby="studio-result-title"
        >
          <div className="studio-panel__heading">
            <span className="studio-step">02</span>
            <div>
              <p className="eyebrow">REVIEW</p>
              <h2 id="studio-result-title">Try-on preview</h2>
            </div>
          </div>
          <div className="studio-preview-grid">
            <div className="studio-preview-card">
              <span className="studio-preview-card__label">PRODUCT PHOTO</span>
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt={`Local preview of ${imageFile?.name ?? "uploaded product image"}`}
                />
              ) : selectedProduct ? (
                <img src={selectedProduct.image} alt={`Catalog sample: ${selectedProduct.name}`} />
              ) : (
                <div className="studio-preview-empty">Choose a product to preview.</div>
              )}
            </div>
            <div className="studio-preview-card studio-preview-card--generated">
              <span className="studio-preview-card__label">AI TRY-ON</span>
              <div className="studio-preview-empty">
                <Sparkles size={25} strokeWidth={1.2} aria-hidden="true" />
                <span>Your generated preview will appear here.</span>
                <small>
                  {modelPreset === "studio"
                    ? "Full-length studio"
                    : modelPreset === "editorial"
                      ? "Soft editorial"
                      : "Detail-focused crop"}
                </small>
              </div>
            </div>
          </div>
          <button
            className="button button--dark studio-generate"
            type="button"
            disabled
            aria-describedby="studio-generate-note"
          >
            GENERATION NOT CONNECTED
          </button>
          <p id="studio-generate-note" className="studio-generate-note">
            Generated images, owner approval, and publishing will be available after the secure
            service is connected.
          </p>
        </section>
      </div>
    </section>
  );
}
