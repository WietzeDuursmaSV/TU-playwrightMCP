# Comprehensive Test Plan for Ubel Website

## Application Overview

Ubel is a Dutch B2B e-commerce website specializing in valves and appendages for large building installations. The website serves as a product catalog with quote request functionality, targeting professional installers and contractors in the utility construction sector. Key features include comprehensive product search, detailed product information, quote management, and company information sections.

## Test Scenarios

### 1. Homepage and Navigation Suite

**Seed:** `tests/seed.spec.ts`

#### 1.1. Homepage Loading and Basic Elements

**File:** `tests/homepage-navigation/homepage-basic.spec.ts`

**Steps:**
  1. Navigate to https://acc.ubel.nl/home
  2. Accept cookie consent if present
  3. Verify the main navigation menu contains: Home, Assortiment, Ons bedrijf, Specialismen, Nieuws, Brochures, Informatie
  4. Verify header contains phone number (0742 435 334) and email (ubel@ubel.nl)
  5. Verify search box is present with placeholder 'Zoek naar producten'
  6. Verify shopping cart icon is present and shows '0' initially
  7. Verify company logo is present and clickable

**Expected Results:**
  - Page loads successfully with title 'Ubel | Home'
  - Cookie banner is dismissed successfully
  - All main navigation items are visible and clickable
  - Contact information links are functional (tel: and mailto: protocols)
  - Search box is interactive
  - Cart shows initial state of 0 items
  - Logo redirects to homepage when clicked

#### 1.2. Quick Product Finder Functionality

**File:** `tests/homepage-navigation/quick-finder.spec.ts`

**Steps:**
  1. Navigate to homepage
  2. Locate 'Snel een artikel vinden' section
  3. Click on 'Selecteer een categorie' dropdown
  4. Select any category from the dropdown
  5. Click on 'Selecteer een applicatie' dropdown
  6. Select any application from the dropdown
  7. Click 'PRODUCTEN TONEN' button

**Expected Results:**
  - Quick finder section is visible on homepage
  - Category dropdown opens and shows available categories
  - Selected category is retained in dropdown
  - Application dropdown opens and shows available applications
  - Selected application is retained in dropdown
  - Button click navigates to filtered product results page
  - Results page shows products matching selected filters

#### 1.3. Featured Products Carousel

**File:** `tests/homepage-navigation/featured-carousel.spec.ts`

**Steps:**
  1. Navigate to homepage
  2. Locate 'Uitgelicht!' featured products section
  3. Verify multiple product cards are displayed
  4. Click 'Next' button to scroll through products
  5. Click 'Previous' button to scroll backward
  6. Click on a product card to view details

**Expected Results:**
  - Featured products carousel is visible with product cards
  - Each product card shows image, name, article number, and description
  - Next button advances the carousel to show different products
  - Previous button moves carousel backward
  - Clicking product card navigates to detailed product page
  - Navigation controls are responsive and functional

#### 1.4. Footer Information and Links

**File:** `tests/homepage-navigation/footer-verification.spec.ts`

**Steps:**
  1. Navigate to homepage
  2. Scroll to page footer
  3. Verify company contact information section
  4. Check 'Ons bedrijf' section with: Nieuws, Over ons, Medewerkers, Contact
  5. Check 'Specialismen' section with relevant links
  6. Check 'Online service' section with service links
  7. Verify social media links (Twitter, Facebook, LinkedIn)
  8. Check copyright notice and legal links

**Expected Results:**
  - Footer contains complete company address and contact details
  - All company information links are present and functional
  - Specialismen links lead to appropriate pages
  - Newsletter subscription and client registration links work
  - Social media links open in new tabs to correct profiles
  - Legal links (Cookiebeleid, Compliance, Privacy) are accessible
  - Copyright shows current year (2026)

### 2. Product Search and Catalog Suite

**Seed:** `tests/seed.spec.ts`

#### 2.1. Basic Product Search Functionality

**File:** `tests/product-search/basic-search.spec.ts`

**Steps:**
  1. Navigate to homepage
  2. Type 'kogelkraan' in the search box
  3. Click the search button
  4. Verify search results page loads
  5. Check search results header shows result count
  6. Verify product grid displays search results
  7. Check product cards show: image, name, article number, description

