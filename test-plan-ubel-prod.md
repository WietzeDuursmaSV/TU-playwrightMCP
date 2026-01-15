# Ubel.nl Production Website Test Plan

## Application Overview

Ubel.nl is a B2B e-commerce website specializing in technical products for large-scale heating and cooling installations in commercial, residential, and industrial sectors. The website serves as an online catalog and quote management platform for technical professionals, offering over 50 product categories including valves, pumps, filters, meters, pipes, and specialized systems. The site features product browsing, advanced search capabilities, quote request functionality, and technical documentation access.

## Test Scenarios

### 1. Homepage Navigation and Core Features

**Seed:** `tests/seed.spec.ts`

#### 1.1. Homepage Loading and Layout Verification

**File:** `tests/homepage-navigation/homepage-basic.spec.ts`

**Steps:**
  1. Navigate to https://ubel.nl
  2. Accept cookie consent dialog
  3. Verify page title contains 'Ubel'
  4. Verify main navigation menu is visible with all expected items (Home, Assortiment, Ons bedrijf, Specialismen, Nieuws, Brochures, Informatie)
  5. Verify company contact information is displayed (phone: 0742 435 334, email: ubel@ubel.nl)
  6. Verify search box is present and functional
  7. Verify cart icon with count is displayed
  8. Verify Quick Finder section is visible with category and application dropdowns

**Expected Results:**
  - Website loads successfully within 3 seconds
  - All navigation elements are properly positioned and clickable
  - Contact information links function correctly (tel: and mailto: protocols)
  - Search functionality is accessible and responsive
  - Page layout is consistent across different viewport sizes
  - Cookie consent is handled appropriately

#### 1.2. Featured Products Carousel Functionality

**File:** `tests/homepage-navigation/featured-carousel.spec.ts`

**Steps:**
  1. Navigate to homepage
  2. Locate the 'Uitgelicht!' (Featured) products carousel
  3. Verify carousel displays multiple product items
  4. Click Next button to navigate through carousel items
  5. Click Previous button to navigate backwards
  6. Verify each product item shows image, title, product number, and description
  7. Click on a featured product to verify navigation to product detail page

**Expected Results:**
  - Carousel navigation buttons function correctly in both directions
  - Product items display all required information clearly
  - Navigation to product pages works from carousel items
  - Carousel auto-advances at appropriate intervals
  - User can manually control carousel navigation
  - Images load properly and are appropriately sized

#### 1.3. Quick Finder Product Selection Tool

**File:** `tests/homepage-navigation/quick-finder.spec.ts`

**Steps:**
  1. Navigate to homepage
  2. Locate 'Snel een artikel vinden' (Quick Finder) section
  3. Click on category dropdown to verify options are loaded
  4. Select a product category from the dropdown
  5. Click on application dropdown to verify options are loaded
  6. Select an application from the dropdown
  7. Click 'PRODUCTEN TONEN' (Show Products) button
  8. Verify navigation to filtered product listing page

**Expected Results:**
  - Category dropdown populates with available product categories
  - Application dropdown populates with relevant applications
  - Filter combinations work correctly
  - Search results page shows properly filtered products
  - URL reflects the applied filters
  - Results count is displayed accurately

#### 1.4. Footer Content and Links Verification

**File:** `tests/homepage-navigation/footer-verification.spec.ts`

**Steps:**
  1. Navigate to homepage and scroll to footer
  2. Verify company information section displays correctly
  3. Test all footer navigation links (Ons bedrijf, Specialismen, Online service)
  4. Verify social media links (Twitter, Facebook, LinkedIn) are present and functional
  5. Test external links for newsletter subscription and customer registration
  6. Verify company value propositions are displayed
  7. Test legal links (Privacy statement, Compliance, Cookie policy)

**Expected Results:**
  - All footer links navigate to correct destinations
  - External links open in new tabs/windows appropriately
  - Company contact information is accurate and functional
  - Social media links point to correct company profiles
  - Legal and compliance pages are accessible
  - Footer layout is consistent and professional

### 2. Product Search and Discovery

**Seed:** `tests/seed.spec.ts`

#### 2.1. Basic Product Search Functionality

**File:** `tests/product-search/basic-search.spec.ts`

**Steps:**
  1. Navigate to homepage
  2. Enter search term 'kogelkraan' in main search box
  3. Submit search by clicking search button
  4. Verify search results page loads with appropriate results count
  5. Verify search results display product images, titles, descriptions, and product numbers
  6. Verify pagination controls are present when results exceed page limit
  7. Test sorting options (Popular, Price, Name, etc.)
  8. Test stock filter checkbox functionality

