// Existing project functions: catalog filtering, favorites, and comparison.

function getFilteredProperties() {
    const district = districtFilter ? districtFilter.value : 'all';
    const rooms = roomsFilter ? roomsFilter.value : 'all';
    const minPrice = Number(minPriceInput ? minPriceInput.value : 0) || 0;
    const maxPrice = Number(maxPriceInput ? maxPriceInput.value : Number.MAX_SAFE_INTEGER) || Number.MAX_SAFE_INTEGER;
    const searchQuery = searchInput ? searchInput.value.trim().toLowerCase() : '';
    const propertyType = propertyTypeFilter ? propertyTypeFilter.value : 'all';
    const advancedRooms = advancedRoomsFilter ? advancedRoomsFilter.value : 'all';
    const minArea = Number(minAreaInput ? minAreaInput.value : 0) || 0;
    const maxArea = Number(maxAreaInput ? maxAreaInput.value : Number.MAX_SAFE_INTEGER) || Number.MAX_SAFE_INTEGER;
    const requiredFloor = Number(floorInput ? floorInput.value : 0) || 0;
    const requiredTotalFloors = Number(totalFloorsInput ? totalFloorsInput.value : 0) || 0;
    const repairStatus = repairStatusFilter ? repairStatusFilter.value : 'all';
    const furnitureStatus = furnitureFilter ? furnitureFilter.value : 'all';
    const buildingType = buildingTypeFilter ? buildingTypeFilter.value : 'all';
    const requiredYearBuilt = Number(yearBuiltInput ? yearBuiltInput.value : 0) || 0;

    const filteredProperties = getAllProperties().filter((property) => {
        const districtMatches = district === 'all' || property.district === district;
        const roomsMatches = rooms === 'all' || Number(property.rooms) === Number(rooms);
        const searchMatches = !searchQuery ||
            property.name.toLowerCase().includes(searchQuery) ||
            property.district.toLowerCase().includes(searchQuery) ||
            property.alt.toLowerCase().includes(searchQuery);
        const priceMatches = Number(property.price) >= minPrice && Number(property.price) <= maxPrice;

        const propertyTypeMatches = propertyType === 'all' ||
            (property.propertyType && property.propertyType === propertyType);
        const advancedRoomsMatches = advancedRooms === 'all' || Number(property.rooms) === Number(advancedRooms);
        const minAreaMatches = minArea === 0 || (Number(property.area) >= minArea);
        const maxAreaMatches = maxArea === Number.MAX_SAFE_INTEGER || (Number(property.area) <= maxArea);
        const floorMatches = requiredFloor === 0 || (property.floor !== undefined && Number(property.floor) === requiredFloor);
        const totalFloorsMatches = requiredTotalFloors === 0 || (property.totalFloors !== undefined && Number(property.totalFloors) === requiredTotalFloors);
        const repairMatches = repairStatus === 'all' || (property.repair && property.repair === repairStatus);
        const furnitureMatches = furnitureStatus === 'all' || (property.furniture && property.furniture === furnitureStatus);
        const buildingTypeMatches = buildingType === 'all' || (property.buildingType && property.buildingType === buildingType);
        const yearBuiltMatches = requiredYearBuilt === 0 || (property.yearBuilt !== undefined && Number(property.yearBuilt) >= requiredYearBuilt);

        return districtMatches && roomsMatches && searchMatches && priceMatches &&
            propertyTypeMatches && advancedRoomsMatches && minAreaMatches && maxAreaMatches &&
            floorMatches && totalFloorsMatches && repairMatches && furnitureMatches &&
            buildingTypeMatches && yearBuiltMatches;
    });

    return getSortedProperties(filteredProperties);
}

function toggleFavorite(propertyId) {
    if (favorites.has(propertyId)) {
        favorites.delete(propertyId);
    } else {
        favorites.add(propertyId);
    }
    saveFavorites();
    renderFavorites();
    renderFavoritePage();
}

function toggleCompare(propertyId) {
    if (compareSelection.has(propertyId)) {
        compareSelection.delete(propertyId);
        saveComparison();
        renderComparePage();
        return;
    }

    if (compareSelection.size >= MAX_COMPARE_COUNT) {
        alert(`Можно сравнить до ${MAX_COMPARE_COUNT} квартир.`);
        return;
    }

    compareSelection.add(propertyId);
    saveComparison();
    renderComparePage();
}

function clearComparison() {
    compareSelection.clear();
    saveComparison();
    renderComparePage();
}