**Expected Results:**
  - Search executes successfully and navigates to results page
  - Search results page shows title with search term and count (e.g., 'Zoekresultaten voor kogelkraan (212)')
  - Product grid displays multiple relevant products
  - Each product card contains complete information including TU numbers
  - Product descriptions are informative and detailed
  - Search results are relevant to the search term

#### 2.2. Product Category Navigation

**File:** `tests/product-search/category-navigation.spec.ts`

**Steps:**
  1. Navigate to homepage
  2. Hover over 'Assortiment' in main navigation
  3. Verify category dropdown menu appears
  4. Click on 'Afsluiters' category
  5. Verify category page loads with breadcrumbs
  6. Check 'Alleen voorraad producten tonen' checkbox functionality
  7. Verify sort dropdown options

**Expected Results:**
  - Dropdown menu shows comprehensive list of product categories
  - Category page loads with proper breadcrumb navigation
  - Page shows category-specific products when available
  - Stock filter checkbox is functional
  - Sort options are available and working
  - Page maintains category context throughout navigation

#### 2.3. Advanced Search Filters

**File:** `tests/product-search/search-filters.spec.ts`

**Steps:**
  1. Navigate to search results page
  2. Use 'Alleen voorraad producten tonen' filter
  3. Change sort order using dropdown
  4. Verify filtering affects displayed results
  5. Test pagination if multiple pages exist
  6. Navigate between result pages

**Expected Results:**
  - Stock-only filter reduces results to available items only
  - Sort dropdown changes order of results (Popular, etc.)
  - Filters work in combination effectively
  - Pagination controls appear when needed
  - Page navigation maintains search context
  - Filter states persist during navigation

#### 2.4. Empty Search and Error Handling

**File:** `tests/product-search/search-edge-cases.spec.ts`

**Steps:**
  1. Attempt search with empty search box
  2. Search for non-existent product 'xyz123nonexistent'
  3. Search with special characters and symbols
  4. Search with very long search term
  5. Test search with only spaces

**Expected Results:**
  - Empty search is handled gracefully (no error or shows all products)
  - No results scenario displays appropriate message
  - Special characters don't break search functionality
  - Long search terms are handled without errors
  - Space-only searches are handled appropriately
  - Error states provide helpful user guidance

### 3. Product Detail Pages Suite

**Seed:** `tests/seed.spec.ts`

#### 3.1. Product Information Display

**File:** `tests/product-details/product-info.spec.ts`

**Steps:**
  1. Search for 'kogelkraan' and select first result
  2. Navigate to product detail page
  3. Verify product title shows figure number and TU number
  4. Check product image is displayed
  5. Verify product specifications table
  6. Check tabs: 'Algemene info', 'Technische info', 'Downloads', 'Alternatieve producten'
  7. Switch between different tabs

**Expected Results:**
  - Product page loads with complete product title and numbers
  - High-quality product image is displayed
  - Specifications table shows all relevant product data
  - All four information tabs are present and clickable
  - Tab content changes appropriately when switching
  - Product description is comprehensive and technical
  - All product identifiers (EAN, article codes) are shown

#### 3.2. Product Configuration and Pricing

**File:** `tests/product-details/product-configuration.spec.ts`

**Steps:**
  1. Navigate to product with multiple size options
  2. Verify 'Selecteer Nom. diameter' dropdown
  3. Change diameter selection
  4. Verify price updates based on selection
  5. Check price display format (Bruto prijs)
  6. Verify quantity selector with +/- buttons

**Expected Results:**
  - Diameter dropdown shows available sizes
  - Price updates automatically when selection changes
  - Price is clearly formatted with € symbol
  - Quantity selector allows numeric input
  - Plus/minus buttons modify quantity correctly
  - Price calculation reflects quantity changes
  - All pricing shows 'Bruto' (gross) indication

#### 3.3. Add to Quote Functionality

**File:** `tests/product-details/add-to-quote.spec.ts`

**Steps:**
  1. Configure product with specific size and quantity
  2. Click 'Toevoegen aan offerte' button
  3. Verify product added confirmation popup
  4. Check shopping cart icon updates with item count
  5. Verify 'Vaak samen gekocht met' suggestions appear
  6. Click 'Naar offerte' to proceed to cart

