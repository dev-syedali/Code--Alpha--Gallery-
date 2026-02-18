  const images = [
    {src:'https://picsum.photos/id/1011/600/400', alt:'Mountain lake', category:'nature'},
    {src:'https://picsum.photos/id/1012/600/400', alt:'Forest road', category:'animals'},
    {src:'https://picsum.photos/id/1020/600/400', alt:'City skyline', category:'animals'},
    {src:'https://picsum.photos/id/1024/600/400', alt:'Cat portrait', category:'animals'},
    {src:'https://picsum.photos/id/1025/600/400', alt:'Dog portrait', category:'animals'},
    {src:'https://picsum.photos/id/1031/600/400', alt:'City street at night', category:'city'},
    {src:'https://picsum.photos/id/1033/600/400', alt:'Snowy mountains', category:'tech'},
    {src:'https://picsum.photos/id/1035/600/400', alt:'Tech gadgets', category:'nature'},
    {src:'https://picsum.photos/id/1036/600/400', alt:'Urban architecture', category:'nature'},
    {src:'https://picsum.photos/id/1037/600/400', alt:'Tiger closeup', category:'nature'},
    {src:'https://picsum.photos/id/1040/600/400', alt:'Sunset forest', category:'nature'},
    {src:'https://picsum.photos/id/1041/600/400', alt:'City bridge', category:'nature'},
    {src:'https://picsum.photos/id/1042/600/400', alt:'Elephant family', category:'tech'},
    {src:'https://picsum.photos/id/1043/600/400', alt:'Circuit board', category:'nature'},
    {src:'https://picsum.photos/id/1044/600/400', alt:'Mountain peak', category:'nature'},
    {src:'https://picsum.photos/id/1045/600/400', alt:'Skyscraper', category:'nature'},
    {src:'https://picsum.photos/id/1047/600/400', alt:'Laptop and coffee', category:'city'},
    {src:'https://picsum.photos/id/1048/600/400', alt:'Bird flying', category:'city'},
    {src:'https://picsum.photos/id/1049/600/400', alt:'Nature waterfall', category:'nature'},
    {src:'https://picsum.photos/id/1050/600/400', alt:'Night city lights', category:'nature'},
    {src:'https://picsum.photos/id/1051/600/400', alt:'Cat eyes', category:'nature'},
    {src:'https://picsum.photos/id/1052/600/400', alt:'Modern gadgets', category:'nature'},
    {src:'https://picsum.photos/id/1053/600/400', alt:'Forest trail', category:'nature'},
    {src:'https://picsum.photos/id/1055/600/400', alt:'City road', category:'nature'},
    {src:'https://picsum.photos/id/1056/600/400', alt:'Wild horse', category:'nature'},
    {src:'https://picsum.photos/id/1057/600/400', alt:'Keyboard closeup', category:'nature'},
  ];

  const gallery = document.getElementById('gallery');
  const filterButtons = document.querySelectorAll('.filter-btn');
  let filteredImages = [...images];
  let currentIndex = 0;

  // Create gallery items
  function createGallery() {
    gallery.innerHTML = '';
    filteredImages.forEach((img, i) => {
      const div = document.createElement('div');
      div.classList.add('gallery-item');
      div.setAttribute('data-index', i);
      div.setAttribute('data-category', img.category);
      div.tabIndex = 0;
      div.innerHTML = `
        <img src="${img.src}" alt="${img.alt}" loading="lazy" />
        <span class="category-badge">${img.category}</span>
      `;
      // Open lightbox on click
      div.addEventListener('click', () => openLightbox(i));
      // Also allow keyboard enter to open
      div.addEventListener('keydown', e => {
        if(e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(i);
        }
      });
      gallery.appendChild(div);
    });
  }

  // Filter images by category
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.getAttribute('data-filter');
      if(category === 'all') {
        filteredImages = [...images];
      } else {
        filteredImages = images.filter(img => img.category === category);
      }
      createGallery();
    });
  });

  // Lightbox elements
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.getElementById('lightbox-close');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');

  // Open lightbox
  function openLightbox(index) {
    currentIndex = index;
    updateLightbox();
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden'; // prevent background scroll
    closeBtn.focus();
  }

  // Close lightbox
  function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Update lightbox image
  function updateLightbox() {
    const img = filteredImages[currentIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }

  // Navigate lightbox prev
  function prevImage() {
    currentIndex = (currentIndex - 1 + filteredImages.length) % filteredImages.length;
    updateLightbox();
  }

  // Navigate lightbox next
  function nextImage() {
    currentIndex = (currentIndex + 1) % filteredImages.length;
    updateLightbox();
  }

  // Event listeners
  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', prevImage);
  nextBtn.addEventListener('click', nextImage);

  // Keyboard support for lightbox
  document.addEventListener('keydown', (e) => {
    if(!lightbox.classList.contains('active')) return;

    if(e.key === 'Escape') closeLightbox();
    else if(e.key === 'ArrowLeft') prevImage();
    else if(e.key === 'ArrowRight') nextImage();
  });

  // Initialize gallery
  createGallery();