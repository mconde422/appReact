import { useState, useEffect, useCallback, memo } from 'react';
import './ProductForm.css';

const ProductForm = memo(({ product, onSubmit, onCancel, categories }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    sku: '',
    brand: '',
    weight: '',
    dimensions: '',
    imageUrl: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Initialiser le formulaire avec les données du produit en cours d'édition
  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name || '',
        description: product.description || '',
        category: product.category || '',
        price: product.price || '',
        stock: product.stock || '',
        sku: product.sku || '',
        brand: product.brand || '',
        weight: product.weight || '',
        dimensions: product.dimensions || '',
        imageUrl: product.imageUrl || ''
      });
    }
  }, [product]);

  // Validation du formulaire
  const validateForm = useCallback(() => {
    const newErrors = {};

    // Nom du produit
    if (!formData.name.trim()) {
      newErrors.name = 'Le nom du produit est requis';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Le nom doit contenir au moins 2 caractères';
    }

    // Description
    if (!formData.description.trim()) {
      newErrors.description = 'La description est requise';
    } else if (formData.description.trim().length < 10) {
      newErrors.description = 'La description doit contenir au moins 10 caractères';
    }

    // Catégorie
    if (!formData.category.trim()) {
      newErrors.category = 'La catégorie est requise';
    }

    // Prix
    if (!formData.price) {
      newErrors.price = 'Le prix est requis';
    } else if (isNaN(formData.price) || parseFloat(formData.price) <= 0) {
      newErrors.price = 'Le prix doit être un nombre positif';
    }

    // Stock
    if (!formData.stock) {
      newErrors.stock = 'Le stock est requis';
    } else if (isNaN(formData.stock) || parseInt(formData.stock) < 0) {
      newErrors.stock = 'Le stock doit être un nombre entier positif ou zéro';
    }

    // SKU
    if (formData.sku.trim() && formData.sku.trim().length < 3) {
      newErrors.sku = 'Le SKU doit contenir au moins 3 caractères';
    }

    // Poids
    if (formData.weight && (isNaN(formData.weight) || parseFloat(formData.weight) < 0)) {
      newErrors.weight = 'Le poids doit être un nombre positif';
    }

    // URL de l'image
    if (formData.imageUrl.trim() && !isValidUrl(formData.imageUrl)) {
      newErrors.imageUrl = 'Veuillez entrer une URL valide';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  // Valider une URL
  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  // Gérer les changements dans les champs
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Effacer l'erreur du champ modifié
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  }, [errors]);

  // Gérer la soumission du formulaire
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Préparer les données du produit
      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        price: parseFloat(formData.price),
        stock: parseInt(formData.stock),
        sku: formData.sku.trim() || null,
        brand: formData.brand.trim() || null,
        weight: formData.weight ? parseFloat(formData.weight) : null,
        dimensions: formData.dimensions.trim() || null,
        imageUrl: formData.imageUrl.trim() || null
      };

      if (product) {
        // Mise à jour d'un produit existant
        await onSubmit(product.id, productData);
      } else {
        // Ajout d'un nouveau produit
        await onSubmit(productData);
      }
    } catch (error) {
      console.error('Erreur lors de la soumission:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm, product, onSubmit]);

  // Gérer l'annulation
  const handleCancel = useCallback(() => {
    onCancel();
  }, [onCancel]);

  // Gérer la touche Entrée
  const handleKeyPress = useCallback((e) => {
    if (e.key === 'Enter' && e.target.type !== 'textarea') {
      e.preventDefault();
      const form = e.target.form;
      const index = Array.from(form.elements).indexOf(e.target);
      const nextElement = form.elements[index + 1];
      if (nextElement) {
        nextElement.focus();
      }
    }
  }, []);

  return (
    <div className="product-form-modal">
      <div className="form-header">
        <h2>{product ? '✏️ Modifier le Produit' : '➕ Ajouter un Produit'}</h2>
        <button 
          onClick={handleCancel}
          className="close-btn"
          type="button"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="product-form">
        <div className="form-grid">
          {/* Informations de base */}
          <div className="form-section">
            <h3>📋 Informations de Base</h3>
            
            <div className="form-group">
              <label htmlFor="name">Nom du produit *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                placeholder="Ex: iPhone 14 Pro"
                className={errors.name ? 'error' : ''}
                required
              />
              {errors.name && <span className="error-message">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Décrivez votre produit..."
                rows="3"
                className={errors.description ? 'error' : ''}
                required
              />
              {errors.description && <span className="error-message">{errors.description}</span>}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="category">Catégorie *</label>
                <select
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className={errors.category ? 'error' : ''}
                  required
                >
                  <option value="">Sélectionnez une catégorie</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                  <option value="new-category">+ Nouvelle catégorie</option>
                </select>
                {errors.category && <span className="error-message">{errors.category}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="brand">Marque</label>
                <input
                  type="text"
                  id="brand"
                  name="brand"
                  value={formData.brand}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  placeholder="Ex: Apple, Samsung"
                />
              </div>
            </div>
          </div>

          {/* Prix et stock */}
          <div className="form-section">
            <h3>💰 Prix et Stock</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="price">Prix (€) *</label>
                <input
                  type="number"
                  id="price"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  className={errors.price ? 'error' : ''}
                  required
                />
                {errors.price && <span className="error-message">{errors.price}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="stock">Stock *</label>
                <input
                  type="number"
                  id="stock"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  placeholder="0"
                  min="0"
                  className={errors.stock ? 'error' : ''}
                  required
                />
                {errors.stock && <span className="error-message">{errors.stock}</span>}
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="sku">Code SKU</label>
              <input
                type="text"
                id="sku"
                name="sku"
                value={formData.sku}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                placeholder="Ex: IPH14P-128-BLK"
                className={errors.sku ? 'error' : ''}
              />
              {errors.sku && <span className="error-message">{errors.sku}</span>}
            </div>
          </div>

          {/* Détails techniques */}
          <div className="form-section">
            <h3>⚙️ Détails Techniques</h3>
            
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="weight">Poids (kg)</label>
                <input
                  type="number"
                  id="weight"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  placeholder="0.0"
                  step="0.1"
                  min="0"
                  className={errors.weight ? 'error' : ''}
                />
                {errors.weight && <span className="error-message">{errors.weight}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="dimensions">Dimensions (cm)</label>
                <input
                  type="text"
                  id="dimensions"
                  name="dimensions"
                  value={formData.dimensions}
                  onChange={handleChange}
                  onKeyPress={handleKeyPress}
                  placeholder="L x l x h"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="imageUrl">URL de l'image</label>
              <input
                type="url"
                id="imageUrl"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                placeholder="https://example.com/image.jpg"
                className={errors.imageUrl ? 'error' : ''}
              />
              {errors.imageUrl && <span className="error-message">{errors.imageUrl}</span>}
            </div>
          </div>
        </div>

        <div className="form-actions">
          <button 
            type="button" 
            onClick={handleCancel}
            className="cancel-btn"
            disabled={isSubmitting}
          >
            Annuler
          </button>
          <button 
            type="submit" 
            className="submit-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span className="spinner"></span>
                {product ? 'Modification...' : 'Ajout...'}
              </>
            ) : (
              product ? 'Modifier le Produit' : 'Ajouter le Produit'
            )}
          </button>
        </div>
      </form>
    </div>
  );
});

ProductForm.displayName = 'ProductForm';

export default ProductForm;
