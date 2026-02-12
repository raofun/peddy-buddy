const API_BASE = 'https://openapi.programming-hero.com/api/peddy';
        
        // Global state
        let allPets = [];
        let currentCategory = 'all';
        let likedPets = [];
        let adoptedPets = new Set();
        
        // DOM Elements
        const categoriesContainer = document.getElementById('categoriesContainer');
        const petsGrid = document.getElementById('petsGrid');
        const likedPetsGrid = document.getElementById('likedPetsGrid');
        const likedPetsEmpty = document.getElementById('likedPetsEmpty');
        const loadingSpinner = document.getElementById('loadingSpinner');
        const noDataMessage = document.getElementById('noDataMessage');
        const detailsModal = document.getElementById('detailsModal');
        const modalContent = document.getElementById('modalContent');
        const countdownModal = document.getElementById('countdownModal');
        const countdownNumber = document.getElementById('countdownNumber');
        const sortByPriceBtn = document.getElementById('sortByPriceBtn');
        const viewMoreBtn = document.getElementById('viewMoreBtn');
        const mobileMenuBtn = document.getElementById('mobileMenuBtn');
        const closeMobileMenu = document.getElementById('closeMobileMenu');
        const mobileMenu = document.getElementById('mobileMenu');
        
        // Mobile menu toggle
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.add('active');
        });
        
        closeMobileMenu.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
        });
        
        // View More button - Scroll to adopt section
        viewMoreBtn.addEventListener('click', () => {
            document.getElementById('adoptSection').scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        });
        
        // Load categories from API
        async function loadCategories() {
            try {
                const response = await fetch(`${API_BASE}/categories`);
                const data = await response.json();
                
                if (data.status && data.categories) {
                    displayCategories(data.categories);
                }
            } catch (error) {
                console.error('Error loading categories:', error);
            }
        }
        
        // Display categories
        function displayCategories(categories) {
            // Add "All" category first
            categoriesContainer.innerHTML = `
                <button class="category-btn active flex items-center gap-3 px-8 py-4 rounded-full border-2 border-gray-200 bg-white hover:bg-[#0E7A81] hover:text-white hover:border-[#0E7A81] transition font-bold"
                        onclick="selectCategory('all')">
                    <i class="fas fa-paw text-xl category-icon"></i>
                    <span>All Pets</span>
                </button>
            `;
            
            categories.forEach(category => {
                const categoryIcon = getCategoryIcon(category.category);
                const categoryBtn = document.createElement('button');
                categoryBtn.className = 'category-btn flex items-center gap-3 px-8 py-4 rounded-full border-2 border-gray-200 bg-white hover:bg-[#0E7A81] hover:text-white hover:border-[#0E7A81] transition font-bold';
                categoryBtn.onclick = () => selectCategory(category.category);
                
                categoryBtn.innerHTML = `
                    <img src="${category.category_icon}" alt="${category.category}" class="w-8 h-8 category-icon">
                    <span>${category.category}</span>
                `;
                
                categoriesContainer.appendChild(categoryBtn);
            });
        }
        
        // Get category icon
        function getCategoryIcon(category) {
            const icons = {
                'Dogs': 'fas fa-dog',
                'Cats': 'fas fa-cat',
                'Rabbits': 'fas fa-rabbit',
                'Birds': 'fas fa-dove'
            };
            return icons[category] || 'fas fa-paw';
        }
        
        // Select category
        async function selectCategory(category) {
            currentCategory = category;
            
            // Update active state
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            event.target.closest('.category-btn').classList.add('active');
            
            // Show loading spinner
            showLoading();
            
            // Simulate minimum 2 second loading
            const startTime = Date.now();
            
            try {
                let pets;
                if (category === 'all') {
                    const response = await fetch(`${API_BASE}/pets`);
                    const data = await response.json();
                    pets = data.pets;
                } else {
                    const response = await fetch(`${API_BASE}/category/${category}`);
                    const data = await response.json();
                    pets = data.data;
                }
                
                const elapsedTime = Date.now() - startTime;
                const remainingTime = Math.max(2000 - elapsedTime, 0);
                
                setTimeout(() => {
                    allPets = pets || [];
                    displayPets(allPets);
                }, remainingTime);
                
            } catch (error) {
                console.error('Error loading pets:', error);
                setTimeout(() => {
                    hideLoading();
                    showNoData();
                }, 2000);
            }
        }
        
        // Load all pets
        async function loadAllPets() {
            showLoading();
            const startTime = Date.now();
            
            try {
                const response = await fetch(`${API_BASE}/pets`);
                const data = await response.json();
                
                const elapsedTime = Date.now() - startTime;
                const remainingTime = Math.max(2000 - elapsedTime, 0);
                
                setTimeout(() => {
                    allPets = data.pets || [];
                    displayPets(allPets);
                }, remainingTime);
                
            } catch (error) {
                console.error('Error loading pets:', error);
                setTimeout(() => {
                    hideLoading();
                    showNoData();
                }, 2000);
            }
        }
        
        // Show loading spinner
        function showLoading() {
            loadingSpinner.classList.remove('hidden');
            petsGrid.classList.add('hidden');
            noDataMessage.classList.add('hidden');
        }
        
        // Hide loading spinner
        function hideLoading() {
            loadingSpinner.classList.add('hidden');
            petsGrid.classList.remove('hidden');
        }
        
        // Show no data message
        function showNoData() {
            petsGrid.classList.add('hidden');
            noDataMessage.classList.remove('hidden');
        }
        
        // Display pets
        function displayPets(pets) {
            hideLoading();
            
            if (!pets || pets.length === 0) {
                showNoData();
                return;
            }
            
            petsGrid.innerHTML = '';
            noDataMessage.classList.add('hidden');
            
            pets.forEach((pet, index) => {
                const petCard = createPetCard(pet);
                petsGrid.appendChild(petCard);
            });
        }
        
        // Create pet card
        function createPetCard(pet) {
            const card = document.createElement('div');
            card.className = 'pet-card bg-white border border-gray-200 rounded-2xl p-5 animate-fade-in-up';
            
            const isAdopted = adoptedPets.has(pet.petId);
            
            card.innerHTML = `
                <div class="mb-4 rounded-xl overflow-hidden bg-gray-100">
                    <img src="${pet.image}" 
                         alt="${pet.pet_name || 'Pet'}" 
                         class="w-full h-48 object-cover"
                         >
                </div>
                
                <h3 class="text-xl font-bold text-gray-800 mb-3">${pet.pet_name || 'Unknown'}</h3>
                
                <div class="space-y-2 mb-4 text-sm text-gray-600">
                    <p class="flex items-center gap-2">
                        <i class="fas fa-th-large text-gray-400"></i>
                        <span>Breed: ${pet.breed || 'Not specified'}</span>
                    </p>
                    <p class="flex items-center gap-2">
                        <i class="fas fa-calendar text-gray-400"></i>
                        <span>Birth: ${pet.date_of_birth || 'Unknown'}</span>
                    </p>
                    <p class="flex items-center gap-2">
                        <i class="fas fa-venus-mars text-gray-400"></i>
                        <span>Gender: ${pet.gender || 'Not specified'}</span>
                    </p>
                    <p class="flex items-center gap-2">
                        <i class="fas fa-dollar-sign text-gray-400"></i>
                        <span>Price: ${pet.price ? pet.price + '$' : 'Not specified'}</span>
                    </p>
                </div>
                
                <div class="border-t border-gray-200 pt-4 flex gap-2">
                    <button onclick="likePet(${pet.petId})" 
                            class="btn btn-sm flex-none bg-white border border-gray-200 hover:bg-gray-50">
                        <i class="fas fa-thumbs-up text-[#0E7A81]"></i>
                    </button>
                    <button onclick="adoptPet(${pet.petId})" 
                            id="adoptBtn-${pet.petId}"
                            class="btn btn-sm flex-1 bg-white border border-gray-200 hover:bg-gray-50 text-[#0E7A81] font-bold ${isAdopted ? 'opacity-50 cursor-not-allowed' : ''}"
                            ${isAdopted ? 'disabled' : ''}>
                        ${isAdopted ? 'Adopted' : 'Adopt'}
                    </button>
                    <button onclick="showDetails(${pet.petId})" 
                            class="btn btn-sm flex-1 bg-white border border-gray-200 hover:bg-gray-50 text-[#0E7A81] font-bold">
                        Details
                    </button>
                </div>
            `;
            
            return card;
        }
        
        // Like pet
        function likePet(petId) {
            const pet = allPets.find(p => p.petId === petId);
            if (!pet) return;
            
            likedPets.push(pet);
            displayLikedPets();
        }
        
        // Display liked pets
        function displayLikedPets() {
            if (likedPets.length === 0) {
                likedPetsEmpty.classList.remove('hidden');
                likedPetsGrid.innerHTML = '';
                return;
            }
            
            likedPetsEmpty.classList.add('hidden');
            likedPetsGrid.innerHTML = '';
            
            likedPets.forEach(pet => {
                const likedItem = document.createElement('div');
                likedItem.className = 'liked-pet-item rounded-xl overflow-hidden border border-gray-200';
                likedItem.innerHTML = `
                    <img src="${pet.image }" 
                         alt="${pet.pet_name}" 
                         class="w-full h-32 object-cover"
                         >`;
                likedPetsGrid.appendChild(likedItem);
            });
        }
        
        // Adopt pet with countdown
        async function adoptPet(petId) {
            if (adoptedPets.has(petId)) return;
            
            // Show countdown modal
            countdownModal.classList.remove('hidden');
            
            let count = 3;
            countdownNumber.textContent = count;
            
            const countdownInterval = setInterval(() => {
                count--;
                if (count > 0) {
                    countdownNumber.textContent = count;
                } else {
                    clearInterval(countdownInterval);
                    
                    // Mark as adopted
                    adoptedPets.add(petId);
                    
                    // Update button
                    const adoptBtn = document.getElementById(`adoptBtn-${petId}`);
                    if (adoptBtn) {
                        adoptBtn.textContent = 'Adopted';
                        adoptBtn.disabled = true;
                        adoptBtn.classList.add('opacity-50', 'cursor-not-allowed');
                    }
                    
                    // Hide countdown modal
                    countdownModal.classList.add('hidden');
                }
            }, 1000);
        }
        
        // Show pet details in modal
        async function showDetails(petId) {
            const pet = allPets.find(p => p.petId === petId);
            if (!pet) return;
            
            modalContent.innerHTML = `
                <div class="p-6">
                    <div class="flex justify-between items-start mb-4">
                        <h2 class="text-2xl font-black text-gray-800">Pet Details</h2>
                        <button onclick="closeModal()" class="btn btn-sm btn-circle btn-ghost">
                            <i class="fas fa-times text-xl"></i>
                        </button>
                    </div>
                    
                    <div class="mb-6 rounded-xl overflow-hidden">
                        <img src="${pet.image}" 
                             alt="${pet.pet_name}" 
                             class="w-full h-full object-cover"
                             >
                    </div>
                    
                    <h3 class="text-xl font-bold text-gray-800 mb-4">${pet.pet_name || 'Unknown'}</h3>
                    
                    <div class="grid grid-cols-2 gap-4 mb-6">
                        <div>
                            <p class="flex items-center gap-2 text-gray-600 mb-2">
                                <i class="fas fa-th-large text-gray-400"></i>
                                <span>Breed: ${pet.breed || 'Not specified'}</span>
                            </p>
                            <p class="flex items-center gap-2 text-gray-600 mb-2">
                                <i class="fas fa-venus-mars text-gray-400"></i>
                                <span>Gender: ${pet.gender || 'Not specified'}</span>
                            </p>
                            <p class="flex items-center gap-2 text-gray-600">
                                <i class="fas fa-syringe text-gray-400"></i>
                                <span>Vaccinated: ${pet.vaccinated_status || 'Unknown'}</span>
                            </p>
                        </div>
                        <div>
                            <p class="flex items-center gap-2 text-gray-600 mb-2">
                                <i class="fas fa-calendar text-gray-400"></i>
                                <span>Birth: ${pet.date_of_birth || 'Unknown'}</span>
                            </p>
                            <p class="flex items-center gap-2 text-gray-600">
                                <i class="fas fa-dollar-sign text-gray-400"></i>
                                <span>Price: ${pet.price ? pet.price + '$' : 'Not specified'}</span>
                            </p>
                        </div>
                    </div>
                    
                    <div class="mb-6">
                        <h4 class="font-bold text-gray-800 mb-2">Details Information</h4>
                        <p class="text-gray-600 text-sm leading-relaxed">
                            ${pet.pet_details || 'No additional details available for this pet.'}
                        </p>
                    </div>
                    
                    <button onclick="closeModal()" 
                            class="btn w-full bg-[#0E7A81] hover:bg-[#0a5d63] text-white font-bold border-none btn-hover">
                        Cancel
                    </button>
                </div>
            `;
            
            detailsModal.classList.remove('hidden');
        }
        
        // Close modal
        function closeModal() {
            detailsModal.classList.add('hidden');
        }
        
        // Close modal when clicking outside
        detailsModal.addEventListener('click', (e) => {
            if (e.target === detailsModal) {
                closeModal();
            }
        });
        
        // Sort by price
        sortByPriceBtn.addEventListener('click', () => {
            showLoading();
            
            setTimeout(() => {
                // Sort pets by price in descending order
                const sortedPets = [...allPets].sort((a, b) => {
                    const priceA = a.price || 0;
                    const priceB = b.price || 0;
                    return priceB - priceA;
                });
                
                displayPets(sortedPets);
            }, 500);
        });
        

    
            loadCategories();
            loadAllPets();
     
       