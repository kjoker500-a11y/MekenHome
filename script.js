const properties = [
    {
        id: 1,
        name: '3-комнатная квартира в спокойном районе Алматы',
        price: 45000000,
        district: 'Бостандыкский район',
        rooms: 3,
        area: 95,
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
        alt: 'Современная квартира',
        description: 'Продаётся 3-комнатная квартира площадью 95 м² в Бостандыкском районе. В доме на 5 этаже, отдельная кухня, просторная гостиная и два спальни. В квартире выполнен ремонт, есть шкафы, кухонный гарнитур и всё необходимое для комфортного проживания. Рядом находятся магазины, остановки общественного транспорта и детские учреждения.',
        coordinates: [43.2354, 76.9110],
        photos: [
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200',
            'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200',
            'https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200',
            'https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200'
        ]
    },
    {
        id: 2,
        name: '2-комнатная квартира с отдельной кухней',
        price: 32500000,
        district: 'Ауэзовский район',
        rooms: 2,
        area: 72,
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800',
        alt: 'Уютная квартира',
        description: 'Продаётся 2-комнатная квартира площадью 72 м² в Ауэзовском районе. Квартира расположена в жилом доме с хорошей транспортной доступностью, кухня отдельная, окна выходят на спокойную сторону. Есть необходимая мебель, кухня оборудована техникой, сделан косметический ремонт. В шаговой доступности магазины, остановки и школа.',
        coordinates: [43.2475, 76.9300],
        photos: [
            'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200',
            'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=1200',
            'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=1200',
            'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=1200'
        ]
    },
    {
        id: 3,
        name: '4-комнатная квартира в Медеуском районе',
        price: 58000000,
        district: 'Медеуский район',
        rooms: 4,
        area: 120,
        image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800',
        alt: 'Светлая квартира',
        description: 'Продаётся 4-комнатная квартира площадью 120 м² в Медеуском районе. Расположена в жилом комплексе с хорошей инфраструктурой и удобным подъездом. Планировка включает просторную гостиную, отдельную кухню и три спальни. В квартире сделан качественный ремонт, установлены пластиковые окна, есть мебель и техника. Рядом находятся супермаркеты, школы, остановки и зелёная зона.',
        coordinates: [43.2128, 77.0300],
        photos: [
            'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200',
            'https://images.unsplash.com/photo-1556912172-45c7feefb3c0?w=1200',
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200',
            'https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200'
        ]
    },
    {
        id: 4,
        name: '3-комнатная квартира с ремонтом в Наурызбайском районе',
        price: 64900000,
        district: 'Наурызбайский район',
        rooms: 3,
        area: 104,
        image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?w=800',
        alt: 'Премиальная квартира в Алматы',
        description: 'Продаётся 3-комнатная квартира площадью 104 м² в Наурызбайском районе. Квартира расположена в современном доме, с отдельной кухней, просторной гостиной и удобной планировкой. Сделан аккуратный ремонт, есть встроенная мебель, техника и качественные отделочные материалы. В районе развитая инфраструктура: магазины, аптеки, остановки и школа в пешей доступности.',
        coordinates: [43.2137, 76.8560],
        photos: [
            'https://images.unsplash.com/photo-1494526585095-c41746248156?w=1200',
            'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=1200',
            'https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=1200',
            'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200'
        ]
    },
    {
        id: 5,
        name: '2-комнатная квартира рядом с транспортом',
        price: 49200000,
        district: 'Турар Рыскулов район',
        rooms: 2,
        area: 81,
        image: 'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=800',
        alt: 'Квартира с панорамой Алматы',
        description: 'Продаётся 2-комнатная квартира площадью 81 м² в Турара Рыскулова. Дом расположен в удобной части района с хорошим транспортным сообщением. В квартире есть две комнаты, отдельная кухня, балкон и достаточно света в течение дня. Проводился ремонт, установлены окна, есть кухня с техникой. Рядом находятся торговые точки, остановки, детский сад и школа.',
        coordinates: [43.2670, 76.9580],
        photos: [
            'https://images.unsplash.com/photo-1502672023488-70e25813eb80?w=1200',
            'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=1200',
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200',
            'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=1200'
        ]
    },
    {
        id: 6,
        name: '4-комнатная квартира для семьи в центре Алматы',
        price: 53700000,
        district: 'Алмалинский район',
        rooms: 4,
        area: 112,
        image: 'https://images.unsplash.com/photo-1460317442991-0ec209397118?w=800',
        alt: 'Семейная квартира',
        description: 'Продаётся 4-комнатная квартира площадью 112 м² в Алмалинском районе. В квартире просторная гостиная, отдельная кухня и несколько функциональных комнат, что удобно для семьи. Ремонт сделан аккуратно, есть встроенные шкафы, кухня оборудована техникой, окна выходят на тихую сторону. В районе есть остановки, магазины, школа и удобный подъезд к центру города.',
        coordinates: [43.2389, 76.8897],
        photos: [
            'https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1200',
            'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200',
            'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200',
            'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200'
        ]
    }
];

