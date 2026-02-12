Peddy – Adopt Happiness

Short Description

Peddy is a comprehensive web-based pet adoption platform that connects loving families with their perfect pet companions. The platform features a beautiful, responsive interface built with Tailwind CSS and DaisyUI, allowing users to browse through various categories of adoptable pets including Dogs, Cats, Rabbits, and Birds. Users can view detailed information about each pet, sort by price, like their favorite pets, and initiate the adoption process with an interactive countdown experience. The platform integrates with a RESTful API to dynamically fetch and display pet information, ensuring real-time availability and accurate data presentation.

Key Features:
•	Dynamic Category Filtering: Browse pets by categories (Dogs, Cats, Rabbits, Birds) with real-time data fetching from the API. Each category displays a curated list of available pets with smooth loading animations and a minimum 2-second loading spinner for better user experience.

•	Interactive Pet Cards: Each pet is displayed in a beautifully designed card showing essential information including name, breed, birth date, gender, and price. Cards feature three action buttons - Like (to add to favorites), Adopt (to initiate adoption), and Details (to view complete information in a modal).

•	Smart Price Sorting: Sort pets by price in descending order with a single click. The sorting function works seamlessly with the current active category, allowing users to find the most premium or budget-friendly options within their preferred pet type.

•	Adoption Countdown Process: When users click the Adopt button, an engaging countdown modal (3, 2, 1) creates anticipation and confirms the adoption decision. After the countdown completes, the button changes to 'Adopted' and becomes disabled, preventing duplicate adoptions while maintaining a clear visual state.

•	Liked Pets Gallery: Users can like their favorite pets and see them displayed in a dedicated 2-column grid on the right side of the interface. This feature allows users to create a personal shortlist of pets they're interested in, making it easier to compare and make final adoption decisions.

ES6 Features Used:

•	Arrow Functions: Used extensively throughout the application for event handlers, array methods (forEach, map, find, sort), and callbacks. Arrow functions provide concise syntax and lexical 'this' binding, making the code more readable and maintainable.

•	Async/Await: Implemented for all API calls to handle asynchronous operations cleanly. Functions like loadCategories(), loadAllPets(), and selectCategory() use async/await to fetch data from the API, providing better error handling and more readable asynchronous code.

•	Template Literals: Used for dynamic HTML generation and string interpolation. Template literals allow embedding expressions directly in strings (e.g., `${pet.pet_name}`, `${API_BASE}/pets`) and creating multi-line HTML templates for pet cards and modals.

•	Destructuring Assignment: Used to extract values from objects and arrays. For example, when processing API responses, destructuring helps extract specific properties efficiently (e.g., const { pets } = data, const { category, category_icon } = category).

•	Const and Let: Block-scoped variable declarations using 'const' for constants (API_BASE, DOM elements) and 'let' for variables that need reassignment (like counters in loops). This provides better variable scoping and prevents accidental reassignments.

•	Spread Operator: Used for array manipulation, particularly in the sort function ([...allPets].sort()) to create a shallow copy of the pets array before sorting, ensuring the original array remains unchanged.

•	Set Data Structure: Utilized ES6 Set to track adopted pets (adoptedPets = new Set()), providing O(1) lookup time and automatic deduplication, ensuring each pet can only be adopted once.

Live Link:
--- https://peddy-buddy.netlify.app/
