// Mobile navigation
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});

// Close the mobile menu after a navigation link is selected
mainNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Product category filters
const filterButtons = document.querySelectorAll('.filter-button');
const productCards = document.querySelectorAll('.product-card');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const selectedCategory = button.dataset.filter;
    productCards.forEach(card => {
      const shouldShow = selectedCategory === 'all' || card.dataset.category === selectedCategory;
      card.classList.toggle('hidden-card', !shouldShow);
    });
  });
});

// Demo enquiry form: validates the details and prepares a message for the user.
// Connect a real email/form service before using this website for live enquiries.
const enquiryForm = document.getElementById('enquiryForm');
const formMessage = document.getElementById('formMessage');
enquiryForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!enquiryForm.reportValidity()) return;
  const details = new FormData(enquiryForm);
  const message = [
    'BakeFresh business enquiry',
    `Name: ${details.get('name')}`,
    `Business: ${details.get('business')}`,
    `Business type: ${details.get('type')}`,
    `City / area: ${details.get('location')}`,
    `Interested in: ${details.get('interest')}`,
    `Message: ${details.get('message') || 'Not provided'}`
  ].join('\n');
  formMessage.textContent = 'Your details have been checked. This is a front-end demo; connect a business email or form service to receive enquiries. You can copy the details below.';
  let preview = document.getElementById('enquiryPreview');
  if (!preview) {
    preview = document.createElement('textarea');
    preview.id = 'enquiryPreview';
    preview.readOnly = true;
    preview.rows = 7;
    preview.setAttribute('aria-label', 'Enquiry details to copy');
    enquiryForm.appendChild(preview);
  }
  preview.value = message;
  preview.focus();
  preview.select();
});

// Keep the footer year current
 document.getElementById('year').textContent = new Date().getFullYear();