const storageKey = 'meken-home-favorites';
const compareKey = 'meken-home-compare';
const userPropertiesStorageKey = 'meken-home-user-properties';
const profileStorageKey = 'meken-home-profile';
const favorites = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]'));
const compareSelection = new Set(JSON.parse(localStorage.getItem(compareKey) || '[]'));
const MAX_COMPARE_COUNT = 3;

const propertyList = document.getElementById('propertyList');
const favoritesList = document.getElementById('favoritesList');
const compareList = document.getElementById('compareList');
const resultsCount = document.getElementById('resultsCount');
const districtFilter = document.getElementById('districtFilter');
const roomsFilter = document.getElementById('roomsFilter');
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
const sortSelect = document.getElementById('sortSelect');
const filterForm = document.getElementById('filters');
const resetButton = document.getElementById('resetFilters');
const searchInput = document.getElementById('searchInput');
const searchForm = document.getElementById('searchForm');
const advancedToggleButton = document.getElementById('toggleAdvancedFilters');
const advancedFiltersPanel = document.getElementById('advancedFiltersPanel');
const advancedFilterForm = document.getElementById('advancedFiltersForm');
const resetAdvancedButton = document.getElementById('resetAdvancedFilters');
const propertyTypeFilter = document.getElementById('propertyTypeFilter');
const advancedRoomsFilter = document.getElementById('advancedRoomsFilter');
const minAreaInput = document.getElementById('minAreaInput');
const maxAreaInput = document.getElementById('maxAreaInput');
const floorInput = document.getElementById('floorInput');
const totalFloorsInput = document.getElementById('totalFloorsInput');
const repairStatusFilter = document.getElementById('repairStatusFilter');
const furnitureFilter = document.getElementById('furnitureFilter');
const buildingTypeFilter = document.getElementById('buildingTypeFilter');
const yearBuiltInput = document.getElementById('yearBuiltInput');

const modal = document.getElementById('propertyModal');
const modalMainImage = document.getElementById('modalMainImage');
const modalGallery = document.getElementById('modalGallery');
const modalTitle = document.getElementById('modalTitle');
const modalPrice = document.getElementById('modalPrice');
const modalMeta = document.getElementById('modalMeta');
const modalDescription = document.getElementById('modalDescription');
const closeModalButton = document.getElementById('closeModal');
const closeModalSecondary = document.getElementById('closeModalSecondary');
const contactButton = document.getElementById('contactButton');
const mapContainer = document.getElementById('propertyMap');
const mobileMenuButton = document.querySelector('.menu-toggle');
let advancedFiltersCloseTimer = null;
let propertyMap = null;
let mapLayerGroup = null;
let revealObserver = null;

function setMobileMenuOpen(isOpen) {
    if (!mobileMenuButton) return;

    document.body.classList.toggle('mobile-menu-open', isOpen);
    mobileMenuButton.setAttribute('aria-expanded', String(isOpen));
    mobileMenuButton.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
}

