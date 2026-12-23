'use strict';

(function initCasa43() {
  const DATA = window.CASA43_DATA;
  if (!DATA) return;

  const state = {
    activeCategory: DATA.categories[0].id,
    activeFilter: 'todos',
    searchQuery: '',
    activeSpace: DATA.spaces[0].id,
    shortlist: new Set(),
    selectedTime: '20:00'
  };

  // Referencias al DOM
  const el = {
    serviceStatus: document.getElementById('service-status'),
    serviceStatusText: document.getElementById('service-status-text'),
    menuToggle: document.getElementById('menu-toggle'),
    primaryNav: document.getElementById('primary-nav'),
    categoryTabs: document.getElementById('category-tabs'),
    dietFilters: document.getElementById('diet-filters'),
    menuSearch: document.getElementById('menu-search'),
    menuGrid: document.getElementById('menu-grid'),
    menuEmpty: document.getElementById('menu-empty'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    spaceSelector: document.getElementById('space-selector'),
    spaceDetails: document.getElementById('space-details'),
    spaceImage: document.getElementById('space-image'),
    spaceCapacityBadge: document.getElementById('space-capacity-badge'),
    shortlistTrigger: document.getElementById('shortlist-trigger'),
    shortlistCount: document.getElementById('shortlist-count'),
    shortlistDrawer: document.getElementById('shortlist-drawer'),
    drawerBackdrop: document.getElementById('drawer-backdrop'),
    drawerClose: document.getElementById('drawer-close'),
    drawerBody: document.getElementById('drawer-body'),
    drawerTotalAmount: document.getElementById('drawer-total-amount'),
    clearShortlist: document.getElementById('clear-shortlist'),
    proceedReserve: document.getElementById('proceed-reserve'),
    shortlistAttach: document.getElementById('shortlist-attach'),
    attachCount: document.getElementById('attach-count'),
    viewShortlistInline: document.getElementById('view-shortlist-inline'),
    resDate: document.getElementById('res-date'),
    resGuests: document.getElementById('res-guests'),
    guestsDec: document.getElementById('guests-dec'),
    guestsInc: document.getElementById('guests-inc'),
    timeSlots: document.getElementById('time-slots'),
    resTime: document.getElementById('res-time'),
    resForm: document.getElementById('reservation-form'),
    confirmationModal: document.getElementById('confirmation-modal'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalClose: document.getElementById('modal-close'),
    confCode: document.getElementById('conf-code'),
    confDetails: document.getElementById('conf-details'),
    copyConfirmation: document.getElementById('copy-confirmation'),
    toast: document.getElementById('toast'),
    currentYear: document.getElementById('current-year')
  };

  let lastConfirmationSummary = '';
  let toastTimer = null;

  function showToast(message) {
    if (!el.toast) return;
    el.toast.textContent = message;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.toast.classList.remove('is-visible');
    }, 2800);
  }

  function formatCurrency(value) {
    return '$' + Number(value).toFixed(2);
  }

  function updateServiceStatus() {
    if (!el.serviceStatus || !el.serviceStatusText) return;
    const now = new Date();
    const day = now.getDay(); // 0 = Domingo, 1 = Lunes
    const hour = now.getHours() + now.getMinutes() / 60;

    let isOpen = false;
    if (day >= 2 && day <= 6) {
      isOpen = hour >= 12 && hour < 23;
    } else if (day === 0) {
      isOpen = hour >= 12 && hour < 19;
    }

    if (day === 1) {
      el.serviceStatus.classList.add('is-closed');
      el.serviceStatusText.textContent = 'Cerrado hoy lunes · Abrimos mañana a las 12:00';
    } else if (isOpen) {
      el.serviceStatus.classList.remove('is-closed');
      el.serviceStatusText.textContent = 'Servicio abierto ahora · Cocina y Barra activas';
    } else {
      el.serviceStatus.classList.add('is-closed');
      el.serviceStatusText.textContent = 'Fuera de horario · Reservaciones en línea disponibles';
    }
  }

  function setupNavigation() {
    if (!el.menuToggle || !el.primaryNav) return;

    el.menuToggle.addEventListener('click', () => {
      const expanded = el.menuToggle.getAttribute('aria-expanded') === 'true';
      el.menuToggle.setAttribute('aria-expanded', String(!expanded));
      el.primaryNav.classList.toggle('is-open', !expanded);
    });

    el.primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        el.menuToggle.setAttribute('aria-expanded', 'false');
        el.primaryNav.classList.remove('is-open');
      });
    });
  }

  function renderCategoryTabs() {
    if (!el.categoryTabs) return;
    el.categoryTabs.innerHTML = '';

    DATA.categories.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-tab' + (cat.id === state.activeCategory ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(cat.id === state.activeCategory));
      btn.textContent = cat.label;

      btn.addEventListener('click', () => {
        state.activeCategory = cat.id;
        renderCategoryTabs();
        renderDishes();
      });

      el.categoryTabs.appendChild(btn);
    });
  }

  function getFilteredDishes() {
    const query = state.searchQuery.trim().toLowerCase();

    return DATA.dishes.filter((dish) => {
      const matchesCategory = query ? true : dish.category === state.activeCategory;
      const matchesFilter =
        state.activeFilter === 'todos' || dish.tags.includes(state.activeFilter);
      const matchesQuery =
        !query ||
        dish.name.toLowerCase().includes(query) ||
        dish.description.toLowerCase().includes(query);

      return matchesCategory && matchesFilter && matchesQuery;
    });
  }

  function renderDishes() {
    if (!el.menuGrid || !el.menuEmpty) return;
    const filtered = getFilteredDishes();
    el.menuGrid.innerHTML = '';

    if (filtered.length === 0) {
      el.menuEmpty.classList.remove('is-hidden');
      return;
    }

    el.menuEmpty.classList.add('is-hidden');

    filtered.forEach((dish) => {
      const isSelected = state.shortlist.has(dish.id);
      const card = document.createElement('article');
      card.className = 'dish-card';

      const tagsHtml = dish.tagLabels
        .map((label) => {
          const isSignature = label.toLowerCase().includes('firma');
          return `<span class="dish-tag${isSignature ? ' is-signature' : ''}">${label}</span>`;
        })
        .join('');

      card.innerHTML = `
        <div>
          <div class="dish-head">
            <h3 class="dish-title">${dish.name}</h3>
            <span class="dish-price">${formatCurrency(dish.price)}</span>
          </div>
          <p class="dish-desc">${dish.description}</p>
        </div>
        <div class="dish-foot">
          <div class="dish-tags">${tagsHtml}</div>
          <button type="button" class="dish-add-btn${isSelected ? ' is-selected' : ''}" data-dish-id="${dish.id}">
            ${isSelected ? 'En mi selección' : 'Agregar'}
          </button>
        </div>
      `;

      const addBtn = card.querySelector('.dish-add-btn');
      addBtn.addEventListener('click', () => toggleShortlist(dish.id));
      el.menuGrid.appendChild(card);
    });
  }

  function toggleShortlist(dishId) {
    if (state.shortlist.has(dishId)) {
      state.shortlist.delete(dishId);
      showToast('Platillo retirado de su selección.');
    } else {
      state.shortlist.add(dishId);
      showToast('Platillo agregado a su selección.');
    }
    syncShortlistUI();
    renderDishes();
  }

  function syncShortlistUI() {
    const count = state.shortlist.size;
    if (el.shortlistCount) el.shortlistCount.textContent = String(count);
    if (el.attachCount) el.attachCount.textContent = String(count);
    if (el.shortlistAttach) {
      el.shortlistAttach.classList.toggle('is-hidden', count === 0);
    }

    if (!el.drawerBody || !el.drawerTotalAmount) return;

    if (count === 0) {
      el.drawerBody.innerHTML =
        '<p class="drawer-empty">Aún no ha seleccionado platillos. Explore La Carta para armar su pre-selección de mesa.</p>';
      el.drawerTotalAmount.textContent = '$0.00';
      return;
    }

    let total = 0;
    el.drawerBody.innerHTML = '';

    state.shortlist.forEach((id) => {
      const dish = DATA.dishes.find((item) => item.id === id);
      if (!dish) return;
      total += dish.price;

      const row = document.createElement('div');
      row.className = 'shortlist-item';
      row.innerHTML = `
        <div class="shortlist-item-info">
          <strong>${dish.name}</strong>
          <span>${formatCurrency(dish.price)}</span>
        </div>
        <button type="button" class="shortlist-remove" data-remove-id="${dish.id}">Quitar</button>
      `;

      row.querySelector('.shortlist-remove').addEventListener('click', () => {
        state.shortlist.delete(dish.id);
        syncShortlistUI();
        renderDishes();
      });

      el.drawerBody.appendChild(row);
    });

    el.drawerTotalAmount.textContent = formatCurrency(total);
  }

  function setupMenuFilters() {
    if (el.dietFilters) {
      el.dietFilters.querySelectorAll('.filter-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          state.activeFilter = chip.dataset.filter || 'todos';
          el.dietFilters
            .querySelectorAll('.filter-chip')
            .forEach((c) => c.classList.toggle('is-active', c === chip));
          renderDishes();
        });
      });
    }

    if (el.menuSearch) {
      el.menuSearch.addEventListener('input', (event) => {
        state.searchQuery = event.target.value;
        renderDishes();
      });
    }

    if (el.resetFiltersBtn) {
      el.resetFiltersBtn.addEventListener('click', () => {
        state.activeFilter = 'todos';
        state.searchQuery = '';
        if (el.menuSearch) el.menuSearch.value = '';
        if (el.dietFilters) {
          el.dietFilters.querySelectorAll('.filter-chip').forEach((c) => {
            c.classList.toggle('is-active', c.dataset.filter === 'todos');
          });
        }
        renderDishes();
      });
    }
  }

  function renderSpaces() {
    if (!el.spaceSelector || !el.spaceDetails) return;
    el.spaceSelector.innerHTML = '';

    DATA.spaces.forEach((space) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'space-tab' + (space.id === state.activeSpace ? ' is-active' : '');
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', String(space.id === state.activeSpace));
      btn.textContent = space.name;

      btn.addEventListener('click', () => {
        state.activeSpace = space.id;
        renderSpaces();
      });

      el.spaceSelector.appendChild(btn);
    });

    const current = DATA.spaces.find((s) => s.id === state.activeSpace) || DATA.spaces[0];
    el.spaceDetails.innerHTML = `
      <h3>${current.name}</h3>
      <p>${current.atmosphere}</p>
      <div class="space-meta-row">
        <span><strong>Ideal para:</strong> ${current.idealFor}</span>
        <span><strong>Disponibilidad:</strong> ${current.schedule}</span>
      </div>
    `;

    if (el.spaceImage) {
      el.spaceImage.src = current.image;
      el.spaceImage.alt = current.alt;
    }
    if (el.spaceCapacityBadge) {
      el.spaceCapacityBadge.textContent = current.capacity;
    }
  }

  function setupDrawer() {
    const openDrawer = () => {
      if (!el.shortlistDrawer) return;
      el.shortlistDrawer.classList.add('is-open');
      el.shortlistDrawer.setAttribute('aria-hidden', 'false');
    };

    const closeDrawer = () => {
      if (!el.shortlistDrawer) return;
      el.shortlistDrawer.classList.remove('is-open');
      el.shortlistDrawer.setAttribute('aria-hidden', 'true');
    };

    if (el.shortlistTrigger) el.shortlistTrigger.addEventListener('click', openDrawer);
    if (el.viewShortlistInline) el.viewShortlistInline.addEventListener('click', openDrawer);
    if (el.drawerBackdrop) el.drawerBackdrop.addEventListener('click', closeDrawer);
    if (el.drawerClose) el.drawerClose.addEventListener('click', closeDrawer);
    if (el.proceedReserve) el.proceedReserve.addEventListener('click', closeDrawer);

    if (el.clearShortlist) {
      el.clearShortlist.addEventListener('click', () => {
        state.shortlist.clear();
        syncShortlistUI();
        renderDishes();
        showToast('Selección vaciada.');
      });
    }
  }

  function setupReservationForm() {
    if (el.resDate) {
      const today = new Date();
      const isoToday = today.toISOString().split('T')[0];
      el.resDate.min = isoToday;
      el.resDate.value = isoToday;
    }

    if (el.guestsDec && el.guestsInc && el.resGuests) {
      el.guestsDec.addEventListener('click', () => {
        const val = parseInt(el.resGuests.value, 10) || 2;
        if (val > 1) el.resGuests.value = String(val - 1);
      });

      el.guestsInc.addEventListener('click', () => {
        const val = parseInt(el.resGuests.value, 10) || 2;
        if (val < 18) el.resGuests.value = String(val + 1);
      });
    }

    if (el.timeSlots && el.resTime) {
      state.selectedTime = DATA.timeSlots[4] || DATA.timeSlots[0];
      el.resTime.value = state.selectedTime;

      const renderTimeSlots = () => {
        el.timeSlots.innerHTML = '';
        DATA.timeSlots.forEach((slot) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'time-slot' + (slot === state.selectedTime ? ' is-selected' : '');
          btn.setAttribute('role', 'radio');
          btn.setAttribute('aria-checked', String(slot === state.selectedTime));
          btn.textContent = slot;

          btn.addEventListener('click', () => {
            state.selectedTime = slot;
            el.resTime.value = slot;
            renderTimeSlots();
          });

          el.timeSlots.appendChild(btn);
        });
      };

      renderTimeSlots();
    }

    if (!el.resForm) return;

    el.resForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const dateInput = document.getElementById('res-date');
      const nameInput = document.getElementById('res-name');
      const phoneInput = document.getElementById('res-phone');
      const zoneInput = document.getElementById('res-zone');
      const occasionInput = document.getElementById('res-occasion');
      const notesInput = document.getElementById('res-notes');

      const errDate = document.getElementById('err-date');
      const errName = document.getElementById('err-name');
      const errPhone = document.getElementById('err-phone');
      const errTime = document.getElementById('err-time');

      [dateInput, nameInput, phoneInput].forEach((input) => input.classList.remove('is-invalid'));
      [errDate, errName, errPhone, errTime].forEach((node) => {
        if (node) node.textContent = '';
      });

      let valid = true;

      if (!dateInput.value) {
        errDate.textContent = 'Seleccione una fecha válida.';
        dateInput.classList.add('is-invalid');
        valid = false;
      }

      if (!el.resTime.value) {
        errTime.textContent = 'Seleccione un horario.';
        valid = false;
      }

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        errName.textContent = 'Ingrese el nombre del titular.';
        nameInput.classList.add('is-invalid');
        valid = false;
      }

      const cleanPhone = phoneInput.value.replace(/\D/g, '');
      if (cleanPhone.length < 7) {
        errPhone.textContent = 'Ingrese un número de contacto válido.';
        phoneInput.classList.add('is-invalid');
        valid = false;
      }

      if (!valid) {
        showToast('Revise los campos marcados antes de continuar.');
        return;
      }

      const code = 'C43-' + Math.floor(1000 + Math.random() * 9000);
      const selectedDishes = Array.from(state.shortlist)
        .map((id) => DATA.dishes.find((d) => d.id === id)?.name)
        .filter(Boolean);

      const summaryObj = {
        codigo: code,
        titular: nameInput.value.trim(),
        telefono: phoneInput.value.trim(),
        fecha: dateInput.value,
        hora: el.resTime.value,
        comensales: el.resGuests.value,
        zona: zoneInput.value,
        ocasion: occasionInput.value,
        notas: notesInput.value.trim() || 'Ninguna',
        platillos: selectedDishes.length ? selectedDishes.join(', ') : 'A definir en mesa'
      };

      openConfirmationModal(summaryObj);
    });
  }

  function openConfirmationModal(data) {
    if (!el.confirmationModal || !el.confCode || !el.confDetails) return;

    el.confCode.textContent = data.codigo;
    el.confDetails.innerHTML = `
      <div><dt>Titular</dt><dd>${data.titular}</dd></div>
      <div><dt>Comensales</dt><dd>${data.comensales} personas</dd></div>
      <div><dt>Fecha y hora</dt><dd>${data.fecha} · ${data.hora}</dd></div>
      <div><dt>Zona preferida</dt><dd>${data.zona}</dd></div>
      <div><dt>Ocasión</dt><dd>${data.ocasion}</dd></div>
      <div><dt>Contacto</dt><dd>${data.telefono}</dd></div>
      <div style="grid-column: 1 / -1;"><dt>Pre-selección de carta</dt><dd>${data.platillos}</dd></div>
    `;

    lastConfirmationSummary = [
      `Reserva Casa 43 (${data.codigo})`,
      `Titular: ${data.titular}`,
      `Fecha: ${data.fecha} a las ${data.hora}`,
      `Comensales: ${data.comensales}`,
      `Zona: ${data.zona}`,
      `Ocasión: ${data.ocasion}`,
      `Notas: ${data.notas}`,
      `Pre-selección: ${data.platillos}`
    ].join('\n');

    el.confirmationModal.classList.add('is-open');
    el.confirmationModal.setAttribute('aria-hidden', 'false');
  }

  function setupModalAndClipboard() {
    const closeModal = () => {
      if (!el.confirmationModal) return;
      el.confirmationModal.classList.remove('is-open');
      el.confirmationModal.setAttribute('aria-hidden', 'true');
    };

    if (el.modalBackdrop) el.modalBackdrop.addEventListener('click', closeModal);
    if (el.modalClose) el.modalClose.addEventListener('click', closeModal);

    if (el.copyConfirmation) {
      el.copyConfirmation.addEventListener('click', async () => {
        try {
          await navigator.clipboard.writeText(lastConfirmationSummary);
          showToast('Resumen de reservación copiado.');
        } catch {
          showToast('No fue posible copiar automáticamente.');
        }
      });
    }

    document.querySelectorAll('.copy-btn').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const text = btn.dataset.copy;
        if (!text) return;
        try {
          await navigator.clipboard.writeText(text);
          showToast(`Copiado: ${text}`);
        } catch {
          showToast(text);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeModal();
        if (el.shortlistDrawer && el.shortlistDrawer.classList.contains('is-open')) {
          el.shortlistDrawer.classList.remove('is-open');
          el.shortlistDrawer.setAttribute('aria-hidden', 'true');
        }
      }
    });
  }

  // Inicialización
  if (el.currentYear) {
    el.currentYear.textContent = String(new Date().getFullYear());
  }

  updateServiceStatus();
  setupNavigation();
  renderCategoryTabs();
  renderDishes();
  setupMenuFilters();
  renderSpaces();
  setupDrawer();
  syncShortlistUI();
  setupReservationForm();
  setupModalAndClipboard();
})();