function openPropertyModal(propertyId) {
    const property = getAllProperties().find((item) => item.id === propertyId);
    if (!property || !modal) return;

    modalMainImage.src = property.photos[0];
    modalMainImage.alt = property.alt;
    modalTitle.textContent = property.name;
    modalPrice.textContent = formatPrice(property.price);
    modalMeta.innerHTML = `
        <span>${property.district}</span>
        <span>${property.rooms} комнаты</span>
        <span>${property.area} м²</span>
    `;
    modalDescription.textContent = property.description;

    modalGallery.innerHTML = property.photos
        .map((photo, index) => `
            <button type="button" class="thumb-btn ${index === 0 ? 'active' : ''}" data-photo="${photo}" aria-label="Показать фото ${index + 1}">
                <img src="${photo}" alt="${property.alt} ${index + 1}" />
            </button>
        `)
        .join('');

    modalGallery.querySelectorAll('.thumb-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const photo = button.dataset.photo;
            modalMainImage.src = photo;
            modalGallery.querySelectorAll('.thumb-btn').forEach((thumb) => thumb.classList.remove('active'));
            button.classList.add('active');
        });
    });

    modal.classList.remove('is-closing');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closePropertyModal() {
    if (!modal) return;
    if (!modal.classList.contains('open')) return;
    modal.classList.add('is-closing');
}

if (modal) {
    modal.addEventListener('animationend', (event) => {
        if (event.target !== modal || event.animationName !== 'modalFadeOut') return;
        modal.classList.remove('open', 'is-closing');
        modal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    });
}

function closeOpenOverlays() {
    if (modal && modal.classList.contains('open')) closePropertyModal();
    if (accountEditModal && accountEditModal.classList.contains('open')) closeAccountEditModal();
    setMobileMenuOpen(false);
    if (advancedFiltersPanel && !advancedFiltersPanel.hasAttribute('hidden')) setAdvancedFiltersOpen(false);
}

function createPropertyCard(property) {
    return `
        <article class="property-card" data-id="${property.id}" tabindex="0">
            <img src="${property.image}" alt="${property.alt}" />
            <button
                class="compare-btn ${compareSelection.has(property.id) ? 'active' : ''}"
                type="button"
                data-id="${property.id}"
                aria-label="${compareSelection.has(property.id) ? 'Убрать из сравнения' : 'Добавить в сравнение'}"
            >
                ${compareSelection.has(property.id) ? '✓' : '⇄'}
            </button>
            <button
                class="favorite-btn ${favorites.has(property.id) ? 'active' : ''}"
                type="button"
                data-id="${property.id}"
                aria-label="${favorites.has(property.id) ? 'Удалить из избранного' : 'Добавить в избранное'}"
            >
                ${favorites.has(property.id) ? '♥' : '♡'}
            </button>
            <div class="property-info">
                <p class="property-price">${formatPrice(property.price)}</p>
                <h3>${property.name}</h3>
                <p>Алматы · ${property.district}</p>
                <span>${property.rooms} комнаты · ${property.area} м²</span>
            </div>
        </article>
    `;
}

function syncResultsCount(list = getFilteredProperties()) {
    if (!resultsCount) return;
    resultsCount.textContent = `${list.length} ${list.length === 1 ? 'квартира' : 'квартиры'}`;
}

// ???????? ?????????? ??????? ????????? ?????? ??????????.

if (searchForm) {
    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        refreshCatalog();
    });
}

if (filterForm) {
    filterForm.addEventListener('submit', (event) => {
        event.preventDefault();
        refreshCatalog();
    });
}

if (sortSelect) {
    sortSelect.addEventListener('change', () => {
        refreshCatalog();
    });
}

if (resetButton) {
    resetButton.addEventListener('click', resetFilters);
}

if (resetAdvancedButton) {
    resetAdvancedButton.addEventListener('click', resetFilters);
}

if (advancedToggleButton && advancedFiltersPanel) {
    advancedToggleButton.addEventListener('click', () => {
        setAdvancedFiltersOpen(advancedToggleButton.getAttribute('aria-expanded') !== 'true');
    });
}

if (advancedFilterForm) {
    advancedFilterForm.addEventListener('submit', (event) => {
        event.preventDefault();
        refreshCatalog();
    });
}

const accountEditModal = document.getElementById('accountEditModal');
const accountEditForm = document.getElementById('editListingForm');
const closeAccountEditModalButton = document.getElementById('closeAccountEditModal');