if (mobileMenuButton) {
    mobileMenuButton.addEventListener('click', () => {
        setMobileMenuOpen(mobileMenuButton.getAttribute('aria-expanded') !== 'true');
    });

    const primaryNavigation = document.getElementById(mobileMenuButton.getAttribute('aria-controls'));
    if (primaryNavigation) {
        primaryNavigation.addEventListener('click', (event) => {
            if (event.target.closest('a')) setMobileMenuOpen(false);
        });
    }

    window.addEventListener('resize', () => {
        if (window.matchMedia('(min-width: 701px)').matches) setMobileMenuOpen(false);
    });
}

function observeRevealTargets(root = document) {
    if (!revealObserver) return;

    const selector = '.properties, .map-section, .about-section, .contacts-section, .favorites-content, .account-shell, .compare-content, .property-card, .account-listing-item, .compare-toolbar, .comparison-table-wrap';
    const targets = [];

    if (root instanceof Element && root.matches(selector)) targets.push(root);
    if (root.querySelectorAll) targets.push(...root.querySelectorAll(selector));

    targets.forEach((target) => {
        if (!target.classList.contains('scroll-reveal')) {
            target.classList.add('scroll-reveal');

            if (target.matches('.property-card')) {
                const siblings = target.parentElement ? [...target.parentElement.children] : [];
                target.style.setProperty('--reveal-delay', `${(siblings.indexOf(target) % 3) * 70}ms`);
            }
        }

        revealObserver.observe(target);
    });
}

function initializeMotionEffects() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

    revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });

    document.documentElement.classList.add('motion-enabled');
    observeRevealTargets();
}

function setAdvancedFiltersOpen(isOpen) {
    if (!advancedFiltersPanel || !advancedToggleButton) return;

    window.clearTimeout(advancedFiltersCloseTimer);
    advancedToggleButton.setAttribute('aria-expanded', String(isOpen));
    advancedToggleButton.textContent = isOpen ? 'Скрыть расширенные фильтры' : 'Расширенные фильтры';

    if (isOpen) {
        advancedFiltersPanel.removeAttribute('hidden');
        requestAnimationFrame(() => {
            if (advancedToggleButton.getAttribute('aria-expanded') === 'true') {
                advancedFiltersPanel.classList.add('is-open');
            }
        });
        return;
    }

    advancedFiltersPanel.classList.remove('is-open');
    advancedFiltersCloseTimer = window.setTimeout(() => {
        if (!advancedFiltersPanel.classList.contains('is-open')) {
            advancedFiltersPanel.setAttribute('hidden', 'hidden');
        }
    }, 340);
}

const districtCoordinates = {
    'Бостандыкский район': [43.2354, 76.9110],
    'Ауэзовский район': [43.2475, 76.9300],
    'Медеуский район': [43.2128, 77.0300],
    'Наурызбайский район': [43.2137, 76.8560],
    'Турар Рыскулов район': [43.2670, 76.9580],
    'Алмалинский район': [43.2389, 76.8897],
    'Алматы': [43.2389, 76.8897]
};

function formatPrice(amount) {
    return `от ${new Intl.NumberFormat('ru-RU').format(amount)} ₸`;
}

function getStoredUserProperties() {
    try {
        const storedValue = JSON.parse(localStorage.getItem(userPropertiesStorageKey) || '[]');
        return Array.isArray(storedValue) ? storedValue : [];
    } catch (error) {
        return [];
    }
}

function normalizeUserProperty(property, index = 0) {
    if (!property || typeof property !== 'object') return null;

    const normalized = {
        ...property,
        id: Number(property.id) || Date.now() + index + 1,
        createdAt: property.createdAt || Date.now() + index + 1,
        isOwner: property.isOwner !== undefined ? Boolean(property.isOwner) : true,
        ownerId: property.ownerId || 'current-user',
        price: Number(property.price) || 0,
        rooms: Number(property.rooms) || 0,
        area: Number(property.area) || 0,
        floor: property.floor !== undefined ? Number(property.floor) : undefined,
        totalFloors: property.totalFloors !== undefined ? Number(property.totalFloors) : undefined,
        yearBuilt: property.yearBuilt !== undefined ? Number(property.yearBuilt) : undefined,
        coordinates: property.coordinates || getDistrictCoordinates(property.district),
        photos: Array.isArray(property.photos) && property.photos.length ? property.photos : [property.image].filter(Boolean)
    };

    return normalized;
}

