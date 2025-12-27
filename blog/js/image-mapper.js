const ImageMapper = {
  basePath: 'assets/images/',
  defaultImage: 'default-image.jpg',

  // Map of specific categories to filenames if slugification isn't enough
  // or to handle special cases
  specialMappings: {
    'c#': 'c-sharp',
    'c++': 'cpp',
    '.net': 'dotnet',
    'node.js': 'nodejs'
  },

  /**
   * Converts a string to a URL-friendly slug
   * @param {string} text 
   * @returns {string}
   */
  slugify(text) {
    if (!text) return '';
    
    let slug = text.toString().toLowerCase().trim();
    
    // Check special mappings first
    if (this.specialMappings[slug]) {
      return this.specialMappings[slug];
    }

    return slug
      .replace(/\s+/g, '-')           // Replace spaces with -
      .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
      .replace(/\-\-+/g, '-');        // Replace multiple - with single -
  },

  /**
   * Get the image path for a post based on category or title
   * @param {string} category 
   * @param {string} title 
   * @returns {string}
   */
  getImage(category, title) {
    // Priority 1: Category
    if (category) {
      const slug = this.slugify(category);
      return `${this.basePath}${slug}.jpg`;
    }

    // Priority 2: Title (if no category)
    if (title) {
      const slug = this.slugify(title);
      return `${this.basePath}${slug}.jpg`;
    }

    // Fallback
    return `${this.basePath}${this.defaultImage}`;
  },

  /**
   * Apply image with fallback to an IMG element
   * @param {HTMLImageElement} imgElement 
   * @param {string} category 
   * @param {string} title 
   */
  resolveImage(imgElement, category, title) {
    const primaryPath = this.getImage(category, title);
    const fallbackPath = `${this.basePath}${this.defaultImage}`;

    // Add fade-in class for animation
    imgElement.classList.add('fade-in-image');
    
    imgElement.src = primaryPath;
    
    imgElement.onerror = () => {
      // Prevent infinite loop
      imgElement.onerror = null;
      imgElement.src = fallbackPath;
      console.warn(`Image not found: ${primaryPath}, loaded fallback.`);
    };

    imgElement.onload = () => {
      imgElement.classList.add('loaded');
    };
  }
};
