# Task 5 — Final Project and Optimization

## Nook & Needle

A responsive, dependency-free storefront capstone built with HTML, CSS, and vanilla JavaScript. It brings together product browsing, category filters, search, sorting, a working shopping bag, and an email sign-up interaction.

### Run the project

Open `index.html` in a browser, or serve this folder locally:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

### Project files

- `index.html` — accessible page structure and storefront sections
- `styles.css` — responsive layout, mobile navigation, and reduced-motion support
- `script.js` — product rendering, search/filter/sort, and cart interactions

Product photography is loaded from Unsplash. Product images use lazy loading; the page uses system fonts to avoid an extra font download and has no framework or package dependencies.

### Features

- Search products by name, details, or category
- Filter by category and sort by featured, price, or name
- Add products to the bag, adjust quantities, and view the subtotal
- Responsive mobile navigation and an accessible cart drawer
- Email form validation and clear demo feedback
- Semantic landmarks, accessible labels, keyboard dismissal, and reduced-motion styling