function saveUserProperties(properties) {
    const normalized = properties
        .map((property, index) => normalizeUserProperty(property, index))
        .filter(Boolean);

    localStorage.setItem(userPropertiesStorageKey, JSON.stringify(normalized));
    return normalized;
}

function getUserProfile() {
    try {
        const storedValue = JSON.parse(localStorage.getItem(profileStorageKey) || '{}');
        return storedValue && typeof storedValue === 'object' ? storedValue : {};
    } catch (error) {
        return {};
    }
}

function saveUserProfile(profile) {
    localStorage.setItem(profileStorageKey, JSON.stringify(profile));
}

function getOwnedUserProperties() {
    return getStoredUserProperties()
        .map((property, index) => normalizeUserProperty(property, index))
        .filter((property) => property && property.isOwner);
}

function removeOwnedProperty(propertyId) {
    const ownedProperties = getOwnedUserProperties().filter((property) => property.id !== Number(propertyId));
    saveUserProperties(ownedProperties);

    if (favorites) {
        const storedFavorites = JSON.parse(localStorage.getItem(storageKey) || '[]');
        const nextFavorites = storedFavorites.filter((id) => Number(id) !== Number(propertyId));
        localStorage.setItem(storageKey, JSON.stringify(nextFavorites));
        favorites.clear();
        nextFavorites.forEach((value) => favorites.add(Number(value)));
    }

    if (compareSelection) {
        const storedComparison = JSON.parse(localStorage.getItem(compareKey) || '[]');
        const nextComparison = storedComparison.filter((id) => Number(id) !== Number(propertyId));
        localStorage.setItem(compareKey, JSON.stringify(nextComparison));
        compareSelection.clear();
        nextComparison.forEach((value) => compareSelection.add(Number(value)));
    }

    syncFavoritesCounters();
    syncCompareCounters();
    renderProperties();
    renderMapMarkers();
    renderFavoritePage();
    renderComparePage();
    renderAccountPage();
}

function getAllProperties() {
    const userProperties = getStoredUserProperties().map((property, index) => ({
        ...property,
        id: Number(property.id) || Date.now() + index,
        createdAt: property.createdAt || Date.now() + index,
        coordinates: property.coordinates || getDistrictCoordinates(property.district),
        area: Number(property.area) || 0,
        price: Number(property.price) || 0,
        rooms: Number(property.rooms) || 0
    }));

    return [...properties, ...userProperties];
}

function getProfileInitials(fullName) {
    return fullName
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || '')
        .join('') || 'ME';
}

function getDistrictCoordinates(district) {
    if (!district) {
        return [43.2389, 76.8897];
    }

    return districtCoordinates[district] || [43.2389, 76.8897];
}

function populateDistrictFilter() {
    if (!districtFilter) return;

    const districts = [...new Set(getAllProperties().map((item) => item.district))].sort();
    districtFilter.innerHTML = '<option value="all">Все районы</option>';

    districts.forEach((district) => {
        const option = document.createElement('option');
        option.value = district;
        option.textContent = district;
        districtFilter.appendChild(option);
    });
}

function getSortedProperties(list) {
    const sortedList = [...list];
    const sortMode = sortSelect ? sortSelect.value : 'newest';

    switch (sortMode) {
        case 'price-asc':
            return sortedList.sort((a, b) => a.price - b.price);
        case 'price-desc':
            return sortedList.sort((a, b) => b.price - a.price);
        case 'area-desc':
            return sortedList.sort((a, b) => Number(b.area) - Number(a.area));
        case 'area-asc':
            return sortedList.sort((a, b) => Number(a.area) - Number(b.area));
        case 'newest':
        default:
            return sortedList.sort((a, b) => Number(b.createdAt ?? b.id) - Number(a.createdAt ?? a.id));
    }
}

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

