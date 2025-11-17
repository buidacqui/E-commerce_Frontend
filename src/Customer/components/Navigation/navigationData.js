export const navigation = {
  categories: [
    {
      id: 'women',
      name: 'Women',
      featured: [
        {
          name: 'New Arrivals',
          id: '#',
          imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/mega-menu-category-01.jpg',
          imageAlt: 'Models sitting back to back, wearing Basic Tee in black and bone.',
        },
        {
          name: 'Basic Tees',
          id: '#',
          imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/mega-menu-category-02.jpg',
          imageAlt: 'Close up of Basic Tee fall bundle with off-white, ochre, olive, and black tees.',
        },
      ],
      sections: [
        {
          id: 'Tops_Women',
          name: 'Tops',
          items: [
            // { name: 'Tops', id: 'Tops', href:'{women/clothing/tops}' },
            { name: 'Dress', id: 'Dress', href:'#' },
            { name: 'Sweaters', id: 'Sweaters' },
            { name: 'Shirts', id: 'Shirts' },
            { name: 'Jackets', id: 'Jackets' },
          ],
        },
        {
          id: 'Bottoms_Women',
          name: 'Bottoms',
          items: [
            // { name: 'Tops', id: 'Tops', href:'{women/clothing/tops}' },
            { name: 'Skirts', id: 'Skirts', href:'#' },
            { name: 'Pants', id: 'Pants' },
            { name: 'Jeans', id: 'Jeans' },
          ],
        },
      ],
    },
    {
      id: 'Men',
      name: 'Men',
      featured: [
        {
          name: 'New Arrivals',
          id: '#',
          imageSrc:
            'https://tailwindcss.com/plus-assets/img/ecommerce-images/product-page-04-detail-product-shot-01.jpg',
          imageAlt: 'Drawstring top with elastic loop closure and textured interior padding.',
        },
        {
          name: 'Artwork Tees',
          id: '#',
          imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/category-page-02-image-card-06.jpg',
          imageAlt:
            'Three shirts in gray, white, and blue arranged on table with same line drawing of hands and shapes overlapping on front of shirt.',
        },
      ],
      sections: [
        {
          id: 'Tops',
          name: 'Tops',
          items: [
            { name: 'Vest', id: 'Vest' },
            { name: 'Hoodies', id: 'Hoodies' },
            { name: 'Shirt', id: 'Shirt' },
            { name: 'Jackets',  id: 'Jackets' },
          ],
        },
        {
          id: 'Bottoms',
          name: 'Bottoms',
          items: [
            { name: 'Pants', id: 'Pants' },
            { name: 'Jeans', id: 'Jeans' },
            { name: 'Shorts', id: 'Shorts' },
          ],
        },
      ],
    },
  ],
  pages: [
    { name: 'Company', id: '/' },
    { name: 'Stores', id: '/' },
  ],
}