if (accountEditForm) {
    accountEditForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const propertyId = Number(accountEditForm.dataset.propertyId);
        const properties = getStoredUserProperties().map((property, index) => normalizeUserProperty(property, index));
        const propertyIndex = properties.findIndex((property) => Number(property.id) === propertyId);

        if (propertyIndex === -1) return;

        const formData = new FormData(accountEditForm);
        properties[propertyIndex] = {
            ...properties[propertyIndex],
            isOwner: true,
            ownerId: 'current-user',
            name: formData.get('name') || properties[propertyIndex].name,
            price: Number(formData.get('price')) || properties[propertyIndex].price,
            district: formData.get('district') || properties[propertyIndex].district,
            rooms: Number(formData.get('rooms')) || properties[propertyIndex].rooms,
            area: Number(formData.get('area')) || properties[propertyIndex].area,
            floor: formData.get('floor') ? Number(formData.get('floor')) : properties[propertyIndex].floor,
            totalFloors: formData.get('totalFloors') ? Number(formData.get('totalFloors')) : properties[propertyIndex].totalFloors,
            repair: formData.get('repair') || properties[propertyIndex].repair,
            furniture: formData.get('furniture') || properties[propertyIndex].furniture,
            buildingType: formData.get('buildingType') || properties[propertyIndex].buildingType,
            yearBuilt: formData.get('yearBuilt') ? Number(formData.get('yearBuilt')) : properties[propertyIndex].yearBuilt,
            description: formData.get('description') || properties[propertyIndex].description,
            image: formData.get('image') || properties[propertyIndex].image,
            photos: [formData.get('image') || properties[propertyIndex].image].filter(Boolean),
            alt: formData.get('name') || properties[propertyIndex].alt || 'Квартира'
        };

        saveUserProperties(properties);
        closeAccountEditModal();
        renderAccountPage();
        refreshCatalog();
    });
}

if (closeAccountEditModalButton && accountEditModal) {
    closeAccountEditModalButton.addEventListener('click', () => {
        closeAccountEditModal();
    });
}

const closeAccountEditModalSecondary = document.getElementById('closeAccountEditModalSecondary');
if (closeAccountEditModalSecondary && accountEditModal) {
    closeAccountEditModalSecondary.addEventListener('click', () => {
        closeAccountEditModal();
    });
}

if (accountEditModal) {
    accountEditModal.addEventListener('click', (event) => {
        if (event.target === accountEditModal) {
            closeAccountEditModal();
        }
    });
}

function closeAccountEditModal() {
    if (!accountEditModal) return;
    if (!accountEditModal.classList.contains('open')) return;
    accountEditModal.classList.add('is-closing');
}

if (accountEditModal) {
    accountEditModal.addEventListener('animationend', (event) => {
        if (event.target !== accountEditModal || event.animationName !== 'modalFadeOut') return;
        accountEditModal.classList.remove('open', 'is-closing');
        accountEditModal.setAttribute('aria-hidden', 'true');
    });
}

if (modal) {
    modal.addEventListener('click', (event) => {
        if (event.target instanceof Element && (event.target.dataset.close === 'true' || event.target === modal)) {
            closePropertyModal();
        }
    });
}

if (closeModalButton) {
    closeModalButton.addEventListener('click', closePropertyModal);
}

if (closeModalSecondary) {
    closeModalSecondary.addEventListener('click', closePropertyModal);
}

if (contactButton) {
    contactButton.addEventListener('click', () => {
        alert('Спасибо! Менеджер MEKEN HOME свяжется с вами в ближайшее время.');
    });
}

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeOpenOverlays();
    }
});

initializeMotionEffects();
syncFavoritesCounters();
syncCompareCounters();
syncAccountCounters();
populateDistrictFilter();
initMap();
renderProperties();
renderMapMarkers();
renderFavoritePage();
renderComparePage();
renderAccountPage();

if (advancedFiltersPanel) {
    advancedFiltersPanel.setAttribute('hidden', 'hidden');
}

function initMap() {
    if (!mapContainer || typeof L === 'undefined') return;

    if (!propertyMap) {
        propertyMap = L.map('propertyMap', {
            zoomControl: true,
            scrollWheelZoom: true
        }).setView([43.2389, 76.8897], 11);

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(propertyMap);

        mapLayerGroup = L.layerGroup().addTo(propertyMap);
    }
}