function buildMarkerPopup(property) {
    return `
        <div class="map-popup">
            <img src="${property.image}" alt="${property.alt || property.name}" />
            <div class="map-popup-title">${property.name}</div>
            <div class="map-popup-price">${formatPrice(property.price)}</div>
            <div class="map-popup-district">${property.district}</div>
            <button type="button" class="map-popup-button" data-property-id="${property.id}">Подробнее</button>
        </div>
    `;
}

function renderMapMarkers() {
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

    const filteredProperties = getFilteredProperties();
    mapLayerGroup.clearLayers();

    if (!filteredProperties.length) {
        propertyMap.setView([43.2389, 76.8897], 11);
        return;
    }

    filteredProperties.forEach((property) => {
        const coordinates = property.coordinates || getDistrictCoordinates(property.district);
        const marker = L.marker(coordinates).addTo(mapLayerGroup);
        marker.bindPopup(buildMarkerPopup(property), { maxWidth: 260 });

        marker.on('popupopen', (event) => {
            const button = event.popup.getElement().querySelector('.map-popup-button');
            if (!button) return;

            button.addEventListener('click', () => {
                openPropertyModal(Number(button.dataset.propertyId));
            });
        });
    });

    if (filteredProperties.length === 1) {
        propertyMap.setView(filteredProperties[0].coordinates || getDistrictCoordinates(filteredProperties[0].district), 13);
        return;
    }

    const bounds = L.latLngBounds(filteredProperties.map((property) => property.coordinates || getDistrictCoordinates(property.district)));
    propertyMap.fitBounds(bounds, { padding: [30, 30], maxZoom: 13 });
}

function syncFavoritesCounters() {
    const counters = document.querySelectorAll('.favorites-count');
    counters.forEach((counter) => {
        counter.textContent = favorites.size;
    });
}

function renderFavorites() {
    document.querySelectorAll('.favorite-btn').forEach((button) => {
        const propertyId = Number(button.dataset.id);
        const isFavorite = favorites.has(propertyId);
        button.textContent = isFavorite ? '♥' : '♡';
        button.classList.toggle('active', isFavorite);
        button.setAttribute('aria-label', isFavorite ? 'Удалить из избранного' : 'Добавить в избранное');
    });

    syncFavoritesCounters();
}

function syncCompareCounters() {
    const counters = document.querySelectorAll('.compare-count');
    counters.forEach((counter) => {
        counter.textContent = compareSelection.size;
    });
}

function syncAccountCounters() {
    const counters = document.querySelectorAll('.account-count');
    counters.forEach((counter) => {
        counter.textContent = getOwnedUserProperties().length;
    });
}

function syncCompareButtons() {
    document.querySelectorAll('.compare-btn').forEach((button) => {
        const propertyId = Number(button.dataset.id);
        const isCompared = compareSelection.has(propertyId);
        button.textContent = isCompared ? '✓' : '⇄';
        button.classList.toggle('active', isCompared);
        button.setAttribute('aria-label', isCompared ? 'Убрать из сравнения' : 'Добавить в сравнение');
    });
}

function saveFavorites() {
    localStorage.setItem(storageKey, JSON.stringify([...favorites]));
    syncFavoritesCounters();
}