**Expected Results:**
  - Search returns relevant results (should show 183+ results for 'kogelkraan')
  - Results page displays properly formatted product listings
  - Pagination allows navigation through all result pages
  - Sorting options change result order appropriately
  - Stock filter reduces results to in-stock items only
  - Each result item links correctly to detailed product page

#### 2.2. Category Navigation and Browsing

**File:** `tests/product-search/category-navigation.spec.ts`

**Steps:**
  1. Navigate to homepage
  2. Hover over 'Assortiment' in main navigation
  3. Verify dropdown menu shows all product categories
  4. Click on 'Afsluiters' (Valves) category
  5. Verify category page loads with breadcrumb navigation
  6. Verify category page shows filter tabs (Assortiment, Applicatie, Type afsluiter, etc.)
  7. Test category filtering using filter tabs
  8. Navigate to subcategories if available

**Expected Results:**
  - Category dropdown shows all 50+ product categories
  - Category pages load with appropriate product listings
  - Breadcrumb navigation shows correct path
  - Filter tabs function correctly and update results
  - URL structure reflects category hierarchy
  - Product count matches filter selections

#### 2.3. Advanced Search and Filtering

**File:** `tests/product-search/search-filters.spec.ts`

**Steps:**
  1. Navigate to a category page (Afsluiters)
  2. Test various filter combinations using filter tabs
  3. Apply multiple filters simultaneously
  4. Verify filter results update correctly
  5. Test clearing individual filters
  6. Test search within category results
  7. Verify URL updates reflect applied filters

**Expected Results:**
  - Multiple filters can be applied simultaneously
  - Filter combinations narrow results appropriately
  - Clearing filters restores broader result sets
  - Search within category maintains category context
  - URL parameters correctly represent active filters
  - Filter state persists during navigation

#### 2.4. Search Edge Cases and Error Handling

**File:** `tests/product-search/search-edge-cases.spec.ts`