**Expected Results:**
  - Add to quote button responds immediately
  - Confirmation popup shows product details and price
  - Cart icon updates to show '1' item added
  - Related products section appears with suggestions
  - Cart navigation button leads to quote summary page
  - Product configuration is preserved in quote

#### 3.4. Related Products and Recommendations

**File:** `tests/product-details/related-products.spec.ts`

**Steps:**
  1. Navigate to any product detail page
  2. Scroll to 'Gerelateerde producten' section
  3. Verify related products are displayed
  4. Click on a related product
  5. Go back and add item to quote to see 'Vaak samen gekocht' section
  6. Click on frequently bought together item

**Expected Results:**
  - Related products section shows relevant items
  - Each related product has image, name, and description
  - Related product links navigate to correct detail pages
  - Frequently bought together items are contextually relevant
  - Cross-selling sections enhance user experience
  - Product recommendations are technically appropriate

### 4. Quote Management Suite

**Seed:** `tests/seed.spec.ts`

#### 4.1. Quote Cart Basic Operations

**File:** `tests/quote-management/cart-operations.spec.ts`

**Steps:**
  1. Add multiple products to quote from different pages
  2. Navigate to quote cart page
  3. Verify all added products are listed
  4. Check product details, quantities, and prices
  5. Modify quantity of an item in cart
  6. Remove an item from cart using 'verwijderen' button

**Expected Results:**
  - Cart page shows all added products correctly
  - Each line item displays complete product information
  - Quantity changes update line totals automatically
  - Remove button eliminates items from cart
  - Cart total recalculates after modifications
  - Empty cart states are handled gracefully

#### 4.2. Quote Request Form Validation

**File:** `tests/quote-management/quote-form-validation.spec.ts`

**Steps:**
  1. Add item to cart and proceed to quote request
  2. Click 'OFFERTE AANVRAGEN' button
  3. Attempt to submit form with empty required fields
  4. Verify validation errors for required fields marked with *
  5. Test email field validation with invalid email format
  6. Test form with minimum valid data entry

**Expected Results:**
  - Quote request form appears with all necessary fields
  - Required field validation prevents empty submission
  - Clear error messages appear for missing required data
  - Email validation catches invalid formats
  - reCAPTCHA is present and functional
  - Submit button enables only with valid complete form

#### 4.3. Quote Form Contact Information

**File:** `tests/quote-management/contact-form-fields.spec.ts`

**Steps:**
  1. Access quote request form
  2. Test gender selection (Dhr./Mevr.)
  3. Fill in required fields: Voorletter, Achternaam, Bedrijfsnaam
  4. Add optional telephone number
  5. Enter email address for quote delivery
  6. Fill in Vestigingsplaats (location)
  7. Add comments in remarks field

**Expected Results:**
  - Gender radio buttons work correctly
  - All text fields accept appropriate input
  - Required fields are clearly marked with asterisks
  - Phone number field accepts various formats
  - Email field is properly validated
  - Location field accepts company addresses
  - Comments field allows detailed specifications

#### 4.4. Additional Cart Features

**File:** `tests/quote-management/cart-additional-features.spec.ts`

**Steps:**
  1. Navigate to populated cart page
  2. Click 'Productregel toevoegen' to add more items
  3. Use 'Tóch nog iets vergeten?' quick finder
  4. Test 'selectie aanpassen' for existing cart items
  5. Verify cart totals and item counts
  6. Check 'Verder winkelen' button functionality

**Expected Results:**
  - Add product line button provides quick access to catalog
  - Quick finder works from cart page
  - Product selection can be modified from cart
  - Continue shopping returns to appropriate catalog page
  - Cart maintains state during navigation
  - All pricing and totals remain accurate

### 5. Company Information Suite

**Seed:** `tests/seed.spec.ts`

#### 5.1. About Us Page Content

**File:** `tests/company-info/about-us.spec.ts`

**Steps:**
  1. Navigate to 'Ons bedrijf' from main navigation
  2. Verify page loads with company information tabs
  3. Check 'Over ons' tab is selected by default
  4. Read company history and background information
  5. Verify embedded content (videos/maps) loads correctly
  6. Check company benefits section