function saveComparison() {
    localStorage.setItem(compareKey, JSON.stringify([...compareSelection]));
    syncCompareCounters();
    syncCompareButtons();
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

function renderProperties(list = getFilteredProperties()) {
    if (!propertyList) return;

    syncResultsCount(list);

    if (!list.length) {
        propertyList.innerHTML = `
            <div class="empty-state">
                <h3>По заданным параметрам ничего не найдено</h3>
                <button type="button" class="filter-reset-btn" id="emptyResetFilters">Сбросить фильтры</button>
            </div>
        `;

        const emptyResetButton = document.getElementById('emptyResetFilters');
        if (emptyResetButton) {
            emptyResetButton.addEventListener('click', resetFilters);
        }
        observeRevealTargets(propertyList);
        return;
    }

    propertyList.innerHTML = list.map((property) => createPropertyCard(property)).join('');
    observeRevealTargets(propertyList);
    syncResultsCount(list);

    document.querySelectorAll('.favorite-btn').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.stopPropagation();
            if (!favorites.has(Number(button.dataset.id))) {
                button.classList.remove('is-popping');
                void button.offsetWidth;
                button.classList.add('is-popping');
                button.addEventListener('animationend', () => button.classList.remove('is-popping'), { once: true });
            }
            toggleFavorite(Number(button.dataset.id));
        });
    });

    document.querySelectorAll('.compare-btn').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.stopPropagation();
            toggleCompare(Number(button.dataset.id));
        });
    });

    document.querySelectorAll('.property-card').forEach((card) => {
        const handleCardOpen = () => openPropertyModal(Number(card.dataset.id));
        card.addEventListener('click', handleCardOpen);
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handleCardOpen();
            }
        });
    });
}

function renderFavoritePage() {
    if (!favoritesList) return;

    const savedFavorites = getAllProperties().filter((property) => favorites.has(property.id));

    if (!savedFavorites.length) {
        favoritesList.innerHTML = `
            <div class="favorite-empty-state">
                <h3>Вы пока ничего не добавили в избранное</h3>
                <p>Сохраняйте понравившиеся квартиры и возвращайтесь к ним в любое время.</p>
                <a href="index.html#catalog" class="primary-link">Перейти в каталог</a>
            </div>
        `;
        observeRevealTargets(favoritesList);
        return;
    }

    favoritesList.innerHTML = savedFavorites.map((property) => createPropertyCard(property)).join('');
    observeRevealTargets(favoritesList);

    document.querySelectorAll('.favorite-btn').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.stopPropagation();
            const propertyId = Number(button.dataset.id);
            if (!favorites.has(propertyId)) {
                button.classList.remove('is-popping');
                void button.offsetWidth;
                button.classList.add('is-popping');
                button.addEventListener('animationend', () => button.classList.remove('is-popping'), { once: true });
            }
            toggleFavorite(propertyId);
        });
    });

    document.querySelectorAll('.compare-btn').forEach((button) => {
        button.addEventListener('click', (event) => {
            event.stopPropagation();
            const propertyId = Number(button.dataset.id);
            toggleCompare(propertyId);
        });
    });

    document.querySelectorAll('.property-card').forEach((card) => {
        const handleCardOpen = () => openPropertyModal(Number(card.dataset.id));
        card.addEventListener('click', handleCardOpen);
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                handleCardOpen();
            }
        });
    });
}