**Steps:**
  1. Test search with empty query
  2. Test search with special characters (!@#$%^&*)
  3. Test search with very long query string (>100 characters)
  4. Test search with non-existent product terms
  5. Test search with partial product codes
  6. Test search with supplier brand names
  7. Verify error messages for invalid searches

**Expected Results:**
  - Empty searches are handled gracefully
  - Special characters don't break search functionality
  - Long queries are processed or appropriately truncated
  - No results found message displays clearly
  - Partial matches are suggested when available
  - Brand name searches return relevant products
  - Error states provide helpful user guidance

### 3. Product Detail and Quote Management

**Seed:** `tests/seed.spec.ts`

#### 3.1. Product Detail Page Functionality

**File:** `tests/product-detail/product-detail-basic.spec.ts`

**Steps:**
  1. Navigate to search results and select first product
  2. Verify product detail page loads completely
  3. Verify product title, image, and description are displayed
  4. Test product configuration dropdown (size selection)
  5. Verify pricing updates when configuration changes
  6. Test quantity adjustment buttons (+/-)
  7. Verify 'Add to Quote' button functionality
  8. Test tab navigation (General info, Technical info, Downloads, Alternative products)

**Expected Results:**
  - Product information displays accurately and completely
  - Configuration options update pricing dynamically
  - Quantity controls function correctly with min/max limits
  - Add to Quote successfully adds item to quote basket
  - Tab content loads and displays relevant information
  - Product images are high quality and properly sized

#### 3.2. Shopping Cart and Quote Request Process

**File:** `tests/product-detail/quote-request-process.spec.ts`

**Steps:**
  1. Add multiple products to quote from different product pages
  2. Navigate to shopping cart via cart icon
  3. Verify all added products are listed correctly
  4. Test quantity modification in cart
  5. Test item removal from cart
  6. Verify total pricing calculation
  7. Test 'Add Product Line' functionality
  8. Attempt quote request process (test form validation)

**Expected Results:**
  - Cart maintains all added products accurately
  - Quantity changes update totals correctly
  - Item removal updates cart and totals
  - Pricing calculations are accurate including tax
  - Manual product entry functions properly
  - Quote request form validates required fields
  - Cart persistence works across browser sessions

#### 3.3. Product Information Tabs and Downloads

**File:** `tests/product-detail/product-information-tabs.spec.ts`

**Steps:**
  1. Navigate to a complex product detail page
  2. Test 'General Info' tab content display
  3. Test 'Technical Info' tab for technical specifications
  4. Test 'Downloads' tab for documentation and resources
  5. Test 'Alternative Products' tab for related items
  6. Verify document downloads if available
  7. Test navigation between tabs maintains product context

**Expected Results:**
  - All tabs load content without errors
  - Technical specifications display in readable format
  - Download links function correctly for available documents
  - Alternative products show relevant suggestions
  - Tab switching preserves product selection state
  - Technical data is comprehensive and accurate

### 4. Business Features and Contact Integration

**Seed:** `tests/seed.spec.ts`

#### 4.1. Contact and Communication Features

**File:** `tests/business-features/contact-integration.spec.ts`

**Steps:**
  1. Test phone number links (tel: protocols)
  2. Test email links (mailto: protocols)
  3. Navigate to contact sections in footer
  4. Test external registration link functionality
  5. Test newsletter subscription link
  6. Verify social media links open correctly
  7. Test accessibility of company information

**Expected Results:**
  - Phone links trigger appropriate device actions
  - Email links open default email client
  - External registration redirects to correct TU platform
  - Newsletter subscription leads to registration form
  - Social media profiles are accessible and current
  - All contact information is accurate and functional

#### 4.2. Reference Projects and Case Studies

**File:** `tests/business-features/reference-projects.spec.ts`

**Steps:**
  1. Navigate to reference projects carousel on homepage
  2. Test carousel navigation for project cases
  3. Click 'Lees meer' (Read more) on project items
  4. Verify project detail pages load correctly
  5. Test navigation between different project types
  6. Verify project categories and descriptions

**Expected Results:**
  - Project carousel displays multiple real case studies
  - Project details provide sufficient information
  - Navigation between projects functions smoothly
  - Project content demonstrates company expertise
  - Images and descriptions are professional and informative

#### 4.3. Product Catalog and Brochure Requests

**File:** `tests/business-features/catalog-requests.spec.ts`

**Steps:**
  1. Navigate to 'Productgids aanvragen' section
  2. Test brochure request functionality
  3. Navigate to main navigation 'Brochures' section
  4. Test access to product documentation
  5. Verify catalog request process
  6. Test download availability for product literature

**Expected Results:**
  - Brochure requests can be submitted successfully
  - Product documentation is accessible and current
  - Download processes complete without errors
  - Catalog content is comprehensive and professional
  - Request forms validate required information properly

### 5. Cross-browser and Performance Testing

**Seed:** `tests/seed.spec.ts`

#### 5.1. Cross-browser Compatibility

**File:** `tests/compatibility/cross-browser.spec.ts`

**Steps:**
  1. Test core functionality in Chrome
  2. Test core functionality in Firefox
  3. Test core functionality in Safari
  4. Test core functionality in Edge
  5. Verify responsive design on mobile viewports
  6. Test touch interactions on mobile devices

**Expected Results:**
  - Website functions identically across all major browsers
  - No browser-specific JavaScript errors occur
  - CSS rendering is consistent across browsers
  - Mobile responsive design adapts appropriately
  - Touch interactions work smoothly on mobile devices
  - All interactive elements remain accessible

#### 5.2. Performance and Load Testing

**File:** `tests/performance/load-testing.spec.ts`

**Steps:**
  1. Measure homepage load time
  2. Test search performance with large result sets
  3. Measure product detail page load times
  4. Test image loading and optimization
  5. Monitor network requests during navigation
  6. Test performance with slow network conditions

**Expected Results:**
  - Homepage loads in under 3 seconds on standard connections
  - Search results return in under 2 seconds for most queries
  - Product pages load efficiently with optimized images
  - Network requests are minimized and efficient
  - Performance remains acceptable on slower connections
  - No memory leaks occur during extended usage

#### 5.3. Security and Data Protection

**File:** `tests/security/data-protection.spec.ts`

**Steps:**
  1. Verify HTTPS implementation across all pages
  2. Test cookie consent and management
  3. Verify privacy policy accessibility
  4. Test form data handling and validation
  5. Check for secure external link handling
  6. Verify compliance page accessibility

**Expected Results:**
  - All pages load securely over HTTPS
  - Cookie consent is properly implemented and functional
  - Privacy policy is accessible and comprehensive
  - Form data is handled securely without exposure
  - External links are secure and appropriately marked
  - Compliance information is current and accessible