**Expected Results:**
  - About us page loads with professional layout
  - Company history information is comprehensive and informative
  - Tab structure provides organized information access
  - Embedded media content enhances company presentation
  - Benefits section highlights key advantages (35 pickup points, next-day delivery)
  - Content positions Ubel as technical specialists

#### 5.2. Company Information Tabs

**File:** `tests/company-info/company-tabs.spec.ts`

**Steps:**
  1. Navigate to company information page
  2. Click on 'Onze medewerkers' tab
  3. Verify employee information is displayed
  4. Click on 'Contact' tab
  5. Verify contact form and information
  6. Switch between all tabs to check functionality

**Expected Results:**
  - Employee tab shows staff information if available
  - Contact tab provides comprehensive contact options
  - Tab switching is smooth and content updates correctly
  - Contact information includes address, phone, email
  - All tabs maintain consistent design and layout
  - Tab content is relevant and up-to-date

#### 5.3. Contact Information Accuracy

**File:** `tests/company-info/contact-verification.spec.ts`

**Steps:**
  1. Verify contact details in header match footer
  2. Check phone number format and clickability
  3. Verify email address format and mailto functionality
  4. Confirm company address consistency across pages
  5. Test social media links functionality
  6. Verify technical contact information

**Expected Results:**
  - Contact information is consistent throughout site
  - Phone numbers use proper tel: protocol for mobile compatibility
  - Email links open default mail client
  - Address information is complete and properly formatted
  - Social media links open correct company profiles in new tabs
  - All contact methods are accessible and functional

### 6. Accessibility and User Experience Suite

**Seed:** `tests/seed.spec.ts`

#### 6.1. Keyboard Navigation and Focus

**File:** `tests/accessibility/keyboard-navigation.spec.ts`

**Steps:**
  1. Navigate site using only Tab key
  2. Verify all interactive elements receive focus
  3. Test Enter key activation on buttons and links
  4. Check focus indicators are visible
  5. Test dropdown navigation with arrow keys
  6. Verify skip links or navigation shortcuts

**Expected Results:**
  - Tab order follows logical page structure
  - All clickable elements are keyboard accessible
  - Focus indicators are clearly visible
  - Enter and Space keys activate appropriate controls
  - Dropdown menus can be navigated with keyboard
  - No keyboard traps prevent user navigation

#### 6.2. Mobile Responsiveness

**File:** `tests/accessibility/mobile-responsive.spec.ts`

**Steps:**
  1. Resize browser to mobile viewport (375px width)
  2. Verify navigation menu adapts to mobile layout
  3. Test product grid responsiveness
  4. Check form field usability on mobile
  5. Verify button sizes are touch-friendly
  6. Test search functionality on mobile

**Expected Results:**
  - Site layout adapts appropriately to mobile sizes
  - Navigation becomes mobile-friendly (hamburger menu if applicable)
  - Product grids stack appropriately for mobile viewing
  - Form fields are large enough for touch interaction
  - Buttons meet minimum touch target size requirements
  - All functionality remains accessible on mobile devices

#### 6.3. Error Handling and Edge Cases

**File:** `tests/accessibility/error-handling.spec.ts`

**Steps:**
  1. Navigate to non-existent page URL
  2. Attempt actions while offline/with poor connection
  3. Test form submission with network interruption
  4. Try adding out-of-stock items to cart
  5. Test very long product names and descriptions
  6. Attempt SQL injection in search fields

**Expected Results:**
  - 404 errors show helpful error pages
  - Network issues are handled gracefully with user feedback
  - Form submissions are protected against data loss
  - Out-of-stock scenarios are handled appropriately
  - Long content doesn't break layout
  - Security measures prevent malicious input
  - Error messages are user-friendly and actionable

#### 6.4. Performance and Loading

**File:** `tests/accessibility/performance.spec.ts`

**Steps:**
  1. Measure initial page load time
  2. Test search results loading speed
  3. Verify image loading optimization
  4. Check cart operations response time
  5. Monitor memory usage during navigation
  6. Test with throttled connection speed

**Expected Results:**
  - Pages load within acceptable time limits (< 3 seconds)
  - Search results appear quickly
  - Images are optimized and load progressively
  - Cart operations provide immediate feedback
  - Site doesn't consume excessive memory
  - Functionality remains usable on slower connections
  - Loading states provide user feedback when needed