function renderAccountPage() {
    syncAccountCounters();
    const accountProfile = document.getElementById('accountProfile');
    const accountListings = document.getElementById('accountListings');
    const profileForm = document.getElementById('profileForm');
    const profileName = document.getElementById('profileName');
    const profileEmail = document.getElementById('profileEmail');
    const profilePhone = document.getElementById('profilePhone');
    const profileGreeting = document.getElementById('profileGreeting');
    const profileInitials = document.getElementById('profileInitials');
    const accountEditModal = document.getElementById('accountEditModal');

    if (!accountProfile && !accountListings && !profileForm) return;

    const profile = getUserProfile();
    const fullName = profile.name || 'Пользователь';

    if (profileName) profileName.value = profile.name || '';
    if (profileEmail) profileEmail.value = profile.email || '';
    if (profilePhone) profilePhone.value = profile.phone || '';

    if (profileGreeting) {
        profileGreeting.textContent = fullName === 'Пользователь' ? 'Добро пожаловать в личный кабинет' : `Здравствуйте, ${fullName}`;
    }

    if (profileInitials) {
        profileInitials.textContent = getProfileInitials(fullName);
    }

    if (profileForm) {
        profileForm.addEventListener('submit', (event) => {
            event.preventDefault();
            const updatedProfile = {
                name: profileName.value.trim() || 'Пользователь',
                email: profileEmail.value.trim(),
                phone: profilePhone.value.trim()
            };
            saveUserProfile(updatedProfile);
            renderAccountPage();
        });
    }

    const userProperties = getOwnedUserProperties();

    if (!accountListings) return;

    if (!userProperties.length) {
        accountListings.innerHTML = `
            <div class="account-empty-state">
                <h3>У вас пока нет объявлений</h3>
                <p>Добавьте своё первое объявление, чтобы оно появилось в этом разделе.</p>
                <a href="index.html#catalog" class="primary-link">Перейти в каталог</a>
            </div>
        `;
        return;
    }

    accountListings.innerHTML = userProperties.map((property) => `
        <article class="account-listing-item" data-id="${property.id}">
            <img src="${property.image || property.photos?.[0] || 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700'}" alt="${property.alt || property.name}" />
            <div class="account-listing-body">
                <div class="account-listing-topline">
                    <p class="account-listing-price">${formatPrice(property.price)}</p>
                    <div class="account-listing-actions">
                        <button type="button" class="account-edit-btn" data-id="${property.id}">Редактировать</button>
                        <button type="button" class="account-delete-btn" data-id="${property.id}">Удалить</button>
                    </div>
                </div>
                <h3>${property.name}</h3>
                <p>${property.district} · ${property.rooms} комнаты · ${property.area} м²</p>
            </div>
        </article>
    `).join('');
    observeRevealTargets(accountListings);

    accountListings.querySelectorAll('.account-edit-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const propertyId = Number(button.dataset.id);
            const property = userProperties.find((item) => Number(item.id) === propertyId);
            if (!property || !accountEditModal) return;

            const form = accountEditModal.querySelector('#editListingForm');
            if (!form) return;

            form.dataset.propertyId = String(propertyId);
            form.querySelector('#editListingName').value = property.name || '';
            form.querySelector('#editListingPrice').value = property.price || '';
            form.querySelector('#editListingDistrict').value = property.district || '';
            form.querySelector('#editListingRooms').value = property.rooms || 1;
            form.querySelector('#editListingArea').value = property.area || '';
            form.querySelector('#editListingFloor').value = property.floor || '';
            form.querySelector('#editListingTotalFloors').value = property.totalFloors || '';
            form.querySelector('#editListingRepair').value = property.repair || 'без ремонта';
            form.querySelector('#editListingFurniture').value = property.furniture || 'без мебели';
            form.querySelector('#editListingBuilding').value = property.buildingType || 'кирпичный';
            form.querySelector('#editListingYear').value = property.yearBuilt || '';
            form.querySelector('#editListingDescription').value = property.description || '';
            form.querySelector('#editListingImage').value = property.image || '';

            accountEditModal.classList.remove('is-closing');
            accountEditModal.classList.add('open');
            accountEditModal.setAttribute('aria-hidden', 'false');
        });
    });

    accountListings.querySelectorAll('.account-delete-btn').forEach((button) => {
        button.addEventListener('click', () => {
            const propertyId = Number(button.dataset.id);
            const confirmed = window.confirm('Удалить это объявление из личного кабинета?');
            if (!confirmed) return;
            removeOwnedProperty(propertyId);
        });
    });
}

function renderComparePage() {
    if (!compareList) return;

    const selectedProperties = getAllProperties().filter((property) => compareSelection.has(property.id));

    if (selectedProperties.length < 2) {
        const message = selectedProperties.length === 0
            ? 'Вы ещё не выбрали квартиры для сравнения.'
            : 'Для сравнения нужно выбрать минимум 2 квартиры.';

        compareList.innerHTML = `
            <div class="compare-empty-state">
                <h3>${message}</h3>
                <p>Добавьте от 2 до 3 объявлений и посмотрите их характеристики рядом.</p>
                <a href="index.html#catalog" class="primary-link">Перейти в каталог</a>
            </div>
        `;
        observeRevealTargets(compareList);
        return;
    }

    const rows = [
        { label: 'Фотография', render: (property) => `<img src="${property.image}" alt="${property.alt}" class="compare-photo" />` },
        { label: 'Название объявления', render: (property) => `<span class="compare-title">${property.name}</span>` },
        { label: 'Цена', render: (property) => `<span class="compare-value">${formatPrice(property.price)}</span>` },
        { label: 'Район', render: (property) => `<span class="compare-value">${property.district}</span>` },
        { label: 'Количество комнат', render: (property) => `<span class="compare-value">${property.rooms} ${property.rooms === 1 ? 'комната' : 'комнаты'}</span>` },
        { label: 'Площадь', render: (property) => `<span class="compare-value">${property.area} м²</span>` },
        { label: 'Этаж', render: (property) => `<span class="compare-value">${property.floor || 'Не указано'}</span>` },
        { label: 'Состояние квартиры', render: (property) => `<span class="compare-value">${property.condition || 'Не указано'}</span>` }
    ];

    const headerCells = selectedProperties.map((property) => `
        <th class="compare-property-column">
            <div class="compare-property-header">
                <div>
                    <span class="compare-property-price">${formatPrice(property.price)}</span>
                    <p>${property.name}</p>
                </div>
                <button type="button" class="compare-remove-btn" data-id="${property.id}">Убрать</button>
            </div>
        </th>
    `).join('');

    const bodyRows = rows.map((row) => `
        <tr>
            <th class="compare-label">${row.label}</th>
            ${selectedProperties.map((property) => `<td>${row.render(property)}</td>`).join('')}
        </tr>
    `).join('');

    compareList.innerHTML = `
        <div class="compare-toolbar">
            <div class="compare-summary">Выбрано ${selectedProperties.length} ${selectedProperties.length === 1 ? 'квартира' : 'квартиры'}</div>
            <button type="button" class="compare-clear-btn">Очистить сравнение</button>
        </div>
        <div class="comparison-table-wrap">
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th class="compare-feature-column">Характеристика</th>
                        ${headerCells}
                    </tr>
                </thead>
                <tbody>
                    ${bodyRows}
                </tbody>
            </table>
        </div>
    `;
    observeRevealTargets(compareList);

    compareList.querySelectorAll('.compare-remove-btn').forEach((button) => {
        button.addEventListener('click', () => {
            toggleCompare(Number(button.dataset.id));
        });
    });

    const clearButton = compareList.querySelector('.compare-clear-btn');
    if (clearButton) {
        clearButton.addEventListener('click', clearComparison);
    }
}

function refreshCatalog() {
    const filteredProperties = getFilteredProperties();
    renderProperties(filteredProperties);
    renderMapMarkers();
}

function resetFilters() {
    if (districtFilter) districtFilter.value = 'all';
    if (roomsFilter) roomsFilter.value = 'all';
    if (minPriceInput) minPriceInput.value = '';
    if (maxPriceInput) maxPriceInput.value = '';
    if (searchInput) searchInput.value = '';
    if (propertyTypeFilter) propertyTypeFilter.value = 'all';
    if (advancedRoomsFilter) advancedRoomsFilter.value = 'all';
    if (minAreaInput) minAreaInput.value = '';
    if (maxAreaInput) maxAreaInput.value = '';
    if (floorInput) floorInput.value = '';
    if (totalFloorsInput) totalFloorsInput.value = '';
    if (repairStatusFilter) repairStatusFilter.value = 'all';
    if (furnitureFilter) furnitureFilter.value = 'all';
    if (buildingTypeFilter) buildingTypeFilter.value = 'all';
    if (yearBuiltInput) yearBuiltInput.value = '';
    if (sortSelect) {
        sortSelect.value = 'newest';
    }
    refreshCatalog();
}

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
