'use strict';

/* ---------------------------------------------------------
   Datos iniciales de la lista
   --------------------------------------------------------- */
/*
 * Catálogo inicial v2. Se aplica una sola vez a los estados anteriores.
 * Una vez que una lista guarda defaultCatalogVersion=2, los cambios futuros a
 * DEFAULT_GROUPS no se propagan a esa lista. No incrementar esta versión sin
 * una solicitud explícita de otra migración global.
 */
const DEFAULT_CATALOG_VERSION = 2;
const DEFAULT_GROUPS = [
  { name: 'CARNES', items: ['Pechuga', 'Patitas de pollo', 'Caderitas', 'Muslo y ala', 'Carne chica', 'Cerdo', 'Osobuco', 'Falda'] },
  { name: 'EMBUTIDOS', items: ['Pancho', 'Chorizo napolitano', 'Butifarra', 'Parrillero'] },
  { name: 'CONGELADOS', items: ['Nuggets', 'Milanesas', 'Queso granulado', 'Jamón', 'Requesón', 'Cheddar', 'Papitas', 'Vori vori', 'Ñoquis', 'Ravioles', 'Disco de empanada', 'Paté'] },
  { name: 'FIDEOS/ARROZ', items: ['Fideo moñito', 'Fideo dadito', 'Caracolito', 'Tallarín listón', 'Nido', 'Arroz', 'Ramen', 'Fideo de arroz'] },
  { name: 'PANIFICADOS', items: ['Pan', 'Pan sándwich', 'Pan hamburguesa', 'Pan pancho', 'Pan de ajo', 'Pan árabe', 'Rapidita', 'Coquito', 'Chipita'] },
  { name: 'BEBIDAS', items: ['Leche', 'Aquarius', 'Ades manzana', 'Vino', 'Cachaza'] },
  { name: 'CONFITES', items: ['Pepas', 'Rumba', 'Nikito frutilla/DDL', 'Anillos de coco', 'Tippy', 'Terrabusi', 'Lincoln', 'Oreos', 'Alfajor (caja)', 'Turrón (caja)', 'Cereal (choco, maíz)', 'Nestoon', 'Maní desayuno chico'] },
  { name: 'SNACKS', items: ['Papitas', 'Presunto', 'Saladix', 'Chuche sano', 'Maní picante'] },
  { name: 'DESAYUNO', items: ['Azúcar', 'Café normal', 'Chocolatada', 'Edulcorante', 'Café de soja', 'Café descafeinado', 'Cocido', 'Té tilo', 'Té anís', 'Té jengibre', 'Té Hornimans', 'Té rojo'] },
  { name: 'DULCES', items: ['Dulce de guayaba', 'Mermeladas', 'Dulce de leche', 'Miel', 'Leche condensada', 'Caramelitos de miel', 'Yummy'] },
  { name: 'COCINA', items: ['Aceite', 'Conserva', 'Manteca', 'Sal', 'Sal condimentada', 'Salsa de pizza', 'Aceitunas', 'Vinagre de manzana', 'Atún', 'Sardina'] },
  { name: 'CONDIMENTOS', items: ['Limón y orégano', 'Ajo y cebolla', 'Nuez moscada', 'Laurel', 'Romero', 'Provenzal', 'Orégano', 'Ají', 'Condimento para pollo', 'Albahaca', 'Comino', 'Pimienta'] },
  { name: 'TERERÉ/MATÉ', items: ['Yerba común', 'Megamente', 'Mix manzanilla', 'Eneldo', 'Siempre vive', 'Flor de Jamaica', 'Cola de caballo'] },
  { name: 'SECOS', items: ['Harina de maíz', 'Almidón de mandioca', 'Harina L/C', 'Levadura seca', 'Royal', 'Canela', 'Yerba Indega', 'Pororó', 'Poroto', 'Mezcla para bizcocho/brownie (Mazei)'] },
  { name: 'SALSAS', items: ['Mayonesa', 'Ketchup', 'Ahumada/Asado', 'Ajo', 'Savora'] },
  { name: 'VERDURAS', items: ['Tomate', 'Repollo', 'Papa', 'Cebolla', 'Locote', 'Ajo', 'Zanahoria', 'Batata', 'Jengibre', 'Remolacha'] },
  { name: 'FRUTAS', items: ['Limón', 'Uva', 'Banana', 'Manzana', 'Melón', 'Sandía', 'Piña', 'Naranja', 'Mandarina', 'Frutilla'] },
  { name: 'LIMPIEZA', items: ['Bolsa de basura 150/100', 'Esponjas', 'Detergente', 'Alambrillo', 'Guantes de látex', 'Trapo de piso', 'Papel higiénico'] },
  { name: 'LAVADERO', items: ['Confort concentrado', 'Jabón p/ ropa', 'Lavandina', 'Desodorante de ambiente', 'Mata todo', 'Stick mosquito', 'Mata todo para fuera'] },
  { name: 'HIGIENE', items: ['Desodorantes', 'Toallita húmeda', 'Jabón antibac', 'Mode', 'Desodorante', 'Jabón Dove', 'Quitaesmalte'] },
  { name: 'ELEMENTOS DE COCINA', items: ['Servilleta', 'Moldes de papel air fryer', 'Papel aluminio', 'Papel manteca', 'Bolsas para congelar', 'Potes para congelar'] },
  { name: 'UTILES', items: ['Estante para ropa sucia', 'Porta bizcochos para exhibidor', 'Tarteletas 4/6', 'Batidores de leche', 'Balanza', 'Espejo mediano'] },
  { name: 'HERRAMIENTAS', items: ['Escuadras', 'Bisagras', 'Pasador de cerradura', 'Focos', 'Mata moscas raqueta', 'Vela citronela/aromas'] }
];
const PREVIOUS_DEFAULT_GROUPS_V1 = [
  {
    name: 'Carnes, congelados y proteínas',
    items: ['Pechuga', 'Patitas de pollo', 'Cederiras', 'Muslo y ala', 'Carne chica', 'Cerdo', 'Osobuco', 'Falda', 'Pancho', 'Chorizo', 'Nuggets', 'Milanesas', 'Paté', 'Queso granulado', 'Jamón', 'Requesón', 'Papitas', 'Vori vori', 'Ñoquis', 'Ravioles', 'Disco de empanada', 'Atún', 'Sardina']
  },
  {
    name: 'Pastas, arroz y legumbres',
    items: ['Fideo moñito', 'Fideo dadito', 'Caracolito', 'Tallarín listón', 'Fideo nido', 'Arroz', 'Ramen', 'Fideo de arroz']
  },
  {
    name: 'Panificados',
    items: ['Pan', 'Pan sándwich', 'Pan de hamburguesa', 'Pan de pancho', 'Pan de ajo', 'Pan árabe', 'Rapidita', 'Coquito', 'Chipita']
  },
  {
    name: 'Desayuno, bebidas y snacks',
    items: ['Huevo', 'Leche', 'Vino', 'Jugos (Aquarius)', 'Ades manzana', 'Azúcar', 'Edulcorante', 'Galletitas (pepas, rumba, nikito frutilla/DDL, anillos de coco, Tippy, Terrabusi, Lincoln)', 'Alfajor (caja)', 'Turrón (caja)', 'Cereal (chocolate, maíz)', 'Maní desayuno chico', 'Papitas', 'Presunto', 'Saladix', 'Chuche sano', 'Café de soja', 'Dulce de guayaba / mermelada', 'Dulce de leche', 'Miel', 'Leche condensada', 'Caramelitos de miel', 'Yummy', 'Maní picante']
  },
  {
    name: 'Conservas y básicos',
    items: ['Conserva', 'Manteca', 'Sal', 'Sal condimentada', 'Salsa de pizza', 'Aceitunas', 'Vinagre de manzana']
  },
  {
    name: 'Condimentos',
    items: ['Condimentos limón y orégano / ajo y cebolla', 'Nuez moscada', 'Laurel', 'Romero', 'Provenzal', 'Orégano', 'Ají', 'Condimento para pollo', 'Albahaca', 'Comino', 'Flor de Jamaica', 'Cola de caballo']
  },
  {
    name: 'Harinas y repostería',
    items: ['Harina de maíz', 'Almidón de mandioca', 'Aceite', 'Harina L/C', 'Levadura seca', 'Royal', 'Canela', 'Yerba Indega', 'Pororó', 'Poroto', 'Mezcla para bizcocho / brownie (Mazei)']
  },
  {
    name: 'Salsas y aderezos',
    items: ['Mayonesa', 'Ketchup', 'Ahumada / Asado', 'Ajo', 'Savora']
  },
  {
    name: 'Verduras',
    items: ['Tomate', 'Repollo', 'Papa', 'Cebolla', 'Locote', 'Ajo', 'Zanahoria', 'Batata', 'Jengibre', 'Remolacha']
  },
  {
    name: 'Frutas',
    items: ['Limón', 'Uva', 'Banana', 'Manzana', 'Melón', 'Sandía', 'Piña', 'Naranja', 'Mandarina', 'Frutilla']
  },
  {
    name: 'Limpieza del hogar',
    items: ['Bolsa de basura 150 / 100 L', 'Esponjas', 'Detergente', 'Alambrillo', 'Guantes de látex', 'Trapo de piso', 'Papel higiénico', 'Servilleta', 'Confort concentrado', 'Jabón para ropa', 'Lavandina', 'Desodorante de ambiente', 'Mata todo', 'Stick mosquito', 'Mata todo para exterior']
  },
  {
    name: 'Higiene personal',
    items: ['Desodorantes', 'Toallita húmeda', 'Jabón antibacterial', 'Mode', 'Desodorante', 'Jabón Dove', 'Quitaesmalte']
  },
  {
    name: 'Descartables y cocina',
    items: ['Moldes de papel para air fryer', 'Papel aluminio', 'Papel manteca', 'Bolsas para congelar', 'Potes para congelar', 'Porta bizcochos para exhibidor', 'Tarteletas 4 / 6', 'Batidor de leche', 'Balanza']
  },
  {
    name: 'Hogar y ferretería',
    items: ['Estante para ropa sucia', 'Espejo mediano', 'Escuadras', 'Bisagras', 'Pasador de cerradura', 'Focos', 'Mata moscas raqueta', 'Vela de citronela / aromas']
  }
];

const $ = function (id) { return document.getElementById(id); };
const STATE_KEY = 'compra.shopping-list.v1';
const GUEST_KEY = STATE_KEY + '.guest';
const PROMOS_URL = 'https://yosoymitxel.github.io/promociones-tarjetas-bancos-paraguay-py/promos.json';
const SUPABASE_URL = 'https://uxhftljmnljmtyynzyie.supabase.co';
const SUPABASE_KEY = 'sb_publishable_-SUBO7VrZiXyeWFRoXzZ9Q_4Vm5xS3g';
const AUTH_REDIRECT = 'https://yosoymitxel.github.io/Web-scrapping/';
const storage = {
  get: function (key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value == null ? fallback : JSON.parse(value);
    } catch (_) { return fallback; }
  },
  set: function (key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (_) { return false; }
  }
};
const normalize = function (value) {
  return String(value == null ? '' : value)
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase('es-PY').replace(/[^a-z0-9]+/g, ' ').trim();
};
const escapeHTML = function (value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char];
  });
};
// Listas largas: se escribe para filtrar en vez de abrir el selector nativo del celular (Awesomplete).
// Sirve para <select> (sigue guardando el valor, oculto) y para <input list>. Las opciones se leen al abrir.
const selectPickers = {};
const syncPicker = function (id) { if (selectPickers[id]) selectPickers[id](); };
const makePicker = function (id) {
  if (!window.Awesomplete) return; // Sin la librería quedan los selectores nativos.
  const field = $(id), isSelect = field.tagName === 'SELECT', source = isSelect ? field : field.list;
  let input = field;
  if (isSelect) {
    input = document.createElement('input');
    input.type = 'text';
    input.id = id + 'Search';
    input.className = field.className;
    field.before(input);
    field.hidden = true;
  }
  input.classList.add('picker-input');
  // Si no, el lector de pantalla suma al nombre del campo el contador de opciones.
  if (input.closest('label')) input.setAttribute('aria-label', input.closest('label').firstElementChild.textContent);
  const showCurrent = selectPickers[id] = function () {
    const text = field.selectedOptions && field.selectedOptions[0] ? field.selectedOptions[0].text : '';
    if (isSelect) { input.placeholder = text; if (document.activeElement !== input) input.value = text; }
  };
  const nameOf = function (suggestion) { return isSelect ? suggestion.label : suggestion.value; };
  let picker = null;
  // Antes que Awesomplete: Esc cierra la lista, no el diálogo ni la calculadora.
  input.addEventListener('keydown', function (event) { if (event.key === 'Escape' && picker.opened) { event.preventDefault(); event.stopPropagation(); } });
  picker = new window.Awesomplete(input, {
    minChars: 0, maxItems: isSelect ? Infinity : 50, sort: false,
    listLabel: 'Opciones', statusNoResults: 'Sin resultados', statusXResults: '{0} opciones',
    filter: function (suggestion, typed) {
      const name = normalize(nameOf(suggestion));
      return normalize(typed).split(' ').every(function (word) { return name.includes(word); });
    },
    item: function (suggestion, typed, index) {
      const row = document.createElement('li'), name = nameOf(suggestion);
      row.id = this.ul.id + '_item_' + index;
      row.setAttribute('role', 'option');
      row.setAttribute('aria-selected', 'false');
      row.textContent = name;
      if (suggestion.label !== name) row.appendChild(document.createElement('small')).textContent = suggestion.label;
      return row;
    },
    replace: function (suggestion) {
      input.value = nameOf(suggestion);
      if (isSelect) field.value = suggestion.value;
    }
  });
  const open = function () {
    picker.list = Array.from(source.options, function (option) { return { label: option.label, value: option.value }; });
  };
  input.addEventListener('focus', function () {
    if (isSelect) input.value = '';
    open();
    if (!isSelect && input.value) picker.close(); // Ya tiene algo elegido: se abre al tocarlo o al escribir.
    // Deja lugar para la lista entre el campo y el teclado del celular.
    if (window.matchMedia('(pointer: coarse)').matches) setTimeout(function () { input.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 250);
  });
  input.addEventListener('click', function () { if (!picker.opened) open(); });
  input.addEventListener('blur', showCurrent);
  input.addEventListener('awesomplete-selectcomplete', function (event) {
    if (!isSelect) field.dispatchEvent(new Event('input', { bubbles: true }));
    picker.close();
    field.dispatchEvent(new Event('change', { bubbles: true }));
    if (event.originalEvent && event.originalEvent.type === 'click') input.blur();
  });
  showCurrent();
};
const slug = function (value) {
  return normalize(value).replace(/\s+/g, '-').replace(/^-+|-+$/g, '');
};
const idFor = function (group, name) { return 'item-' + slug(group + '-' + name); };
const makeDefaultItems = function () {
  return DEFAULT_GROUPS.flatMap(function (group) {
    return group.items.map(function (name) {
      return {
        id: idFor(group.name, name),
        name: name,
        group: group.name,
        checked: false,
        priority: false,
        preferred: false,
        preferredStore: '',
        updatedAt: 0
      };
    });
  });
};
const DEFAULT_ITEMS = makeDefaultItems();
const defaultState = function () {
  return { version: 1, defaultCatalogVersion: DEFAULT_CATALOG_VERSION, theme: 'light', themeUpdatedAt: 0, updatedAt: 0,
    groups: DEFAULT_GROUPS.map(function (group) { return group.name; }),
    deletedGroupNames: [], deletedItemIds: [],
    items: DEFAULT_ITEMS.map(function (item) { return Object.assign({}, item); }),
    calculatorLines: [], calculatorStore: '', priceHistory: [], orders: [], deletedOrderIds: [] };
};
// Pedidos: compras hechas (local, fecha, n.º, categoría, enlace, productos). No tocan el
// historial de precios de la calculadora, que es el que usa "Precios de referencia".
const normalizeOrders = function (list, deleted) {
  const gone = new Set((Array.isArray(deleted) ? deleted : []).map(String));
  return (Array.isArray(list) ? list : []).filter(function (order) { return order && typeof order === 'object' && order.id && !gone.has(String(order.id)); }).map(function (order) {
    return {
      id: String(order.id), store: String(order.store || '').trim(), date: String(order.date || '').slice(0, 10),
      number: String(order.number || '').trim(), category: String(order.category || '').trim(), url: String(order.url || '').trim(),
      total: Math.max(0, Number(order.total) || 0), note: String(order.note || ''), status: String(order.status || '').trim(),
      discountPercent: Math.max(0, Math.min(100, Number(order.discountPercent) || 0)), refund: Math.max(0, Number(order.refund) || 0),
      discountLabel: String(order.discountLabel || ''), source: order.source === 'calc' ? 'calc' : '', cap: Math.max(0, Number(order.cap) || 0), capMode: order.capMode === 'compra' ? 'compra' : order.cap ? 'reintegro' : '',
      items: (Array.isArray(order.items) ? order.items : []).filter(function (item) { return item && String(item.name || '').trim(); }).map(function (item) {
        return { name: String(item.name).trim(), price: Math.max(0, Number(item.price) || 0), qty: Number(item.qty) > 0 ? Number(item.qty) : 1, refund: Math.max(0, Number(item.refund) || 0) };
      }),
      updatedAt: Number(order.updatedAt) || 0
    };
  });
};
const normalizeState = function (raw) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const incoming = Array.isArray(source.items) ? source.items : DEFAULT_ITEMS;
  const deletedItemIds = Array.from(new Set((Array.isArray(source.deletedItemIds) ? source.deletedItemIds : []).map(String)));
  const deletedGroupNames = Array.from(new Set((Array.isArray(source.deletedGroupNames) ? source.deletedGroupNames : []).map(String)));
  const deletedItems = new Set(deletedItemIds), deletedGroups = new Set(deletedGroupNames), byId = new Map();
  incoming.filter(function (item) { return item && typeof item === 'object' && typeof item.name === 'string' && item.name.trim(); }).forEach(function (item) {
    const group = String(item.group || 'Otros'), name = String(item.name).trim(), id = String(item.id || idFor(group, name));
    if (!deletedItems.has(id) && !deletedGroups.has(group)) byId.set(id, Object.assign({}, item, { id: id, group: group, name: name }));
  });
  const items = Array.from(byId.values());
  const sourceGroups = Array.isArray(source.groups) ? source.groups : DEFAULT_GROUPS.map(function (group) { return group.name; }).concat(items.map(function (item) { return item.group; }));
  const groups = Array.from(new Set(sourceGroups.map(function (name) { return String(name || '').trim(); }).filter(Boolean))).filter(function (name) { return !deletedGroups.has(name); });
  items.forEach(function (item) { if (!groups.includes(item.group) && !deletedGroups.has(item.group)) groups.push(item.group); });
  return {
    version: 1, defaultCatalogVersion: Number(source.defaultCatalogVersion) || 0,
    theme: source.theme === 'dark' ? 'dark' : 'light',
    themeUpdatedAt: Number(source.themeUpdatedAt) || 0, updatedAt: Number(source.updatedAt) || 0,
    groups: groups, deletedGroupNames: deletedGroupNames, deletedItemIds: deletedItemIds, items: items,
    calculatorLines: Array.isArray(source.calculatorLines) ? source.calculatorLines.filter(function (line) { return line && typeof line === 'object' && typeof line.product === 'string'; }).map(function (line, index) {
      return Object.assign({}, line, { id: String(line.id || ('calc-' + index + '-' + slug(line.product))), itemId: String(line.itemId || ''), unitPrice: Number(line.unitPrice) || 0, quantity: Number(line.quantity) || 1, sign: Number(line.sign) === -1 ? -1 : 1, updatedAt: Number(line.updatedAt) || 0 });
    }) : [],
    calculatorStore: String(source.calculatorStore || ''),
    priceHistory: Array.isArray(source.priceHistory) ? source.priceHistory.filter(function (entry) { return entry && typeof entry === 'object' && typeof entry.itemId === 'string'; }) : [],
    orders: normalizeOrders(source.orders, source.deletedOrderIds),
    deletedOrderIds: Array.from(new Set((Array.isArray(source.deletedOrderIds) ? source.deletedOrderIds : []).map(String)))
  };
};

const applyDefaultCatalogMigration = function (raw) {
  const current = normalizeState(raw);
  if (current.defaultCatalogVersion >= DEFAULT_CATALOG_VERSION) return current;
  const oldGroupNames = new Set(PREVIOUS_DEFAULT_GROUPS_V1.map(function (group) { return group.name; }));
  const nextGroupNames = new Set(DEFAULT_GROUPS.map(function (group) { return group.name; }));
  const oldItemIds = new Set(PREVIOUS_DEFAULT_GROUPS_V1.flatMap(function (group) {
    return group.items.map(function (name) { return idFor(group.name, name); });
  }));
  const nextItems = DEFAULT_ITEMS.map(function (item) { return Object.assign({}, item); });
  const nextItemIds = new Set(nextItems.map(function (item) { return item.id; }));
  const customItems = current.items.filter(function (item) { return !oldItemIds.has(item.id); });
  const retainedLegacyGroups = current.groups.filter(function (name) {
    return oldGroupNames.has(name) && customItems.some(function (item) { return item.group === name; });
  });
  const customGroups = current.groups.filter(function (name) {
    return !oldGroupNames.has(name) && !nextGroupNames.has(name);
  });
  const deletedItemIds = current.deletedItemIds.filter(function (id) {
    return !oldItemIds.has(id) && !nextItemIds.has(id);
  });
  const deletedGroupNames = current.deletedGroupNames.filter(function (name) {
    return !oldGroupNames.has(name) && !nextGroupNames.has(name);
  });
  const calculatorLines = current.calculatorLines.map(function (line) {
    return oldItemIds.has(line.itemId) ? Object.assign({}, line, { itemId: '' }) : line;
  });
  return normalizeState(Object.assign({}, current, {
    defaultCatalogVersion: DEFAULT_CATALOG_VERSION,
    updatedAt: Math.max(Date.now(), (Number(current.updatedAt) || 0) + 1),
    groups: Array.from(new Set(customGroups.concat(retainedLegacyGroups, DEFAULT_GROUPS.map(function (group) { return group.name; })))),
    deletedGroupNames: deletedGroupNames,
    deletedItemIds: deletedItemIds,
    items: customItems.concat(nextItems),
    calculatorLines: calculatorLines
  }));
};

let session = storage.get('panel.sess', null);
let activeUserId = session && session.userId ? String(session.userId) : 'guest';
const initialAccountState = activeUserId === 'guest' ? null : storage.get(STATE_KEY + '.' + activeUserId, null);
let localBelongsToAccount = activeUserId === 'guest' || !!initialAccountState;
let state = normalizeState(initialAccountState || storage.get(GUEST_KEY, null) || defaultState());
let activeFilter = 'all';
let syncTimer = null;
let toastTimer = null;
let syncPromise = null;

const stateStorageKey = function () {
  return activeUserId === 'guest' ? GUEST_KEY : STATE_KEY + '.' + activeUserId;
};
const persistLocal = function () {
  if (activeUserId === 'guest' || localBelongsToAccount) storage.set(stateStorageKey(), state);
};
const formatMoney = function (amount) {
  const number = Number(amount) || 0;
  return '₲ ' + Math.round(number).toLocaleString('es-PY');
};
const localDate = function () {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Asuncion', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const map = {};
    parts.forEach(function (part) { map[part.type] = part.value; });
    return map.year + '-' + map.month + '-' + map.day;
  } catch (_) { return new Date().toISOString().slice(0, 10); }
};
// Acepta "1.250.000" (miles con punto, como se muestran los montos) y decimales con coma o punto.
const parseAmount = function (value) {
  let text = String(value == null ? '' : value).trim().replace(/\s/g, '');
  if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(text)) text = text.replace(/\./g, '');
  const parsed = Number(text.replace(',', '.'));
  return Number.isFinite(parsed) ? parsed : 0;
};
// Montos en ₲ con separador de miles mientras se escribe (input[data-money]), con cleave-zen
// (formatNumeral + registerCursorTracker para que el cursor no salte).
const groupDigits = function (digits) { return digits.replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
const MONEY_FORMAT = { delimiter: '.', numeralDecimalMark: ',', numeralDecimalScale: 0, stripLeadingZeroes: true };
const formatMoneyInput = function (el) {
  if (!window.cleaveZen) { el.value = groupDigits(el.value.replace(/\D/g, '')); return; }
  el.value = window.cleaveZen.formatNumeral(el.value, MONEY_FORMAT);
};
const moneyText = function (value) { const n = Math.round(Number(value) || 0); return n > 0 ? groupDigits(String(n)) : ''; };
// El tracker se registra al enfocar (antes del primer input) y el formato corre después, en burbuja.
document.addEventListener('focusin', function (event) { const el = event.target; if (window.cleaveZen && el.matches && el.matches('input[data-money]') && !el.CLEAVE_ZEN_cursor_tracker) window.cleaveZen.registerCursorTracker({ input: el, delimiter: '.' }); }, true);
document.addEventListener('input', function (event) { if (event.target.matches && event.target.matches('input[data-money]')) formatMoneyInput(event.target); });
// Borrar sobre un punto de miles borra el dígito de al lado (si no, el punto vuelve a aparecer y parece que no borra).
document.addEventListener('keydown', function (event) {
  const el = event.target;
  if (!el.matches || !el.matches('input[data-money]') || el.selectionStart !== el.selectionEnd) return;
  const at = el.selectionStart;
  if (event.key === 'Backspace' && el.value[at - 1] === '.') el.setSelectionRange(at - 1, at - 1);
  if (event.key === 'Delete' && el.value[at] === '.') el.setSelectionRange(at + 1, at + 1);
}, true);
const makeId = function () {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') return window.crypto.randomUUID();
  return 'price-' + Date.now() + '-' + Math.random().toString(36).slice(2, 10);
};
// action opcional: { label, run } muestra un botón (p. ej. Deshacer) y deja el aviso más tiempo.
const showToast = function (message, action) {
  const element = $('toast');
  if (!element) return;
  element.textContent = message;
  element.classList.toggle('has-action', !!action);
  if (action) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'toast-action';
    button.textContent = action.label;
    button.addEventListener('click', function () { element.classList.remove('visible'); clearTimeout(toastTimer); action.run(); });
    element.appendChild(button);
  }
  element.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { element.classList.remove('visible'); }, action ? 7000 : 2200);
};
const setSyncStatus = function (mode) {
  const element = $('syncStatus');
  if (!element) return;
  element.classList.remove('synced', 'syncing', 'error');
  if (mode === 'synced') {
    element.textContent = 'Sincronizado';
    element.classList.add('synced');
  } else if (mode === 'syncing') {
    element.textContent = 'Sincronizando';
    element.classList.add('syncing');
  } else if (mode === 'error') {
    element.textContent = 'Sin conexión';
    element.classList.add('error');
  } else if (mode === 'account') {
    element.textContent = 'Cuenta';
    element.classList.add('synced');
  } else {
    element.textContent = 'Local';
  }
};
// Precios de los pedidos (no cancelados), con la forma de una entrada del historial.
let orderPriceCache = { key: '', entries: [] };
const orderPriceEntries = function () {
  const key = (state.orders || []).map(function (order) { return order.id + ':' + order.updatedAt; }).join('|');
  if (orderPriceCache.key === key) return orderPriceCache.entries;
  const entries = [];
  (state.orders || []).forEach(function (order) {
    if (/cancel|anulad|rechaz/i.test(order.status || '')) return;
    order.items.forEach(function (line) {
      if (!line.price) return;
      entries.push({ itemId: '', product: line.name, words: normalize(line.name).split(' '), unitPrice: line.price, finalUnitPrice: line.price, quantity: line.qty, supermarket: order.store, date: order.date, fromOrder: true });
    });
  });
  orderPriceCache = { key: key, entries: entries };
  return entries;
};
// "Yerba" coincide con "Yerba Indega Clásica 500 gr": el nombre del pedido empieza por la primera palabra
// y contiene todas las demás. Así "Cebolla" no toma "Papas fritas sabor cebolla".
const orderLineMatches = function (entry, nameWords) {
  return nameWords.length > 0 && entry.words[0] === nameWords[0] && nameWords.every(function (word) { return entry.words.indexOf(word) !== -1; });
};
// store vacío = último precio de cualquier local. Productos libres (sin itemId) se cruzan por nombre.
// Fuentes: lo guardado desde la calculadora y los productos de tus pedidos.
const getLastPrice = function (itemId, store) {
  const item = state.items.find(function (entry) { return entry.id === itemId; });
  const name = item ? normalize(item.name) : '';
  const nameWords = name.split(' ').filter(function (word) { return word.length > 1; });
  return state.priceHistory.filter(function (entry) {
    if (store && entry.supermarket !== store) return false;
    return entry.itemId === itemId || (!entry.itemId && name && normalize(entry.product) === name);
  }).concat(orderPriceEntries().filter(function (entry) {
    return (!store || entry.supermarket === store) && orderLineMatches(entry, nameWords);
  }))
    .sort(function (a, b) { return String(b.date || b.savedAt || '').localeCompare(String(a.date || a.savedAt || '')); })[0] || null;
};

/* ---------------------------------------------------------
   Lista: grupos plegables en masonry
   --------------------------------------------------------- */
const SHORT_GROUPS = {
  'Carnes, congelados y proteínas': 'Carnes y congelados',
  'Pastas, arroz y legumbres': 'Pastas y arroz',
  'Desayuno, bebidas y snacks': 'Desayuno y snacks',
  'Conservas y básicos': 'Conservas',
  'Harinas y repostería': 'Harinas',
  'Salsas y aderezos': 'Salsas',
  'Limpieza del hogar': 'Limpieza',
  'Higiene personal': 'Higiene',
  'Descartables y cocina': 'Cocina',
  'Hogar y ferretería': 'Hogar'
};
let renderOrders = function () {}; // se define en la sección Pedidos
const openGroupNames = new Set();
let listInitialized = false;
const shortGroup = function (name) { return SHORT_GROUPS[name] || name; };
const countLabel = function (count, singular, plural) {
  return count + ' ' + (count === 1 ? singular : plural);
};
const ICON_FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 21V4m0 0h11l-2 3 2 3H5"></path></svg>';
const ICON_STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.9L12 3z"></path></svg>';
const renderItem = function (item, showGroup) {
  const last = getLastPrice(item.id, referenceStore);
  const withDiscount = last && last.discountAmount > 0 ? ' · c/desc. ' + formatMoney(last.finalUnitPrice) : '';
  const groupTag = showGroup ? '<em class="product-group-tag">' + escapeHTML(shortGroup(item.group)) + '</em>' : '';
  const priceHint = last || groupTag ? '<span class="product-price-hint">' + groupTag + (last ? '<strong>' + escapeHTML(formatMoney(last.unitPrice || last.finalUnitPrice)) + '</strong>' + escapeHTML(withDiscount + (last.supermarket && !referenceStore ? ' · ' + last.supermarket : '') + (last.date ? ' · ' + last.date : '') + (last.fromOrder ? ' · ' + last.product : '')) : '') + '</span>' : '';
  return '<article class="product-row' + (item.checked ? ' is-done' : '') + '" data-item-id="' + escapeHTML(item.id) + '">' +
    '<label class="product-check"><input type="checkbox" data-check="' + escapeHTML(item.id) + '" ' + (item.checked ? 'checked' : '') + ' aria-label="Marcar ' + escapeHTML(item.name) + ' como comprado"></label>' +
    '<button class="product-main" type="button" data-open-calculator="' + escapeHTML(item.id) + '" title="' + escapeHTML(item.name) + '"><span class="product-name">' + escapeHTML(item.name) + '</span>' + priceHint + '</button>' +
    '<div class="product-actions">' +
    '<button class="tag-button priority" type="button" data-priority="' + escapeHTML(item.id) + '" aria-pressed="' + String(!!item.priority) + '" aria-label="Prioridad: ' + escapeHTML(item.name) + '" title="Prioridad">' + ICON_FLAG + '<span class="tag-label">Prioridad</span></button>' +
    '<button class="tag-button preferred" type="button" data-preferred="' + escapeHTML(item.id) + '" aria-pressed="' + String(!!item.preferred) + '" aria-label="Preferido: ' + escapeHTML(item.name) + '" title="Preferido">' + ICON_STAR + '<span class="tag-label">Preferido</span></button>' +
    '<button class="icon-action item-crud-action" type="button" data-edit-item="' + escapeHTML(item.id) + '" aria-label="Editar ' + escapeHTML(item.name) + '" title="Editar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4z"></path></svg></button>' +
    '<button class="icon-action item-crud-action danger-action" type="button" data-delete-item="' + escapeHTML(item.id) + '" aria-label="Eliminar ' + escapeHTML(item.name) + '" title="Eliminar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"></path></svg></button></div></article>';
};
['storeSelect', 'levelSelect', 'calcProductName', 'compareAName', 'compareBName', 'referenceStore', 'orderStore', 'orderStoreInput', 'orderCategory'].forEach(makePicker);
let referenceStore = storage.get('compra.referenceStore', '') || '';
let listLayout = storage.get('compra.layout', 'groups') === 'flat' ? 'flat' : 'groups';
let listSort = storage.get('compra.sort', 'group') || 'group';
// Orden de productos; vale igual para la vista por grupos (dentro de cada grupo) y para la lista única.
const itemSorter = function (mode, groups) {
  const position = new Map(state.items.map(function (item, index) { return [item.id, index]; }));
  const groupIndex = function (item) { return groups.indexOf(item.group); };
  const byName = function (a, b) { return a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }); };
  const flag = function (value) { return value ? 1 : 0; };
  const prices = new Map();
  const priceOf = function (item) {
    if (!prices.has(item.id)) { const last = getLastPrice(item.id, referenceStore); prices.set(item.id, last ? Number(last.unitPrice || last.finalUnitPrice) || Infinity : Infinity); }
    return prices.get(item.id);
  };
  const natural = function (a, b) { return (groupIndex(a) - groupIndex(b)) || (position.get(a.id) - position.get(b.id)); };
  return function (a, b) {
    if (mode === 'name') return byName(a, b);
    if (mode === 'priority') return (flag(b.priority) - flag(a.priority)) || (flag(b.preferred) - flag(a.preferred)) || natural(a, b);
    if (mode === 'pending') return (flag(a.checked) - flag(b.checked)) || (flag(b.priority) - flag(a.priority)) || natural(a, b);
    if (mode === 'price') { const pa = priceOf(a), pb = priceOf(b); return (pa === pb ? 0 : pa < pb ? -1 : 1) || byName(a, b); }
    return natural(a, b);
  };
};
const renderReferenceStores = function () {
  const select = $('referenceStore');
  const stores = Array.from(new Set(state.priceHistory.concat(orderPriceEntries()).map(function (entry) { return entry.supermarket; }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'es'); });
  if (referenceStore && stores.indexOf(referenceStore) === -1) stores.push(referenceStore);
  select.innerHTML = '<option value="">Último precio, cualquier local</option>' + stores.map(function (store) { return '<option value="' + escapeHTML(store) + '">' + escapeHTML(store) + '</option>'; }).join('');
  select.value = referenceStore;
  syncPicker('referenceStore');
};
const renderList = function () {
  const container = $('listContainer'); if (!container) return;
  renderReferenceStores();
  const query = normalize($('searchInput').value);
  const filtered = state.items.filter(function (item) {
    const matchesText = !query || normalize(item.name + ' ' + item.group).includes(query);
    const matchesFilter = activeFilter === 'all' || (activeFilter === 'pending' && !item.checked) || (activeFilter === 'done' && item.checked) || (activeFilter === 'priority' && item.priority);
    return matchesText && matchesFilter;
  });
  const checkedTotal = state.items.filter(function (item) { return item.checked; }).length, total = state.items.length, pending = total - checkedTotal;
  $('progressNumber').textContent = checkedTotal + '/' + total;
  $('progressText').textContent = pending === 0 ? 'Lista completa' : countLabel(pending, 'pendiente', 'pendientes');
  $('progressBar').style.width = (total ? checkedTotal / total * 100 : 0) + '%';
  let resultLabel = countLabel(filtered.length, 'producto', 'productos');
  if (query) resultLabel = countLabel(filtered.length, 'resultado', 'resultados');
  else if (activeFilter === 'pending') resultLabel = countLabel(filtered.length, 'pendiente', 'pendientes');
  else if (activeFilter === 'priority') resultLabel = filtered.length + ' con prioridad';
  else if (activeFilter === 'done') resultLabel = countLabel(filtered.length, 'comprado', 'comprados');
  $('resultCount').textContent = resultLabel;
  const groups = Array.from(new Set((state.groups || []).concat(state.items.map(function (item) { return item.group; }))));
  const sorter = itemSorter(listSort, groups);
  container.classList.toggle('is-flat', listLayout === 'flat');
  if (listLayout === 'flat') {
    const rows = filtered.slice().sort(sorter);
    container.innerHTML = rows.length ? '<div class="flat-list">' + rows.map(function (item) { return renderItem(item, true); }).join('') + '</div>' : '<div class="empty-state">No hay productos que coincidan.</div>';
    finishListRender(checkedTotal);
    return;
  }
  if (!listInitialized) { listInitialized = true; if (window.matchMedia('(min-width: 700px)').matches) groups.forEach(function (name) { openGroupNames.add(name); }); }
  const forceOpen = !!query || activeFilter !== 'all';
  container.innerHTML = groups.map(function (groupName) {
    const allItems = state.items.filter(function (item) { return item.group === groupName; }), items = filtered.filter(function (item) { return item.group === groupName; }).sort(sorter);
    if (!items.length && (query || activeFilter !== 'all')) return '';
    const doneCount = allItems.filter(function (item) { return item.checked; }).length;
    const isOpen = forceOpen || openGroupNames.has(groupName), complete = allItems.length > 0 && doneCount === allItems.length;
    return '<details class="postit-group' + (complete ? ' is-complete' : '') + '" data-group="' + escapeHTML(groupName) + '"' + (isOpen ? ' open' : '') + '>' +
      '<summary class="postit-head"><span class="postit-title-wrap"><h2>' + escapeHTML(shortGroup(groupName)) + '</h2></span><span class="postit-progress">' + doneCount + '/' + allItems.length + '</span></summary>' +
      '<div class="postit-controls" aria-label="Acciones del grupo">' +
      '<button class="icon-action" type="button" data-add-item="' + escapeHTML(groupName) + '" aria-label="Agregar producto" title="Agregar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"></path></svg></button>' +
      '<button class="icon-action" type="button" data-edit-group="' + escapeHTML(groupName) + '" aria-label="Editar grupo" title="Editar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4z"></path></svg></button>' +
      '<button class="icon-action danger-action" type="button" data-delete-group="' + escapeHTML(groupName) + '" aria-label="Eliminar grupo" title="Eliminar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"></path></svg></button></div>' +
      '<div class="postit-items">' + (items.length ? items.map(renderItem).join('') : '<p class="empty-group">Grupo vacío. Agregá un producto con +.</p>') + '</div></details>';
  }).join('') || '<div class="empty-state">No hay productos que coincidan.</div>';
  finishListRender(checkedTotal);
};
const finishListRender = function (checkedTotal) {
  const productOptions = $('shoppingProductOptions');
  if (productOptions) productOptions.innerHTML = state.items.map(function (item) { return '<option value="' + escapeHTML(item.name) + '"></option>'; }).join('');
  $('historyCount').textContent = state.priceHistory.length + (state.priceHistory.length === 1 ? ' registro' : ' registros');
  $('listFooter').hidden = checkedTotal === 0; setSyncStatus(session ? 'account' : 'local');
  renderOrders();
};
const touchState = function () {
  state.updatedAt = Math.max(Date.now(), (Number(state.updatedAt) || 0) + 1);
  persistLocal();
  renderList();
  if (!$('calculatorView').hidden) renderCalculator();
  scheduleCloudSync();
};
const updateItem = function (id, patch) {
  const item = state.items.find(function (entry) { return entry.id === id; });
  if (!item) return;
  Object.assign(item, patch, { updatedAt: Date.now() });
  touchState();
};
let crudIntent = null;
const openCrudDialog = function (type, groupName, itemId) {
  const item = itemId ? state.items.find(function (entry) { return entry.id === itemId; }) : null;
  crudIntent = { type: type, groupName: groupName || '', itemId: itemId || '' };
  const titles = { 'group-add': 'Nuevo grupo', 'group-edit': 'Editar grupo', 'item-add': 'Nuevo producto', 'item-edit': 'Editar producto' };
  $('crudTitle').textContent = titles[type] || 'Editar';
  $('crudLabel').textContent = type.indexOf('group-') === 0 ? 'Nombre del grupo' : 'Nombre del producto';
  $('crudInput').value = type === 'group-edit' ? groupName : type === 'item-edit' ? item && item.name || '' : '';
  $('crudHint').textContent = type === 'item-add' ? 'Se agregará dentro de «' + groupName + '».' : '';
  $('crudDialog').showModal(); window.setTimeout(function () { $('crudInput').focus(); $('crudInput').select(); }, 0);
};
const closeCrudDialog = function () { crudIntent = null; $('crudDialog').close(); };
$('addGroupButton').addEventListener('click', function () { openCrudDialog('group-add'); });
$('crudClose').addEventListener('click', closeCrudDialog);
$('crudCancel').addEventListener('click', closeCrudDialog);
$('crudDialog').addEventListener('click', function (event) { if (event.target === $('crudDialog')) closeCrudDialog(); });
$('crudForm').addEventListener('submit', function (event) {
  event.preventDefault(); if (!crudIntent) return;
  const value = $('crudInput').value.trim(); if (!value) { $('crudInput').focus(); return; }
  const now = Date.now();
  if (crudIntent.type === 'group-add') {
    if (state.groups.some(function (name) { return normalize(name) === normalize(value); })) { $('crudHint').textContent = 'Ya existe un grupo con ese nombre.'; return; }
    state.groups.push(value); state.deletedGroupNames = state.deletedGroupNames.filter(function (name) { return name !== value; });
    openGroupNames.add(value); closeCrudDialog(); touchState(); showToast('Grupo agregado'); return;
  }
  if (crudIntent.type === 'group-edit') {
    const previous = crudIntent.groupName;
    if (normalize(previous) !== normalize(value) && state.groups.some(function (name) { return normalize(name) === normalize(value); })) { $('crudHint').textContent = 'Ya existe un grupo con ese nombre.'; return; }
    state.groups = state.groups.map(function (name) { return name === previous ? value : name; });
    state.items.forEach(function (item) { if (item.group === previous) { item.group = value; item.updatedAt = now; } });
    state.deletedGroupNames = Array.from(new Set(state.deletedGroupNames.concat([previous]))).filter(function (name) { return name !== value; });
    openGroupNames.delete(previous); openGroupNames.add(value); closeCrudDialog(); touchState(); showToast('Grupo actualizado'); return;
  }
  if (crudIntent.type === 'item-add') {
    const groupName = crudIntent.groupName;
    if (!state.groups.includes(groupName)) return;
    if (state.items.some(function (item) { return item.group === groupName && normalize(item.name) === normalize(value); })) { $('crudHint').textContent = 'Ese producto ya existe en el grupo.'; return; }
    state.items.push({ id: 'item-' + makeId(), name: value, group: groupName, checked: false, priority: false, preferred: false, preferredStore: '', updatedAt: now });
    openGroupNames.add(groupName); closeCrudDialog(); touchState(); showToast('Producto agregado'); return;
  }
  if (crudIntent.type === 'item-edit') {
    const item = state.items.find(function (entry) { return entry.id === crudIntent.itemId; }); if (!item) return;
    if (state.items.some(function (entry) { return entry.id !== item.id && entry.group === item.group && normalize(entry.name) === normalize(value); })) { $('crudHint').textContent = 'Ya existe un producto con ese nombre en este grupo.'; return; }
    item.name = value; item.updatedAt = now;
    state.calculatorLines.forEach(function (line) { if (line.itemId === item.id) line.product = value; });
    closeCrudDialog(); touchState(); showToast('Producto actualizado');
  }
});

const confirmDialog = $('confirmDialog');
let pendingConfirmation = null;
const resolveConfirmation = function (confirmed) {
  const resolve = pendingConfirmation;
  pendingConfirmation = null;
  if (confirmDialog.open) confirmDialog.close();
  if (resolve) resolve(confirmed);
};
const askConfirmation = function (options) {
  if (pendingConfirmation) resolveConfirmation(false);
  return new Promise(function (resolve) {
    pendingConfirmation = resolve;
    $('confirmTitle').textContent = options.title || 'Confirmar acción';
    $('confirmMessage').textContent = options.message || '¿Deseás continuar?';
    $('confirmAccept').textContent = options.confirmText || 'Confirmar';
    $('confirmAccept').classList.toggle('danger-confirm', !!options.danger);
    confirmDialog.showModal();
    $('confirmCancel').focus();
  });
};
$('confirmAccept').addEventListener('click', function () { resolveConfirmation(true); });
$('confirmCancel').addEventListener('click', function () { resolveConfirmation(false); });
$('confirmClose').addEventListener('click', function () { resolveConfirmation(false); });
confirmDialog.addEventListener('click', function (event) {
  if (event.target === confirmDialog) resolveConfirmation(false);
});
confirmDialog.addEventListener('close', function () {
  if (pendingConfirmation) {
    const resolve = pendingConfirmation;
    pendingConfirmation = null;
    resolve(false);
  }
});

$('listContainer').addEventListener('click', async function (event) {
  const addItem = event.target.closest('[data-add-item]');
  if (addItem) { openCrudDialog('item-add', addItem.dataset.addItem); return; }
  const editGroup = event.target.closest('[data-edit-group]');
  if (editGroup) { openCrudDialog('group-edit', editGroup.dataset.editGroup); return; }
  const deleteGroup = event.target.closest('[data-delete-group]');
  if (deleteGroup) {
    const name = deleteGroup.dataset.deleteGroup;
    const membersBeforeConfirm = state.items.filter(function (item) { return item.group === name; });
    const confirmed = await askConfirmation({
      title: 'Eliminar grupo',
      message: 'Se eliminará «' + name + '» junto con ' + membersBeforeConfirm.length + ' productos. El historial de precios se conservará.',
      confirmText: 'Eliminar grupo',
      danger: true
    });
    if (!confirmed) return;
    const members = state.items.filter(function (item) { return item.group === name; });
    if (!state.groups.includes(name) && !members.length) return;
    state.deletedGroupNames = Array.from(new Set(state.deletedGroupNames.concat([name])));
    members.forEach(function (item) { state.deletedItemIds = Array.from(new Set(state.deletedItemIds.concat([item.id]))); });
    state.items = state.items.filter(function (item) { return item.group !== name; });
    state.calculatorLines.forEach(function (line) { if (members.some(function (item) { return item.id === line.itemId; })) line.itemId = ''; });
    const groupIndex = state.groups.indexOf(name);
    state.groups = state.groups.filter(function (group) { return group !== name; });
    openGroupNames.delete(name); touchState(); scheduleCloudSync(UNDO_WINDOW);
    showToast('Grupo eliminado', { label: 'Deshacer', run: function () {
      state.deletedGroupNames = state.deletedGroupNames.filter(function (group) { return group !== name; });
      if (!state.groups.includes(name)) state.groups.splice(groupIndex < 0 ? state.groups.length : groupIndex, 0, name);
      restoreItems(members);
      openGroupNames.add(name); touchState(); showToast('Grupo recuperado');
    } });
    return;
  }
  const editItem = event.target.closest('[data-edit-item]');
  if (editItem) { const item = state.items.find(function (entry) { return entry.id === editItem.dataset.editItem; }); if (item) openCrudDialog('item-edit', item.group, item.id); return; }
  const deleteItem = event.target.closest('[data-delete-item]');
  if (deleteItem) {
    const id = deleteItem.dataset.deleteItem;
    const item = state.items.find(function (entry) { return entry.id === id; });
    if (!item) return;
    const confirmed = await askConfirmation({
      title: 'Eliminar producto',
      message: '¿Querés quitar «' + item.name + '» de la lista?',
      confirmText: 'Eliminar producto',
      danger: true
    });
    if (!confirmed || !state.items.some(function (entry) { return entry.id === id; })) return;
    state.deletedItemIds = Array.from(new Set(state.deletedItemIds.concat([id])));
    state.items = state.items.filter(function (entry) { return entry.id !== id; });
    state.calculatorLines.forEach(function (line) { if (line.itemId === id) line.itemId = ''; });
    touchState(); scheduleCloudSync(UNDO_WINDOW);
    showToast('Producto eliminado', { label: 'Deshacer', run: function () {
      if (!state.groups.includes(item.group)) state.groups.push(item.group);
      restoreItems([item]); touchState(); showToast('Producto recuperado');
    } });
    return;
  }
  const priority = event.target.closest('[data-priority]');
  if (priority) {
    const id = priority.dataset.priority;
    const item = state.items.find(function (entry) { return entry.id === id; });
    if (item) updateItem(id, { priority: !item.priority });
    return;
  }
  const preferred = event.target.closest('[data-preferred]');
  if (preferred) {
    const id = preferred.dataset.preferred;
    const item = state.items.find(function (entry) { return entry.id === id; });
    if (item) updateItem(id, { preferred: !item.preferred, preferredStore: item.preferred ? '' : item.preferredStore });
    return;
  }
  const openCalc = event.target.closest('[data-open-calculator]');
  if (openCalc) openCalculatorForItem(openCalc.dataset.openCalculator);
});
$('listContainer').addEventListener('change', function (event) {
  const checkbox = event.target.closest('[data-check]');
  if (!checkbox) return;
  updateItem(checkbox.dataset.check, { checked: checkbox.checked });
});
$('searchInput').addEventListener('input', renderList);
const syncLayoutButtons = function () {
  $('layoutToggle').querySelectorAll('[data-layout]').forEach(function (button) { button.setAttribute('aria-pressed', String(button.dataset.layout === listLayout)); });
  $('listSort').value = listSort;
};
$('layoutToggle').addEventListener('click', function (event) {
  const button = event.target.closest('[data-layout]');
  if (!button || button.dataset.layout === listLayout) return;
  listLayout = button.dataset.layout; storage.set('compra.layout', listLayout);
  syncLayoutButtons(); renderList();
});
$('listSort').addEventListener('change', function () {
  listSort = this.value; storage.set('compra.sort', listSort); renderList();
});
syncLayoutButtons();
$('referenceStore').addEventListener('change', function () { referenceStore = this.value; storage.set('compra.referenceStore', referenceStore); renderList(); });
$('filterButtons').addEventListener('click', function (event) {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  $('filterButtons').querySelectorAll('[data-filter]').forEach(function (filter) {
    const active = filter === button;
    filter.classList.toggle('active', active);
    filter.setAttribute('aria-pressed', String(active));
  });
  renderList();
});
$('clearDone').addEventListener('click', async function () {
  const done = state.items.filter(function (item) { return item.checked; });
  if (!done.length) return;
  const confirmed = await askConfirmation({ title: 'Desmarcar comprados', message: 'Se desmarcan ' + countLabel(done.length, 'producto', 'productos') + ' de la lista.', confirmText: 'Desmarcar' });
  if (!confirmed) return;
  const ids = done.map(function (item) { return item.id; });
  const setChecked = function (value) {
    const now = Date.now();
    state.items.forEach(function (item) { if (ids.indexOf(item.id) !== -1) Object.assign(item, { checked: value, updatedAt: now }); });
    touchState();
  };
  setChecked(false);
  showToast(countLabel(done.length, 'producto desmarcado', 'productos desmarcados'), { label: 'Deshacer', run: function () { setChecked(true); showToast('Marcas recuperadas'); } });
});
$('listContainer').addEventListener('toggle', function (event) {
  const group = event.target.closest('details.postit-group');
  if (!group) return;
  if (group.open) openGroupNames.add(group.dataset.group);
  else openGroupNames.delete(group.dataset.group);
}, true);

/* ---------------------------------------------------------
   Navegación y tema
   --------------------------------------------------------- */
let activeView = 'list';
const viewScroll = { list: 0, calculator: 0, orders: 0, profile: 0 };
let calcFocusAdd = false;
const flashAddCard = function () {
  const card = document.querySelector('.calc-add-card');
  card.classList.remove('is-flash'); void card.offsetWidth; card.classList.add('is-flash');
  const input = $('calcUnitPrice');
  setTimeout(function () { input.focus({ preventScroll: true }); input.select(); }, 350);
};
const scrollToCalculator = function () {
  const focusAdd = calcFocusAdd; calcFocusAdd = false;
  window.requestAnimationFrame(function () {
    const target = focusAdd ? document.querySelector('.calc-add-card') : document.querySelector('#keypadPanel .panel-summary') || $('calculatorView');
    if (focusAdd) flashAddCard();
    const topbar = document.querySelector('.topbar');
    const offset = topbar ? topbar.offsetHeight : 0;
    const top = target.getBoundingClientRect().top + window.scrollY - offset - 8;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  });
};
const setView = function (name) {
  const view = ['list', 'calculator', 'orders', 'profile'].includes(name) ? name : 'list';
  if (view === activeView) {
    if (view === 'calculator') scrollToCalculator();
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  viewScroll[activeView] = window.scrollY;
  activeView = view;
  if (view !== 'calculator') returnToListAfterAdd = false;
  $('listView').hidden = view !== 'list';
  $('profileView').hidden = view !== 'profile';
  $('calculatorView').hidden = view !== 'calculator';
  $('ordersView').hidden = view !== 'orders';
  $('ordersView').classList.toggle('active', view === 'orders');
  $('listView').classList.toggle('active', view === 'list');
  $('profileView').classList.toggle('active', view === 'profile');
  $('calculatorView').classList.toggle('active', view === 'calculator');
  $('bottomNav').hidden = false;
  document.querySelectorAll('.nav-item').forEach(function (button) {
    const active = button.dataset.view === view;
    button.classList.toggle('active', active);
    if (active) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
  if (view === 'calculator') {
    renderCalculator();
    scrollToCalculator();
  } else {
    window.scrollTo({ top: viewScroll[view] || 0, behavior: 'smooth' });
  }
};
const openCalculatorForItem = function (itemId) {
  const item = state.items.find(function (entry) { return entry.id === itemId; });
  if (!item) return;
  returnToListAfterAdd = true;
  viewScroll.calculator = 0;
  selectedItemId = itemId;
  const previous = state.calculatorLines.find(function (line) { return line.itemId === itemId; });
  const last = getLastPrice(itemId);
  $('calcProductName').value = item.name;
  $('calcProductGroup').textContent = shortGroup(item.group);
  $('calcProductGroup').hidden = false;
  $('calcUnitPrice').value = moneyText(previous ? previous.unitPrice : last ? last.unitPrice : 0);
  $('calcQuantity').value = previous ? String(previous.quantity || 1) : last ? String(last.quantity || 1) : '1';
  $('calcLastPrice').textContent = last
    ? 'Último: ' + formatMoney(last.finalUnitPrice || last.total) + (last.supermarket ? ' · ' + last.supermarket : '')
    : '';
  $('addCalcItem').textContent = previous ? 'Actualizar' : 'Agregar';
  if (item.preferredStore) {
    $('storeSelect').value = item.preferredStore;
    if (state.calculatorStore !== item.preferredStore) {
      state.calculatorStore = item.preferredStore;
      stateLineChanged();
    }
    populateDiscountSelect(true);
  }
  calcFocusAdd = true;
  setView('calculator');
  if (calcFocusAdd) scrollToCalculator();
};
document.querySelectorAll('[data-view]').forEach(function (button) {
  button.addEventListener('click', function () { setView(button.dataset.view); });
});
const applyTheme = function () {
  const theme = state.theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#f1ecfa' : '#130f1c');
  document.querySelectorAll('[data-theme-choice]').forEach(function (button) {
    const active = button.dataset.themeChoice === state.theme;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
};
document.querySelectorAll('[data-theme-choice]').forEach(function (button) {
  button.addEventListener('click', function () {
    state.theme = button.dataset.themeChoice === 'light' ? 'light' : 'dark';
    state.themeUpdatedAt = Date.now();
    touchState();
    applyTheme();
  });
});

/* ---------------------------------------------------------
   Calculadora original preservada + promociones de supermercados
   --------------------------------------------------------- */
let promotions = [];
let promoLoadedAt = 0;
let selectedItemId = '';
let returnToListAfterAdd = false;
const stateLineChanged = function () {
  state.updatedAt = Math.max(Date.now(), (Number(state.updatedAt) || 0) + 1);
  persistLocal();
  scheduleCloudSync();
};
const formatNumber = function (number) {
  return Math.round(Number(number) || 0).toLocaleString('es-PY');
};
const normalizePromoCap = function (promo) {
  const direct = Number(promo && (promo.discount_cap || promo.max_discount || promo.maxDiscount || promo.top || promo.cap));
  if (Number.isFinite(direct) && direct > 0) return direct;
  const text = String((promo && promo.desc) || '') + ' ' + String((promo && promo.title) || '');
  const match = text.match(/(?:tope|maximo|máximo)\D{0,35}(?:gs\.?|guaran[ií]es|₲)?\s*([\d.]{3,})/i);
  if (!match) return 0;
  const value = Number(match[1].replace(/\./g, '').replace(',', '.'));
  return Number.isFinite(value) ? value : 0;
};
const promotionDiscount = function (promo) {
  const direct = Number(promo && promo.discount_percent);
  if (Number.isFinite(direct) && direct > 0 && direct <= 100) return direct;
  const text = [promo && promo.title, promo && promo.desc].concat(Array.isArray(promo && promo.cards) ? promo.cards : []).join(' ');
  const match = text.match(/(\d{1,2}(?:[.,]\d+)?)\s*%\s*(?:off|descuento|dto|reintegro|cashback|dscto)?/i);
  const value = match ? Number(match[1].replace(',', '.')) : 0;
  return value > 0 && value <= 100 ? value : 0;
};
const isSupermarketPromo = function (promo) {
  const category = normalize(promo && promo.category);
  return category.includes('supermercado') ||
    normalize([promo && promo.title, promo && promo.desc].join(' ')).includes('mayorista');
};
const promotionStore = function (promo) {
  const explicit = String(promo && (promo.supermarket || promo.commerce || promo.store) || '').trim();
  if (explicit) return explicit;
  let title = String(promo && promo.title || '').trim();
  title = title.replace(/\s*[-–—]\s*(?:lunes|martes|mi[eé]rcoles|jueves|viernes|s[aá]bado|domingo)[^-–—]*$/i, '');
  title = title.replace(/\s+desde\s+el\s+\w+$/i, '');
  title = title.replace(/^\s*\d{1,2}(?:[.,]\d+)?\s*%\s*/i, '');
  title = title.replace(/reintegro|descuento|dto|off|cashback|dscto/gi, ' ');
  title = title.replace(/\s+/g, ' ').trim();
  if (!title || /^supermercados?$/i.test(title)) return 'Supermercado';
  return title;
};
const promotionBankLabel = function (promo) {
  return String(promo && (promo.bankShort || promo.bankId || 'Banco'));
};
const promotionLabel = function (promo) {
  const percent = promotionDiscount(promo);
  const cards = Array.isArray(promo.cards) && promo.cards.length ? ' · ' + promo.cards.join(', ') : '';
  const days = Array.isArray(promo.days) && promo.days.length ? ' · ' + promo.days.join(', ') : promo.when ? ' · ' + promo.when : '';
  return promotionBankLabel(promo) + ' · ' + (percent ? percent + '%' : 'beneficio') + cards + days;
};
const getPromoSearchText = function (promo) {
  return normalize([
    promotionStore(promo), promo && promo.title, promo && promo.desc, promo && promo.group,
    promo && promo.category, promo && promo.bankShort, promo && promo.bankId,
    Array.isArray(promo && promo.cards) ? promo.cards.join(' ') : '',
    Array.isArray(promo && promo.days) ? promo.days.join(' ') : '', promo && promo.when, promo && promo.validity
  ].join(' '));
};
const promoSearchScore = function (promo, query) {
  const store = normalize(promotionStore(promo)), title = normalize(promo && promo.title), full = getPromoSearchText(promo);
  if (!query) return 0;
  if (store === query || title === query) return 1000;
  if (store.startsWith(query) || title.startsWith(query)) return 900;
  if (store.includes(query) || title.includes(query)) return 800;
  const tokens = query.split(' ').filter(function (token) { return token.length > 2 && !PROMO_STOPWORDS.has(token); });
  return tokens.length && tokens.every(function (token) { return full.includes(token); }) ? 600 : 0;
};
const PROMO_STOPWORDS = new Set(['del', 'las', 'los', 'con', 'por', 'para', 'super', 'supermercado', 'supermercados', 'tienda', 'local']);
const getStorePromotions = function () {
  const query = normalize($('storeSelect').value);
  const entries = promotions.map(function (promo, index) {
    return { promo: promo, index: index, supermarket: isSupermarketPromo(promo), score: promoSearchScore(promo, query) };
  }).filter(function (entry) {
    return promotionDiscount(entry.promo) > 0 && (query ? entry.score > 0 : entry.supermarket);
  });
  const top = entries.reduce(function (max, entry) { return Math.max(max, entry.score); }, 0);
  return entries.filter(function (entry) { return !query || top < 800 || entry.score >= 800; }).sort(function (a, b) {
    return b.score - a.score || Number(b.supermarket) - Number(a.supermarket) ||
      promotionDiscount(b.promo) - promotionDiscount(a.promo) ||
      promotionBankLabel(a.promo).localeCompare(promotionBankLabel(b.promo));
  });
};
const updatePromoStatus = function (mode) {
  const element = $('promoStatus');
  element.classList.remove('good');
  if (mode === 'live') {
    element.textContent = 'Ofertas al día';
    element.classList.add('good');
  } else if (mode === 'cached') {
    element.textContent = promotions.length ? 'Ofertas guardadas' : 'Sin ofertas';
    element.classList.add('good');
  } else {
    element.textContent = 'Sin ofertas';
  }
};
const populateStoreSelect = function () {
  const current = state.calculatorStore || $('storeSelect').value || '';
  const byStore = new Map();
  promotions.forEach(function (promo) {
    const store = promotionStore(promo); if (!store) return;
    const key = normalize(store), candidate = { store: store, promo: promo, supermarket: isSupermarketPromo(promo), percent: promotionDiscount(promo) };
    const previous = byStore.get(key);
    if (!previous || Number(candidate.supermarket) > Number(previous.supermarket) ||
        (candidate.supermarket === previous.supermarket && candidate.percent > previous.percent)) byStore.set(key, candidate);
  });
  const options = Array.from(byStore.values()).sort(function (a, b) {
    return Number(b.supermarket) - Number(a.supermarket) || a.store.localeCompare(b.store);
  });
  $('storeOptions').innerHTML = options.map(function (entry) {
    const cards = Array.isArray(entry.promo.cards) && entry.promo.cards.length ? ' · ' + entry.promo.cards.join(', ') : '';
    const detail = (entry.supermarket ? 'Supermercado' : String(entry.promo.category || 'Comercio')) +
      ' · ' + promotionBankLabel(entry.promo) + (entry.percent ? ' · ' + entry.percent + '%' : '') + cards;
    return '<option value="' + escapeHTML(entry.store) + '" label="' + escapeHTML(detail) + '"></option>';
  }).join('');
  $('storeSelect').value = current; state.calculatorStore = current;
  populateDiscountSelect(false);
};
const loadPromotions = async function () {
  const cached = storage.get('compra.promos.v2', null);
  if (cached && Array.isArray(cached.data)) {
    promotions = cached.data; promoLoadedAt = Number(cached.at) || 0; updatePromoStatus('cached'); populateStoreSelect();
  }
  try {
    const response = await fetch(PROMOS_URL, { cache: 'no-store' });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('Formato de promociones no válido');
    storage.set('compra.promos.v2', { at: Date.now(), data: data });
    promotions = data; promoLoadedAt = Date.now(); updatePromoStatus('live');
    populateStoreSelect(); populateDiscountSelect(true); renderCalculator();
  } catch (error) {
    updatePromoStatus(promotions.length ? 'cached' : 'error');
    $('promoDescription').textContent = promotions.length ? 'No se pudieron actualizar las promociones. Se usa la copia local.' : 'No se pudieron cargar las promociones. Usá el descuento manual.';
    renderDiscountTable();
  }
};
const populateDiscountSelect = function (autoSuggest) {
  const current = $('levelSelect').value || '';
  const hasStore = !!normalize($('storeSelect').value);
  const offers = getStorePromotions(), groups = {};
  offers.forEach(function (entry) { const bank = promotionBankLabel(entry.promo); (groups[bank] ||= []).push(entry); });

  let html = '<option value="">Seleccioná un beneficio</option><option value="all">Comparar ofertas encontradas</option>';
  if (offers.length) {
    html += '<optgroup label="' + (hasStore ? 'Coincidencias de PromoScraper PY' : 'Supermercados disponibles') + '">';
    const bankOrder = Array.from(new Set(offers.map(function (entry) { return promotionBankLabel(entry.promo); })));
    bankOrder.forEach(function (bank) {
      groups[bank].forEach(function (entry) {
        const promo = entry.promo, cards = Array.isArray(promo.cards) && promo.cards.length ? ' · ' + promo.cards.join(', ') : '';
        html += '<option value="promo:' + entry.index + '">' + escapeHTML(bank + ' · ' + promotionDiscount(promo) + '%' + cards + ' · ' + promotionStore(promo)) + '</option>';
      });
    });
    html += '</optgroup>';
  }
  html += '<optgroup label="Porcentaje de descuento">';
  for (let percent = 5; percent <= 90; percent += 5) {
    html += '<option value="percent:' + percent + '">' + percent + '% de descuento</option>';
  }
  html += '</optgroup><option value="manual">Descuento manual</option>';
  $('levelSelect').innerHTML = html;

  let preferred = current;
  const isIndependentDiscount = current === 'manual' || current.indexOf('percent:') === 0;
  if (!hasStore && !isIndependentDiscount) preferred = '';
  if (autoSuggest && hasStore && !preferred && offers.length) preferred = 'promo:' + offers[0].index;
  const valid = Array.from($('levelSelect').options).some(function (option) { return option.value === preferred; });
  $('levelSelect').value = valid ? preferred : '';
  renderDiscountTable();
};
// Tope escrito a mano, de dos tipos (botón ⇄):
// - reintegro: devuelven como máximo ese monto; manda sobre el tope que trae la promo.
// - compra: el % se aplica solo hasta ese monto de compra; el tope de la promo sigue valiendo.
let capMode = storage.get('compra.capMode', 'reintegro') === 'compra' ? 'compra' : 'reintegro';
const applyUserCap = function (total, percent, userCap, promoCap) {
  const base = capMode === 'compra' && userCap > 0 ? Math.min(total, userCap) : total;
  const cap = capMode === 'reintegro' && userCap > 0 ? userCap : promoCap || 0;
  let saving = base * percent / 100;
  if (cap > 0) saving = Math.min(saving, cap);
  return { cap: cap, saving: Math.min(total, saving) };
};
const calculatePromoDiscount = function (total, promo, userCap) {
  const percent = promotionDiscount(promo);
  const capped = applyUserCap(total, percent, userCap, normalizePromoCap(promo));
  const cap = capped.cap;
  let saving = capped.saving;
  saving = Math.min(total, saving);
  return { percent: percent, cap: cap, saving: saving, final: Math.max(0, total - saving) };
};
const getCartTotal = function () {
  return state.calculatorLines.reduce(function (sum, line) {
    const sign = Number(line.sign) === -1 ? -1 : 1;
    return sum + sign * Math.max(0, Number(line.unitPrice) || 0) * Math.max(0, Number(line.quantity) || 0);
  }, 0);
};
const parseEquation = function (equation) {
  const source = String(equation || '').replace(/,/g, '.').replace(/\s/g, '');
  if (!source || /[^0-9+*.-]/.test(source)) return [];
  const previous = state.calculatorLines.slice();
  const expression = /([+-]?)(\d+(?:\.\d+)?)(?:\*(\d+(?:\.\d+)?))?/g;
  const lines = [];
  let match;
  while ((match = expression.exec(source)) !== null) {
    const old = previous[lines.length] || {};
    lines.push({
      id: old.id || makeId(), itemId: old.itemId || '',
      product: old.product || ('Producto libre ' + (lines.length + 1)),
      sign: match[1] === '-' ? -1 : 1,
      unitPrice: Number(match[2]), quantity: match[3] == null ? 1 : Number(match[3]),
      updatedAt: Date.now()
    });
  }
  const parsed = lines.map(function (line) { return (line.sign < 0 ? '-' : '+') + line.unitPrice + (line.quantity === 1 ? '' : '*' + line.quantity); }).join('');
  return parsed.replace(/^\+/, '') === source ? lines.filter(function (line) { return line.quantity > 0; }) : [];
};
const generateEquation = function () {
  return state.calculatorLines.map(function (line, index) {
    const price = String(Number(line.unitPrice) || 0);
    const quantity = Number(line.quantity) || 1;
    const term = quantity === 1 ? price : price + '*' + quantity;
    return (Number(line.sign) === -1 ? '-' : index ? '+' : '') + term;
  }).join('');
};
const renderCartTable = function () {
  const lines = state.calculatorLines;
  const empty = lines.length === 0;
  $('calcLineCount').textContent = countLabel(lines.length, 'producto', 'productos');
  $('calcLinesBody').innerHTML = lines.length ? lines.map(function (line) {
    const subtotal = (Number(line.sign) === -1 ? -1 : 1) * (Number(line.unitPrice) || 0) * (Number(line.quantity) || 1);
    return '<div class="cart-line" data-line-id="' + escapeHTML(line.id) + '">' +
      '<div class="cart-line-title"><span class="cart-product-name" title="' + escapeHTML(line.product || 'Producto libre') + '">' + escapeHTML(line.product || 'Producto libre') + '</span></div>' +
      '<input class="table-input" type="text" inputmode="numeric" data-money autocomplete="off" data-edit-price="' + escapeHTML(line.id) + '" value="' + escapeHTML(moneyText(line.unitPrice)) + '" aria-label="Precio unitario de ' + escapeHTML(line.product) + '">' +
      '<input class="table-input" type="number" min="0.01" step="any" inputmode="decimal" data-edit-quantity="' + escapeHTML(line.id) + '" value="' + escapeHTML(String(line.quantity)) + '" aria-label="Cantidad de ' + escapeHTML(line.product) + '">' +
      '<div class="cart-line-total"><strong>' + escapeHTML(formatMoney(subtotal)) + '</strong></div>' +
      '<button class="remove-line" type="button" data-remove-line="' + escapeHTML(line.id) + '" aria-label="Quitar ' + escapeHTML(line.product) + '">×</button>' +
    '</div>';
  }).join('') : '<p class="cart-empty">Sin productos.</p>';
  $('saveCalcPrices').disabled = empty;
  $('exportCalcCsv').disabled = empty;
  $('clearCalculator').disabled = empty;
  $('calcFinalRow').hidden = empty;
  $('calcCartFooter').hidden = empty;
  $('totalAmount').textContent = formatMoney(getCartTotal());
};
const getDiscountRows = function () {
  const selected = $('levelSelect').value || '';
  const used = Math.max(0, parseAmount($('topeUsadoInput').value));
  const total = getCartTotal();


  if (selected === 'manual') {
    const percent = Math.max(0, Math.min(100, parseAmount($('manualDiscountInput').value)));
    const result = applyUserCap(total, percent, used, 0), saving = result.saving;
    return [{
      key: 'manual', type: 'manual', name: 'Descuento manual',
      bank: 'Manual', percent: percent, cap: result.cap,
      saving: saving, final: Math.max(0, total - saving)
    }];
  }

  if (selected.indexOf('percent:') === 0) {
    const percent = Math.max(5, Math.min(90, Number(selected.slice(8)) || 0));
    const result = applyUserCap(total, percent, used, 0), saving = result.saving;
    return [{
      key: selected, type: 'percentage', name: 'Descuento ' + percent + '%',
      bank: 'Porcentaje', percent: percent, cap: result.cap,
      saving: saving, final: Math.max(0, total - saving)
    }];
  }

  if (selected.indexOf('promo:') === 0) {
    const index = Number(selected.slice(6));
    const promo = promotions[index];
    return promo ? [Object.assign({ key: selected, type: 'promo', promo: promo, index: index, name: promotionStore(promo), bank: promotionBankLabel(promo) },
      calculatePromoDiscount(total, promo, used))] : [];
  }

  return getStorePromotions().map(function (entry) {
    return Object.assign({
      key: 'promo:' + entry.index, type: 'promo', promo: entry.promo,
      index: entry.index, name: promotionStore(entry.promo), bank: promotionBankLabel(entry.promo)
    }, calculatePromoDiscount(total, entry.promo, used));
  });
};
const bestDiscount = function (rows) {
  return rows.slice().sort(function (a, b) { return b.saving - a.saving; })[0] || null;
};
const updateSummaryDiscount = function (rows) {
  const selected = $('levelSelect').value || 'all';
  let active = selected === 'all' ? bestDiscount(rows) : rows[0] || null;
  if (!active) active = { saving: 0, final: getCartTotal() };
  // El campo % muestra siempre el porcentaje en uso (promo, % elegido o manual).
  if (selected !== 'manual' && document.activeElement !== $('manualDiscountInput')) $('manualDiscountInput').value = active.percent ? String(active.percent) : '0';
  $('discountAmount').textContent = formatMoney(active.saving || 0);
  const final = active.final == null ? getCartTotal() : active.final;
  $('finalAmount').textContent = formatMoney(final);
};
const renderDiscountTable = function () {
  syncPicker('levelSelect');
  if (!$('totalTable')) return;
  const rows = getDiscountRows();
  const selected = $('levelSelect').value || 'all';
  const compareAll = selected === 'all';
  const bestKey = (bestDiscount(rows) || {}).key;
  const isChosen = function (row) { return selected === row.key || (compareAll && row.key === bestKey); };
  const secondary = function (row) {
    if (row.type === 'promo') {
      const cards = (row.promo.cards || []).join(', ');
      const days = (row.promo.days || []).join(', ');
      return [row.bank, cards, days].filter(Boolean).join(' · ');
    }
    if (row.type === 'manual') return '';
    return [row.bank, row.level && row.level.category].filter(Boolean).join(' · ');
  };
  const capText = function (row) { return row.cap ? formatMoney(row.cap) : 'Sin tope'; };

  $('totalTable').querySelector('tbody').innerHTML = rows.length ? rows.map(function (row) {
    const action = row.key === 'manual' ? '' : '<button class="use-offer" type="button" data-use-discount="' + escapeHTML(row.key) + '">' + (isChosen(row) ? 'En uso' : 'Usar') + '</button>';
    return '<tr class="' + (isChosen(row) ? 'offer-selected' : '') + '">' +
      '<td><strong>' + escapeHTML(row.name) + '</strong><small>' + escapeHTML(secondary(row)) + '</small></td>' +
      '<td>' + escapeHTML(row.bank || '') + '</td>' +
      '<td><strong>' + formatNumber(row.percent) + '%</strong></td>' +
      '<td>' + escapeHTML(formatMoney(row.final)) + '</td>' +
      '<td class="saving-value">' + escapeHTML(formatMoney(row.saving)) + '</td>' +
      '<td>' + escapeHTML(capText(row)) + '</td><td>' + action + '</td></tr>';
  }).join('') : '<tr><td colspan="7" class="table-empty">Sin descuentos para esta selección.</td></tr>';

  $('discountCards').innerHTML = rows.length ? rows.map(function (row) {
    const action = row.key === 'manual' ? '' : '<button class="use-offer" type="button" data-use-discount="' + escapeHTML(row.key) + '">' + (isChosen(row) ? 'En uso' : 'Usar') + '</button>';
    return '<article class="offer-card' + (isChosen(row) ? ' is-selected' : '') + '">' +
      '<div class="offer-top"><div class="offer-name"><strong>' + escapeHTML(row.name) + '</strong><small>' + escapeHTML(secondary(row)) + '</small></div>' +
        '<span class="offer-percent">' + formatNumber(row.percent) + '%</span></div>' +
      '<div class="offer-math"><span>Costo neto <strong>' + escapeHTML(formatMoney(row.final)) + '</strong></span>' +
        '<span class="saving-value">Reintegro <strong>' + escapeHTML(formatMoney(row.saving)) + '</strong></span></div>' +
      '<div class="offer-foot"><small>Tope ' + escapeHTML(capText(row)) + '</small>' + action + '</div>' +
    '</article>';
  }).join('') : '<p class="offer-empty">Sin descuentos para esta selección.</p>';
  $('discountSummaryCount').textContent = rows.length ? countLabel(rows.length, 'oferta', 'ofertas') : 'Sin ofertas';

  const store = $('storeSelect').value;
  const offers = getStorePromotions();
  if (store) {
    $('promoDescription').textContent = offers.length
      ? countLabel(offers.length, 'beneficio', 'beneficios') + ' encontrados. La primera opción prioriza supermercados; podés cambiar la tarjeta.'
      : 'No encontramos beneficios con porcentaje para «' + store + '». Probá otro término o usá el descuento manual.';
  } else {
    $('promoDescription').textContent = 'Mostrando primero supermercados. Escribí un comercio para buscar en todo PromoScraper PY.';
  }
  updateSummaryDiscount(rows);
};
const renderCalculator = function () {
  if (!$('calculatorView') || $('calculatorView').hidden) return;
  renderCartTable();
  renderDiscountTable();
};
const updateEquation = function () {
  $('calculatorInput').value = generateEquation();
};
const addPurchaseLine = function () {
  const name = $('calcProductName').value.trim() || ('Producto libre ' + (state.calculatorLines.length + 1));
  const unitPrice = parseAmount($('calcUnitPrice').value);
  const quantity = parseAmount($('calcQuantity').value);
  if (!(unitPrice > 0)) { $('calcUnitPrice').focus(); showToast('Ingresá un precio válido'); return; }
  if (!(quantity > 0)) { $('calcQuantity').focus(); showToast('Ingresá una cantidad válida'); return; }
  const fromList = returnToListAfterAdd;
  returnToListAfterAdd = false;
  const chosenBenefit = $('levelSelect').value || 'all';
  const selectedPromo = chosenBenefit.indexOf('promo:') === 0 ? promotions[Number(chosenBenefit.slice(6))] : null;
  const selectedStore = selectedPromo ? promotionStore(selectedPromo) : $('storeSelect').value;
  let linkedItem = state.items.find(function (item) { return item.id === selectedItemId; }) || null;
  if (!linkedItem) {
    linkedItem = state.items.find(function (item) { return normalize(item.name) === normalize(name); }) || null;
  }
  const itemId = linkedItem ? linkedItem.id : '';
  const existing = itemId ? state.calculatorLines.find(function (line) { return line.itemId === itemId; }) : null;
  if (existing) {
    Object.assign(existing, { product: name, unitPrice: unitPrice, quantity: quantity, updatedAt: Date.now() });
  } else {
    state.calculatorLines.push({
      id: makeId(), itemId: itemId, product: name,
      unitPrice: unitPrice, quantity: quantity, updatedAt: Date.now()
    });
  }
  if (linkedItem) {
    linkedItem.checked = true;
    linkedItem.updatedAt = Date.now();
    if (selectedStore && !linkedItem.preferredStore) {
      linkedItem.preferredStore = selectedStore;
      linkedItem.preferred = true;
    }
  }
  selectedItemId = '';
  $('calcProductName').value = '';
  $('calcProductGroup').textContent = 'Libre';
  $('calcProductGroup').hidden = true;
  $('calcUnitPrice').value = '';
  $('calcQuantity').value = '1';
  $('calcLastPrice').textContent = '';
  $('addCalcItem').textContent = 'Agregar';
  state.calculatorStore = $('storeSelect').value;
  stateLineChanged();
  updateEquation();
  renderCalculator();
  if (linkedItem) renderList();
  if (fromList) setView('list');
  showToast(itemId ? 'Agregado a la compra' : 'Producto libre agregado');
};
$('addCalcItem').addEventListener('click', addPurchaseLine);
$('calcProductName').addEventListener('input', function () {
  const item = state.items.find(function (entry) { return entry.id === selectedItemId; });
  if (item && normalize(item.name) !== normalize(this.value)) {
    selectedItemId = '';
    $('calcProductGroup').textContent = 'Libre';
    $('calcProductGroup').hidden = true;
    $('addCalcItem').textContent = 'Agregar';
  }
});
// Escanear: el producto (y el precio de la tienda elegida) llega al formulario de agregar.
// El escáner vive en el Panel (scanner.js) y busca en Rebuscate; necesita conexión.
const fillFromScan = function (product, offer) {
  const name = product.name || product.code;
  const item = state.items.find(function (entry) { return normalize(entry.name) === normalize(name); });
  selectedItemId = item ? item.id : '';
  $('calcProductName').value = name;
  $('calcProductGroup').textContent = item ? shortGroup(item.group) : 'Libre';
  $('calcProductGroup').hidden = false;
  $('calcUnitPrice').value = moneyText(offer ? offer.price : product.low);
  $('calcQuantity').value = '1';
  $('calcLastPrice').textContent = product.offers && product.offers.length ? 'Más barato: ' + formatMoney(product.low) + ' en ' + product.offers[0].shop + ' · ' + product.offers.length + ' tiendas' : '';
  $('addCalcItem').textContent = 'Agregar';
  if (offer) { $('storeSelect').value = offer.shop; refreshStoreSearch(); }
  refreshCrossLinks();
  calcFocusAdd = true;
  scrollToCalculator();
};
$('calcScan').addEventListener('click', function () {
  if (!window.yxScan) { showToast(navigator.onLine ? 'El escáner está cargando, probá en un segundo' : 'Para escanear hace falta conexión'); return; }
  const css = getComputedStyle(document.documentElement);
  window.yxScan.open({
    accent: css.getPropertyValue('--accent').trim(), accentText: css.getPropertyValue('--accent-text').trim(),
    offerAction: { label: 'Usar', run: fillFromScan },
    mainAction: { label: 'Usar sin local', labelEmpty: 'Escribir el nombre', run: function (product) { fillFromScan(product, null); if (!product.name) { $('calcProductName').value = ''; $('calcProductName').focus(); } } }
  });
});
const refreshStoreSearch = function () {
  state.calculatorStore = $('storeSelect').value.trim();
  stateLineChanged();
  populateDiscountSelect(true);
};
// Enlaces a las otras apps con el contexto actual: precios del producto (Panel) y promos del local (Promos).
const APP_PANEL = 'https://yosoymitxel.github.io/Web-scrapping/';
const APP_PROMOS = 'https://yosoymitxel.github.io/promociones-tarjetas-bancos-paraguay-py/';
const refreshCrossLinks = function () {
  const product = $('calcProductName').value.trim(), place = $('storeSelect').value.trim();
  $('calcCompare').hidden = !product;
  $('calcCompare').href = APP_PANEL + '?q=' + encodeURIComponent(product) + '#compras';
  $('storePromos').textContent = place ? 'Promos de ' + place + ' ↗' : 'Ver promos ↗';
  $('storePromos').href = APP_PROMOS + (place ? '?q=' + encodeURIComponent(place) : '');
};
$('calcProductName').addEventListener('input', refreshCrossLinks);
$('storeSelect').addEventListener('input', refreshCrossLinks);
$('storeSelect').addEventListener('change', refreshCrossLinks);
$('storeSelect').addEventListener('input', refreshStoreSearch);
$('storeSelect').addEventListener('change', refreshStoreSearch);
$('levelSelect').addEventListener('change', function () {
  const selected = this.value || '';
  if (selected.indexOf('percent:') === 0) $('manualDiscountInput').value = selected.slice(8);
  renderDiscountTable();
});
$('topeUsadoInput').addEventListener('input', renderDiscountTable);
const renderCapMode = function () {
  const purchase = capMode === 'compra';
  $('capMode').dataset.mode = capMode;
  $('capModeLabel').textContent = purchase ? 'Compra' : 'Reintegro';
  $('capMode').setAttribute('aria-label', (purchase ? 'Tope de compra' : 'Tope de reintegro') + '. Tocá para cambiar');
  $('topeUsadoInput').setAttribute('aria-label', purchase ? 'Monto máximo de compra con descuento, en guaraníes' : 'Reintegro máximo en guaraníes');
  $('topeUsadoInput').title = purchase ? 'El descuento se aplica hasta este monto de compra' : 'Reintegro máximo. Vacío: el tope de la promo, si tiene';
};
$('capMode').addEventListener('click', function () {
  capMode = capMode === 'compra' ? 'reintegro' : 'compra';
  storage.set('compra.capMode', capMode);
  renderCapMode(); renderDiscountTable();
  this.classList.remove('is-swap'); void this.offsetWidth; this.classList.add('is-swap');
});
renderCapMode();
$('manualDiscountInput').addEventListener('input', function () {
  // Escribir un % propio pasa a "Descuento manual"; el tope sigue aplicando.
  if ($('levelSelect').value !== 'manual') {
    if (!Array.from($('levelSelect').options).some(function (option) { return option.value === 'manual'; })) populateDiscountSelect();
    $('levelSelect').value = 'manual';
  }
  renderDiscountTable();
});
$('discountCompare').addEventListener('click', function (event) {
  const button = event.target.closest('[data-use-discount]');
  if (!button) return;
  const key = button.dataset.useDiscount;
  $('levelSelect').value = key;
  if (key.indexOf('promo:') === 0) {
    const promo = promotions[Number(key.slice(6))];
    if (promo) {
      $('storeSelect').value = promotionStore(promo);
      state.calculatorStore = $('storeSelect').value;
      stateLineChanged();
      populateDiscountSelect();
      $('levelSelect').value = key;
    }
  }
  renderDiscountTable();
});
$('calcLinesBody').addEventListener('change', function (event) {
  const priceInput = event.target.closest('[data-edit-price]');
  const quantityInput = event.target.closest('[data-edit-quantity]');
  const id = priceInput ? priceInput.dataset.editPrice : quantityInput ? quantityInput.dataset.editQuantity : '';
  if (!id) return;
  const line = state.calculatorLines.find(function (entry) { return entry.id === id; });
  if (!line) return;
  if (priceInput) line.unitPrice = Math.max(0, parseAmount(priceInput.value));
  if (quantityInput) line.quantity = Math.max(.01, parseAmount(quantityInput.value));
  line.updatedAt = Date.now();
  stateLineChanged();
  updateEquation();
  renderCalculator();
});
$('calcLinesBody').addEventListener('click', function (event) {
  const remove = event.target.closest('[data-remove-line]');
  if (!remove) return;
  state.calculatorLines = state.calculatorLines.filter(function (line) { return line.id !== remove.dataset.removeLine; });
  stateLineChanged();
  updateEquation();
  renderCalculator();
});
$('calculatorInput').addEventListener('input', function () {
  state.calculatorLines = parseEquation(this.value);
  stateLineChanged();
  renderCartTable();
  renderDiscountTable();
});
$('calculatorKeys').addEventListener('click', function (event) {
  const button = event.target.closest('[data-key]');
  if (!button) return;
  const key = button.dataset.key;
  let equation = $('calculatorInput').value;
  if (key === 'C') equation = equation.slice(0, -1);
  else if (key === 'CE') equation = '';
  else if (key === '-') equation = equation.endsWith('+') ? equation.slice(0, -1) + '-' : equation.endsWith('-') ? equation : equation ? equation + '-' : '';
  else equation += key;
  $('calculatorInput').value = equation;
  $('calculatorInput').dispatchEvent(new Event('input', { bubbles: true }));
});
$('calcMode').addEventListener('click', function (event) {
  const button = event.target.closest('[data-calc-mode]');
  if (!button) return;
  const rule = button.dataset.calcMode === 'rule';
  $('reglaTresCalculator').hidden = !rule;
  $('mainCalculator').hidden = rule;
  this.querySelectorAll('[data-calc-mode]').forEach(function (entry) { entry.setAttribute('aria-pressed', String(entry === button)); });
  $('equationTitle').textContent = rule ? '¿Cuál conviene?' : 'Ecuación y teclado';
});
// Regla de tres ligada a la lista: el nombre sugiere productos, trae el último precio y lee la cantidad.
const RULE_UNITS = { g: 'g', gr: 'g', grs: 'g', gramos: 'g', kg: 'kg', kilo: 'kg', kilos: 'kg', ml: 'ml', cc: 'ml', l: 'l', lt: 'l', lts: 'l', litro: 'l', litros: 'l', u: 'unidad', un: 'unidad', uni: 'unidad', unid: 'unidad', unidades: 'unidad' };
const quantityFromName = function (name) {
  const text = normalize(name).replace(/(\d) (\d)/g, '$1.$2');
  const match = text.match(/(\d+(?:\.\d+)?) ?(kg|kilos?|grs?|gramos|g|ml|cc|lts?|litros?|l|unidades|unid|uni|un|u)\b/) || text.match(/\bx ?(\d+)\b/);
  if (!match) return null;
  return { quantity: Number(match[1]), unit: match[2] ? RULE_UNITS[match[2]] || 'g' : 'unidad' };
};
const fillRuleFromName = function (key) {
  const name = $('compare' + key + 'Name').value.trim();
  const item = state.items.find(function (entry) { return normalize(entry.name) === normalize(name); });
  const before = ['Price', 'Quantity', 'Unit'].map(function (field) { return $('compare' + key + field).value; }).join('|');
  if (item && !$('compare' + key + 'Price').value) {
    const last = getLastPrice(item.id);
    if (last) {
      $('compare' + key + 'Price').value = moneyText(last.unitPrice || last.finalUnitPrice);
      const fromOrder = last.fromOrder ? quantityFromName(last.product) : null;
      if (fromOrder && !$('compare' + key + 'Quantity').value) { $('compare' + key + 'Quantity').value = String(fromOrder.quantity); $('compare' + key + 'Unit').value = fromOrder.unit; }
    }
  }
  const parsed = quantityFromName(name);
  if (parsed && !$('compare' + key + 'Quantity').value) { $('compare' + key + 'Quantity').value = String(parsed.quantity); $('compare' + key + 'Unit').value = parsed.unit; }
  if (before !== ['Price', 'Quantity', 'Unit'].map(function (field) { return $('compare' + key + field).value; }).join('|')) calculateRuleOfThree();
};
['A', 'B'].forEach(function (key) { $('compare' + key + 'Name').addEventListener('change', function () { fillRuleFromName(key); }); });
$('clearRule').addEventListener('click', function () {
  ['A', 'B'].forEach(function (key) {
    ['Name', 'Price', 'Quantity'].forEach(function (field) { $('compare' + key + field).value = ''; });
    $('compare' + key + 'Unit').value = 'g';
  });
  calculateRuleOfThree();
  $('compareAName').focus();
});
// "Usar" lleva el producto elegido al formulario de arriba, listo para Agregar.
$('ruleCompareResult').addEventListener('click', function (event) {
  const button = event.target.closest('[data-rule-use]');
  if (!button) return;
  const key = button.dataset.ruleUse;
  const name = $('compare' + key + 'Name').value.trim() || ('Producto ' + key);
  const item = state.items.find(function (entry) { return normalize(entry.name) === normalize(name); });
  selectedItemId = item ? item.id : '';
  $('calcProductName').value = name;
  $('calcProductGroup').textContent = item ? shortGroup(item.group) : 'Libre';
  $('calcProductGroup').hidden = false;
  $('calcUnitPrice').value = moneyText(parseAmount($('compare' + key + 'Price').value));
  $('calcQuantity').value = '1';
  $('addCalcItem').textContent = item && state.calculatorLines.some(function (line) { return line.itemId === item.id; }) ? 'Actualizar' : 'Agregar';
  refreshCrossLinks();
  calcFocusAdd = true;
  scrollToCalculator();
});
const calculateRuleOfThree = function () {
  const products = ['A', 'B'].map(function (key) {
    const quantity = parseAmount($('compare' + key + 'Quantity').value);
    const price = parseAmount($('compare' + key + 'Price').value);
    const unit = $('compare' + key + 'Unit').value;
    const factor = unit === 'kg' || unit === 'l' ? 1000 : 1;
    return { key: key, name: $('compare' + key + 'Name').value.trim() || ('Producto ' + key), price: price, quantity: quantity, unit: unit, unitPrice: price / (quantity * factor), valid: price > 0 && quantity > 0 };
  });
  const a = products[0], b = products[1], output = $('ruleCompareResult');
  if (!a.valid || !b.valid) {
    output.innerHTML = '<p class="compare-hint">Ingresá precio y cantidad de ambos productos para compararlos.</p>';
    return;
  }
  const family = function (unit) { return unit === 'g' || unit === 'kg' ? 'weight' : unit === 'ml' || unit === 'l' ? 'volume' : 'unit'; };
  if (family(a.unit) !== family(b.unit)) {
    output.innerHTML = '<p class="compare-hint">Elegí unidades comparables: gramos con kilos, mililitros con litros o unidades.</p>';
    return;
  }
  const factor = family(a.unit) === 'unit' ? 1 : 100;
  const baseLabel = family(a.unit) === 'weight' ? '100 g' : family(a.unit) === 'volume' ? '100 ml' : 'unidad';
  const valueA = a.unitPrice * factor, valueB = b.unitPrice * factor;
  const winner = Math.abs(valueA - valueB) < 0.000001 ? null : valueA < valueB ? a : b;
  output.innerHTML = '<div class="compare-result-grid">' +
    [a, b].map(function (product, index) {
      const value = index ? valueB : valueA;
      return '<div class="compare-result-card' + (winner === product ? ' is-better' : '') + '"><span>' + escapeHTML(product.name) + '</span><strong>' + formatMoney(value) + '</strong><small>por ' + baseLabel + '</small>' +
        '<button class="rule-use" type="button" data-rule-use="' + product.key + '">' + (winner === product ? 'Usar este' : 'Usar') + '</button></div>';
    }).join('') +
    '</div><p class="compare-verdict">' + (winner ? 'Conviene <strong>' + escapeHTML(winner.name) + '</strong>: tiene el menor precio por ' + baseLabel + '.' : 'Ambos productos tienen el mismo precio por ' + baseLabel + '.') + '</p>';
};
// Solo "input" (y "change" en los select): volver a pintar al perder el foco reemplazaba el botón "Usar"
// entre el mousedown y el click, y el click se perdía.
['compareAName', 'compareAPrice', 'compareAQuantity', 'compareBName', 'compareBPrice', 'compareBQuantity'].forEach(function (id) { $(id).addEventListener('input', calculateRuleOfThree); });
['compareAUnit', 'compareBUnit'].forEach(function (id) { $(id).addEventListener('change', calculateRuleOfThree); });
// Vaciar pide confirmación y se puede deshacer: un toque de más no borra la compra.
$('clearCalculator').addEventListener('click', async function () {
  if (!state.calculatorLines.length) return;
  const count = state.calculatorLines.length;
  const confirmed = await askConfirmation({
    title: 'Vaciar la compra',
    message: 'Se quitan ' + countLabel(count, 'producto', 'productos') + ' (' + formatMoney(getCartTotal()) + '). Los precios guardados y los pedidos no se tocan.',
    confirmText: 'Vaciar', danger: true
  });
  if (!confirmed) return;
  const backup = state.calculatorLines.map(function (line) { return Object.assign({}, line); });
  const restore = function () {
    state.calculatorLines = backup;
    stateLineChanged(); updateEquation(); renderCalculator();
    showToast('Compra recuperada');
  };
  state.calculatorLines = [];
  stateLineChanged();
  updateEquation();
  renderCalculator();
  showToast('Compra vaciada', { label: 'Deshacer', run: restore });
});
const currentDiscountForSaving = function () {
  const rows = getDiscountRows();
  const selected = $('levelSelect').value || 'all';
  if (selected === 'manual') return { result: rows[0] || null, promo: null, percent: Math.max(0, Math.min(100, parseAmount($('manualDiscountInput').value))) };
  let row = rows.find(function (entry) { return entry.key === selected; });
  if (!row) row = bestDiscount(rows);
  return {
    result: row,
    promo: row && row.type === 'promo' ? row.promo : null,
    percent: row ? row.percent : 0
  };
};
$('saveCalcPrices').addEventListener('click', function () {
  if (!state.calculatorLines.length) { showToast('No hay productos para guardar'); return; }
  const chosen = currentDiscountForSaving();
  const subtotal = getCartTotal();
  const saving = chosen.result ? chosen.result.saving : 0;
  const store = chosen.promo ? promotionStore(chosen.promo) : $('storeSelect').value;
  const date = localDate();
  state.calculatorLines.forEach(function (line) {
    const lineSubtotal = Number(line.unitPrice) * Number(line.quantity);
    const part = subtotal > 0 ? saving * lineSubtotal / subtotal : 0;
    const final = Math.max(0, lineSubtotal - part);
    const promo = chosen.promo;
    // Mismo producto, mismo local y mismo día = la misma compra: se reemplaza, no se duplica.
    const sameKey = function (entry) {
      return entry.date === date && (entry.supermarket || '') === (store || '') &&
        (line.itemId ? entry.itemId === line.itemId : !entry.itemId && normalize(entry.product) === normalize(line.product));
    };
    const previous = state.priceHistory.findIndex(sameKey);
    if (previous !== -1) state.priceHistory.splice(previous, 1);
    state.priceHistory.push({
      id: makeId(), itemId: line.itemId || '', product: line.product,
      unitPrice: Number(line.unitPrice), quantity: Number(line.quantity),
      subtotal: lineSubtotal, discountPercent: chosen.percent,
      discountCap: chosen.result && chosen.result.cap || null,
      capMode: parseAmount($('topeUsadoInput').value) > 0 ? capMode : '',
      discountAmount: part, total: final,
      finalUnitPrice: final / Math.max(.000001, Number(line.quantity)),
      supermarket: store,
      bank: promo ? promotionBankLabel(promo) : '',
      cards: promo && Array.isArray(promo.cards) ? promo.cards.slice() : [],
      promotionTitle: promo ? String(promo.group || promo.title || '') : chosen.result ? chosen.result.name : '',
      promotionDays: promo && Array.isArray(promo.days) ? promo.days.slice() : [],
      promotionValidity: promo ? String(promo.validity || '') : '',
      date: date, savedAt: new Date().toISOString()
    });
    if (line.itemId) {
      const item = state.items.find(function (entry) { return entry.id === line.itemId; });
      if (item) {
        item.updatedAt = Date.now();
        if (store) item.preferredStore = store;
      }
    }
  });
  if (state.priceHistory.length > 5000) state.priceHistory = state.priceHistory.slice(-5000);
  const orderResult = saveCartAsOrder(chosen, store, date, subtotal, saving);
  stateLineChanged();
  renderList();
  renderCalculator();
  showToast(state.calculatorLines.length + ' precios guardados · pedido ' + (orderResult.created ? 'nuevo' : 'actualizado') + (store ? ' en ' + store : '') + ' (' + countLabel(orderResult.order.items.length, 'producto', 'productos') + ')');
});
// "Guardar precios" también arma el pedido. Mismo local + mismo día = la misma tanda:
// se suman los productos nuevos y los repetidos se actualizan, así guardar varias veces no duplica.
const saveCartAsOrder = function (chosen, store, date, subtotal, saving) {
  const lines = state.calculatorLines.filter(function (line) { return Number(line.sign) !== -1; });
  const promo = chosen.promo;
  const incoming = lines.map(function (line) {
    const lineSubtotal = Number(line.unitPrice) * Number(line.quantity);
    return { name: line.product, price: Number(line.unitPrice) || 0, qty: Number(line.quantity) || 1, refund: Math.round(subtotal > 0 ? saving * lineSubtotal / subtotal : 0) };
  });
  let order = state.orders.find(function (entry) {
    return entry.source === 'calc' && entry.date === date && (entry.store || '') === (store || '') && !/cancel|anulad|rechaz/i.test(entry.status || '');
  });
  const created = !order;
  if (!order) {
    const first = lines[0] && state.items.find(function (item) { return item.id === lines[0].itemId; });
    order = { id: makeId(), source: 'calc', store: store || '', date: date, number: '', category: first ? shortGroup(first.group) : '', url: '', items: [], status: '' };
    state.orders.push(order);
  }
  incoming.forEach(function (item) {
    const index = order.items.findIndex(function (entry) { return normalize(entry.name) === normalize(item.name); });
    if (index === -1) order.items.push(item); else order.items[index] = item;
  });
  order.total = order.items.reduce(function (sum, item) { return sum + (Number(item.price) || 0) * (Number(item.qty) || 1); }, 0);
  order.refund = order.items.reduce(function (sum, item) { return sum + (Number(item.refund) || 0); }, 0);
  order.discountPercent = chosen.percent || 0;
  order.discountLabel = promo ? promotionBankLabel(promo) + (promo.cards && promo.cards.length ? ' · ' + promo.cards.join(', ') : '') : chosen.result && chosen.result.type === 'manual' ? 'Manual' : chosen.result && chosen.result.type === 'percentage' ? chosen.result.name : '';
  const userCap = parseAmount($('topeUsadoInput').value);
  order.cap = userCap || (chosen.result && chosen.result.cap) || 0;
  order.capMode = userCap > 0 ? capMode : order.cap ? 'reintegro' : '';
  order.updatedAt = Date.now();
  return { order: order, created: created };
};
const exportCalculatorCSV = function () {
  const chosen = currentDiscountForSaving();
  const rows = [
    ['Producto', 'Precio unitario', 'Cantidad', 'Subtotal', 'Supermercado', 'Banco', 'Promoción', 'Descuento %', 'Descuento aplicado', 'Total final', 'Fecha']
  ];
  state.calculatorLines.forEach(function (line) {
    const subtotal = Number(line.unitPrice) * Number(line.quantity);
    const saving = getCartTotal() > 0 && chosen.result ? chosen.result.saving * subtotal / getCartTotal() : 0;
    rows.push([
      line.product, line.unitPrice, line.quantity, subtotal, chosen.promo ? promotionStore(chosen.promo) : $('storeSelect').value,
      chosen.promo ? promotionBankLabel(chosen.promo) : '',
      chosen.promo ? chosen.promo.title : chosen.result ? chosen.result.name : '',
      chosen.percent, saving, subtotal - saving, localDate()
    ]);
  });
  const csv = '\uFEFF' + rows.map(function (row) { return row.map(csvCell).join(';'); }).join('\r\n');
  downloadFile('sumatoria-compra-' + localDate() + '.csv', csv, 'text/csv;charset=utf-8');
};
$('exportCalcCsv').addEventListener('click', exportCalculatorCSV);
/* ---------------------------------------------------------
   Exportación e importación
   --------------------------------------------------------- */
const downloadFile = function (name, content, type) {
  const blob = new Blob([content], { type: type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
};
const exportJSON = function () {
  const backup = {
    application: 'Compra · Lista y descuentos',
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    shoppingList: state
  };
  downloadFile('compra-respaldo-' + localDate() + '.json', JSON.stringify(backup, null, 2), 'application/json;charset=utf-8');
  $('backupMessage').textContent = 'Respaldo exportado.';
};
const csvCell = function (value) {
  const text = String(value == null ? '' : value);
  return '"' + text.replace(/"/g, '""') + '"';
};
const exportCSV = function () {
  const rows = [
    ['Fecha', 'Producto', 'Precio unitario', 'Cantidad', 'Subtotal', 'Descuento %', 'Descuento aplicado', 'Total', 'Precio unitario final', 'Supermercado', 'Banco', 'Tarjetas', 'Promocion', 'Vigencia']
  ];
  state.priceHistory.slice().sort(function (a, b) {
    return String(a.date || '').localeCompare(String(b.date || ''));
  }).forEach(function (entry) {
    rows.push([
      entry.date, entry.product, entry.unitPrice, entry.quantity, entry.subtotal,
      entry.discountPercent, entry.discountAmount, entry.total, entry.finalUnitPrice,
      entry.supermarket, entry.bank, (entry.cards || []).join(' / '),
      entry.promotionTitle, entry.promotionValidity
    ]);
  });
  const csv = '\uFEFF' + rows.map(function (row) { return row.map(csvCell).join(';'); }).join('\r\n');
  downloadFile('historial-precios-' + localDate() + '.csv', csv, 'text/csv;charset=utf-8');
  $('backupMessage').textContent = 'Historial exportado.';
};
$('exportJson').addEventListener('click', exportJSON);
$('exportCsv').addEventListener('click', exportCSV);
$('importButton').addEventListener('click', function () { $('importFile').click(); });
$('importFile').addEventListener('change', async function () {
  const file = this.files && this.files[0];
  if (!file) return;
  try {
    if (file.size > 10 * 1024 * 1024) throw new Error('El respaldo supera los 10 MB.');
    const parsed = JSON.parse(await file.text());
    const imported = parsed.shoppingList || parsed.state || parsed;
    if (!Array.isArray(imported.items)) throw new Error('El archivo no contiene una lista compatible.');
    const confirmed = await askConfirmation({
      title: 'Restaurar respaldo',
      message: 'Se restaurará el respaldo y se fusionarán los precios con tu historial. Esta operación reemplazará la lista actual. ¿Continuar?',
      confirmText: 'Restaurar respaldo'
    });
    if (!confirmed) return;
    const previousHistory = state.priceHistory, previousOrders = state.orders;
    state = applyDefaultCatalogMigration(normalizeState(imported));
    const historyKey = function (entry) { return entry.id || [entry.itemId, entry.date, entry.savedAt].join('|'); };
    const merged = new Map();
    previousHistory.concat(state.priceHistory).forEach(function (entry) { merged.set(historyKey(entry), entry); });
    state.priceHistory = Array.from(merged.values());
    state.orders = mergeOrders(previousOrders, state.orders, state.deletedOrderIds);
    const now = Date.now();
    state.items.forEach(function (item) { item.updatedAt = now; });
    state.updatedAt = now;
    state.themeUpdatedAt = now;
    localBelongsToAccount = activeUserId === 'guest' || !!session;
    persistLocal();
    applyTheme();
    renderList();
    scheduleCloudSync();
    $('backupMessage').textContent = 'Respaldo importado.';
    showToast('Respaldo importado');
  } catch (error) {
    $('backupMessage').textContent = 'No se pudo importar: ' + String(error.message || error);
  } finally {
    this.value = '';
  }
});

/* ---------------------------------------------------------
   Supabase Auth + sincronización por perfil
   Reutiliza panel_profiles.data.shoppingList del panel.
   --------------------------------------------------------- */
const supabaseRequest = async function (path, options, accessToken) {
  const opts = options || {};
  const headers = Object.assign({
    apikey: SUPABASE_KEY,
    'Content-Type': 'application/json'
  }, accessToken ? { Authorization: 'Bearer ' + accessToken } : {}, opts.headers || {});
  const response = await fetch(SUPABASE_URL + path, Object.assign({}, opts, { headers: headers }));
  const data = response.status === 204 ? null : await response.json().catch(function () { return null; });
  if (!response.ok) {
    const detail = data && (data.msg || data.message || data.error_description || data.error) || response.status;
    const error = new Error(typeof detail === 'string' ? detail : JSON.stringify(detail));
    error.status = response.status;
    throw error;
  }
  return data;
};
const persistSession = function (data) {
  session = {
    token: data.access_token,
    refresh: data.refresh_token,
    until: Date.now() + (Number(data.expires_in || 3600) - 60) * 1000,
    email: data.user && data.user.email || session && session.email || '',
    userId: data.user && data.user.id || session && session.userId || ''
  };
  storage.set('panel.sess', session);
};
const switchUser = function (userId) {
  activeUserId = userId || 'guest';
  const saved = activeUserId === 'guest' ? storage.get(GUEST_KEY, null) : storage.get(STATE_KEY + '.' + activeUserId, null);
  localBelongsToAccount = activeUserId === 'guest' || !!saved;
  state = applyDefaultCatalogMigration(normalizeState(saved || storage.get(GUEST_KEY, null) || defaultState()));
  applyTheme();
  persistLocal();
  renderList();
};
// La sesión se comparte con el Panel (mismo origen en la web). Reglas para no perderla:
// - si otra pestaña o app ya la renovó, se usa esa en vez de gastar un refresh viejo;
// - un solo refresh a la vez (dos seguidos con el mismo token invalidan la sesión);
// - solo se cierra si Supabase rechaza el refresh (400/401). Sin red se conserva y se reintenta.
let refreshPromise = null;
const getAccessToken = async function () {
  if (!session) return null;
  const saved = storage.get('panel.sess', null);
  if (saved && saved.refresh && Number(saved.until || 0) > Number(session.until || 0)) session = Object.assign({}, session, saved);
  if (session.token && session.refresh && Date.now() < Number(session.until || 0)) return session.token;
  if (!refreshPromise) {
    const usedRefresh = session.refresh;
    refreshPromise = supabaseRequest('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: usedRefresh })
    }).then(function (refreshed) { persistSession(refreshed); }).catch(function (error) {
      const latest = storage.get('panel.sess', null);
      if (latest && latest.refresh && latest.refresh !== usedRefresh) { session = latest; return; }
      if (error.status === 400 || error.status === 401) {
        session = null;
        storage.set('panel.sess', null);
        switchUser('guest');
        renderAccount();
        setSyncStatus('local');
        accountMsg('La sesión venció. Volvé a entrar con tu correo y contraseña.', 'err');
      }
      throw error;
    }).finally(function () { refreshPromise = null; });
  }
  await refreshPromise;
  return session ? session.token : null;
};
const readCloudProfile = async function (token) {
  const rows = await supabaseRequest('/rest/v1/panel_profiles?select=data&limit=1', {}, token);
  return rows && rows[0] && rows[0].data && typeof rows[0].data === 'object' ? rows[0].data : null;
};
const mergeOrders = function (a, b, deleted) {
  const byId = new Map();
  (a || []).concat(b || []).forEach(function (order) {
    const old = byId.get(order.id);
    if (!old || Number(order.updatedAt || 0) >= Number(old.updatedAt || 0)) byId.set(order.id, order);
  });
  return normalizeOrders(Array.from(byId.values()), deleted);
};
const mergeStates = function (local, remote) {
  const left = applyDefaultCatalogMigration(local), right = applyDefaultCatalogMigration(remote);
  const deletedItemIds = Array.from(new Set(left.deletedItemIds.concat(right.deletedItemIds)));
  const deletedGroupNames = Array.from(new Set(left.deletedGroupNames.concat(right.deletedGroupNames)));
  const deletedItems = new Set(deletedItemIds), deletedGroups = new Set(deletedGroupNames), items = new Map();
  right.items.forEach(function (item) { items.set(item.id, item); });
  left.items.forEach(function (item) {
    const old = items.get(item.id);
    if (!old || Number(item.updatedAt || 0) >= Number(old.updatedAt || 0)) items.set(item.id, item);
  });
  const ordered = Array.from(items.values()).filter(function (item) { return !deletedItems.has(item.id) && !deletedGroups.has(item.group); });
  const groups = Array.from(new Set(left.groups.concat(right.groups))).filter(function (name) { return !deletedGroups.has(name); });
  ordered.forEach(function (item) { if (!groups.includes(item.group)) groups.push(item.group); });
  const calculatorLines = Number(left.updatedAt || 0) >= Number(right.updatedAt || 0) ? left.calculatorLines : right.calculatorLines;
  const history = new Map();
  right.priceHistory.forEach(function (entry) { history.set(entry.id || [entry.itemId, entry.date, entry.savedAt].join('|'), entry); });
  left.priceHistory.forEach(function (entry) { history.set(entry.id || [entry.itemId, entry.date, entry.savedAt].join('|'), entry); });
  return {
    version: 1, defaultCatalogVersion: Math.max(left.defaultCatalogVersion || 0, right.defaultCatalogVersion || 0),
    theme: Number(left.themeUpdatedAt || 0) >= Number(right.themeUpdatedAt || 0) ? left.theme : right.theme,
    themeUpdatedAt: Math.max(Number(left.themeUpdatedAt) || 0, Number(right.themeUpdatedAt) || 0),
    updatedAt: Math.max(Number(left.updatedAt) || 0, Number(right.updatedAt) || 0),
    groups: groups, deletedGroupNames: deletedGroupNames, deletedItemIds: deletedItemIds,
    items: ordered, calculatorLines: calculatorLines,
    calculatorStore: Number(left.updatedAt || 0) >= Number(right.updatedAt || 0) ? left.calculatorStore : right.calculatorStore,
    priceHistory: Array.from(history.values()).sort(function (a, b) {
      return String(a.date || a.savedAt || '').localeCompare(String(b.date || b.savedAt || ''));
    }).slice(-5000),
    orders: mergeOrders(left.orders, right.orders, left.deletedOrderIds.concat(right.deletedOrderIds)),
    deletedOrderIds: Array.from(new Set(left.deletedOrderIds.concat(right.deletedOrderIds)))
  };
};
const sameState = function (a, b) {
  const pick = function (value) {
    const normalized = normalizeState(value);
    return JSON.stringify({
      defaultCatalogVersion: normalized.defaultCatalogVersion,
      theme: normalized.theme,
      themeUpdatedAt: normalized.themeUpdatedAt,
      groups: normalized.groups,
      deletedGroupNames: normalized.deletedGroupNames.slice().sort(),
      deletedItemIds: normalized.deletedItemIds.slice().sort(),
      items: normalized.items.map(function (item) {
        return [item.id, item.name, item.group, !!item.checked, !!item.priority, !!item.preferred, item.preferredStore || '', Number(item.updatedAt) || 0];
      }),
      calculatorStore: normalized.calculatorStore,
      calculatorLines: normalized.calculatorLines.map(function (line) { return [line.id, line.itemId, line.product, line.unitPrice, line.quantity, line.updatedAt]; }),
      history: normalized.priceHistory.map(function (entry) { return entry.id || [entry.itemId, entry.date, entry.savedAt].join('|'); }).sort(),
      orders: normalized.orders.map(function (order) { return order.id + ':' + order.updatedAt; }).sort(),
      deletedOrderIds: normalized.deletedOrderIds.slice().sort()
    });
  };
  return pick(a) === pick(b);
};
const writeCloudList = async function (token, listState, profileData) {
  const data = Object.assign({}, profileData || {}, { shoppingList: listState });
  await supabaseRequest('/rest/v1/panel_profiles?on_conflict=user_id', {
    method: 'POST',
    headers: { Prefer: 'resolution=merge-duplicates,return=minimal' },
    body: JSON.stringify({ data: data, updated_at: new Date().toISOString() })
  }, token);
};
const syncWithCloud = async function (quiet) {
  if (!session) { setSyncStatus('local'); return false; }
  if (syncPromise) return syncPromise;
  syncPromise = (async function () {
    setSyncStatus('syncing');
    const token = await getAccessToken();
    if (!token) return false;
    if (!session.userId) {
      const user = await supabaseRequest('/auth/v1/user', {}, token);
      session = Object.assign({}, session, { userId: user.id, email: user.email || session.email });
      storage.set('panel.sess', session);
    }
    if (activeUserId !== session.userId) switchUser(session.userId);
    const profileData = await readCloudProfile(token);
    const remote = profileData && profileData.shoppingList;
    if (remote && Array.isArray(remote.items)) {
      const migratedRemote = applyDefaultCatalogMigration(remote);
      if (localBelongsToAccount) {
        state = mergeStates(state, migratedRemote);
      } else {
        state = migratedRemote;
      }
      localBelongsToAccount = true;
      persistLocal();
      if (!sameState(state, remote)) await writeCloudList(token, state, profileData);
    } else {
      localBelongsToAccount = true;
      persistLocal();
      await writeCloudList(token, state, profileData);
    }
    applyTheme();
    renderList();
    setSyncStatus('synced');
    if (!quiet) accountMsg('Lista e historial sincronizados con tu cuenta.', 'ok');
    return true;
  })();
  try { return await syncPromise; }
  catch (error) {
    setSyncStatus('error');
    if (!quiet) accountMsg('La sesión está activa, pero no se pudo sincronizar: ' + String(error.message || error), 'err');
    throw error;
  } finally {
    syncPromise = null;
  }
};
// delay mayor tras un borrado: deja la ventana de "Deshacer" antes de que el borrado llegue a la nube.
const scheduleCloudSync = function (delay) {
  if (!session || activeUserId === 'guest') return;
  clearTimeout(syncTimer);
  syncTimer = setTimeout(function () {
    syncWithCloud(true).catch(function () {});
  }, delay || 750);
};
const UNDO_WINDOW = 8000;
// Restaura productos borrados con id nuevo: si el borrado ya se sincronizó, el id viejo queda marcado como eliminado.
const restoreItems = function (items) {
  const now = Date.now();
  items.forEach(function (item) { state.items.push(Object.assign({}, item, { id: 'item-' + makeId(), updatedAt: now })); });
};
const validateEmail = function (value) {
  const email = String(value || '').trim();
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u.test(email) ? '' : 'Ingresá un correo válido.';
};
const authError = function (error, mode) {
  const raw = String(error && (error.message || error.error_description) || error || '').toLowerCase();
  if (/invalid login credentials|invalid_grant/.test(raw)) return 'Correo o contraseña incorrectos.';
  if (/already registered|user already exists|email_exists/.test(raw)) return 'Ese correo ya tiene una cuenta. Iniciá sesión.';
  if (/email not confirmed|email_not_confirmed/.test(raw)) return 'Primero confirmá tu correo desde el enlace que te enviamos.';
  if (/weak_password|password.*(weak|short|characters)/.test(raw)) return 'Usá una contraseña de al menos 8 caracteres, con letras y números.';
  if (/rate limit|too many requests|429/.test(raw)) return 'Demasiados intentos. Esperá un momento y probá de nuevo.';
  if (/captcha/.test(raw)) return 'No se pudo validar el CAPTCHA. Intentá nuevamente.';
  if (/fetch|network|load failed/.test(raw)) return 'No se pudo conectar. Revisá tu conexión.';
  return mode === 'signup' ? 'No se pudo crear la cuenta. Revisá los datos.' : 'No se pudo iniciar sesión. Revisá los datos.';
};
const accountMsg = function (text, type) {
  const element = $('accountMessage');
  element.textContent = text;
  element.className = 'form-message' + (type ? ' msg ' + type : '');
  element.setAttribute('role', type === 'err' ? 'alert' : 'status');
};
// Botón ojo para inputs [data-eye]
const EYE_ICONS = '<svg class="eye-on" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"></path><circle cx="12" cy="12" r="3"></circle></svg><svg class="eye-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3l18 18M10.6 5.6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3 3.8M6.6 6.6A16.7 16.7 0 0 0 2.5 12s3.5 6.5 9.5 6.5a9 9 0 0 0 4.3-1.1M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg>';
document.querySelectorAll('input[data-eye]').forEach(function (input) {
  const wrap = document.createElement('span'); wrap.className = 'pw-field';
  input.parentNode.insertBefore(wrap, input); wrap.appendChild(input);
  const button = document.createElement('button');
  button.type = 'button'; button.className = 'eye-button'; button.innerHTML = EYE_ICONS;
  button.setAttribute('aria-pressed', 'false'); button.setAttribute('aria-label', 'Mostrar contraseña');
  button.addEventListener('click', function () {
    const show = input.type === 'password';
    input.type = show ? 'text' : 'password';
    button.setAttribute('aria-pressed', String(show));
    button.setAttribute('aria-label', show ? 'Ocultar contraseña' : 'Mostrar contraseña');
    input.focus({ preventScroll: true });
  });
  wrap.appendChild(button);
});
// Cambiar contraseña con la sesión activa
const passRules = function () {
  const pass = $('newPassword').value, again = $('newPassword2').value;
  const ok = { len: pass.length >= 8, letter: /[A-Za-zÀ-ÿ]/.test(pass), digit: /\d/.test(pass), same: !!pass && pass === again };
  document.querySelectorAll('#passRules [data-rule]').forEach(function (li) { li.classList.toggle('ok', ok[li.dataset.rule]); });
  return ok;
};
const passMsg = function (text, type) {
  $('passMessage').textContent = text; $('passMessage').className = 'msg ' + (type || 'err'); $('passMessage').hidden = !text;
};
['newPassword', 'newPassword2'].forEach(function (id) { $(id).addEventListener('input', function () { passRules(); passMsg(''); }); });
$('passForm').addEventListener('submit', async function (event) {
  event.preventDefault();
  const ok = passRules();
  if (!ok.len || !ok.letter || !ok.digit) { passMsg('Te falta: ' + [!ok.len && '8 caracteres', !ok.letter && 'una letra', !ok.digit && 'un número'].filter(Boolean).join(', ') + '.'); $('newPassword').focus(); return; }
  if (!ok.same) { passMsg('Las dos contraseñas no coinciden.'); $('newPassword2').focus(); return; }
  const button = $('savePassword');
  button.disabled = true; button.textContent = 'Guardando…';
  try {
    const token = await getAccessToken();
    if (!token) throw new Error('Sin sesión');
    await supabaseRequest('/auth/v1/user', { method: 'PUT', body: JSON.stringify({ password: $('newPassword').value }) }, token);
    $('newPassword').value = ''; $('newPassword2').value = ''; passRules();
    passMsg('Contraseña cambiada. Usala también en el Panel.', 'ok');
    showToast('Contraseña cambiada');
  } catch (error) {
    const raw = String(error.message || error).toLowerCase();
    passMsg(/same_password|different/.test(raw) ? 'Es la misma que ya tenías. Elegí otra.' : /weak|short/.test(raw) ? 'La contraseña es muy débil.' : /fetch|network|load failed/.test(raw) ? 'No hay conexión. Probá de nuevo.' : 'No se pudo cambiar. Volvé a entrar y probá de nuevo.');
  } finally { button.disabled = false; button.textContent = 'Guardar contraseña'; }
});
const renderAccount = function () {
  const logged = !!session;
  if (logged && /^Sin sesión/.test($('accountMessage').textContent)) accountMsg('', '');
  $('loginPanel').hidden = logged;
  $('loggedPanel').hidden = !logged;
  $('loggedEmail').textContent = session ? session.email || 'Cuenta activa' : '';
  $('accountState').textContent = logged ? 'Conectada' : 'Local';
  $('accountState').classList.toggle('online', logged);
  if (logged) setSyncStatus('account');
  else setSyncStatus('local');
};
const authenticate = async function (mode) {
  const email = $('loginEmail').value.trim().toLowerCase();
  const password = $('loginPassword').value;
  const invalid = validateEmail(email);
  if (invalid) { accountMsg(invalid, 'err'); $('loginEmail').focus(); return; }
  if (!password || password.length < 6) { accountMsg('Ingresá una contraseña de al menos 6 caracteres.', 'err'); $('loginPassword').focus(); return; }
  if (mode === 'signup' && (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password))) {
    accountMsg('Para crear la cuenta, usá al menos 8 caracteres, con letras y números.', 'err');
    return;
  }
  const buttons = Array.from($('loginForm').querySelectorAll('button'));
  buttons.forEach(function (button) { button.disabled = true; });
  accountMsg(mode === 'signup' ? 'Creando cuenta…' : 'Iniciando sesión…', 'info');
  try {
    const path = mode === 'signup'
      ? '/auth/v1/signup?redirect_to=' + encodeURIComponent(AUTH_REDIRECT)
      : '/auth/v1/token?grant_type=password';
    const result = await supabaseRequest(path, {
      method: 'POST',
      body: JSON.stringify({ email: email, password: password })
    });
    if (mode === 'signup' && !result.access_token) {
      accountMsg('Cuenta creada. Confirmá el enlace que llegó a tu correo y luego iniciá sesión.', 'ok');
      return;
    }
    persistSession(result);
    if (!session.userId) {
      const user = await supabaseRequest('/auth/v1/user', {}, session.token);
      persistSession(Object.assign({}, result, { user: user }));
    }
    switchUser(session.userId);
    renderAccount();
    await syncWithCloud(false);
    $('loginPassword').value = '';
    accountMsg('Sesión iniciada. Tu lista está sincronizada.', 'ok');
    showToast('Cuenta conectada');
  } catch (error) {
    accountMsg(authError(error, mode), 'err');
  } finally {
    buttons.forEach(function (button) { button.disabled = false; });
    renderAccount();
  }
};
$('loginForm').addEventListener('submit', function (event) {
  event.preventDefault();
  authenticate('login');
});
$('signupButton').addEventListener('click', function () { authenticate('signup'); });
$('forgotButton').addEventListener('click', async function () {
  const email = $('loginEmail').value.trim().toLowerCase();
  const invalid = validateEmail(email);
  if (invalid) { accountMsg(invalid, 'err'); $('loginEmail').focus(); return; }
  try {
    storage.set('yx.authFrom', 'compra');
    await supabaseRequest('/auth/v1/recover?redirect_to=' + encodeURIComponent(AUTH_REDIRECT), {
      method: 'POST',
      body: JSON.stringify({ email: email })
    });
    accountMsg('Te mandamos un enlace a ' + email + '. Abrilo para elegir la contraseña nueva (mirá también en spam).', 'ok');
  } catch (error) {
    accountMsg(authError(error, 'recovery'), 'err');
  }
});
$('logoutButton').addEventListener('click', function () {
  session = null;
  storage.set('panel.sess', null);
  switchUser('guest');
  renderAccount();
  accountMsg('Sesión cerrada. La lista local de este navegador sigue disponible.', 'info');
  showToast('Sesión cerrada');
});
$('syncButton').addEventListener('click', function () {
  syncWithCloud(false).catch(function () {});
});
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'visible' && session) syncWithCloud(true).catch(function () {});
});
window.addEventListener('online', function () {
  if (session) syncWithCloud(true).catch(function () {});
});
window.setInterval(function () {
  if (document.visibilityState === 'visible' && session) syncWithCloud(true).catch(function () {});
}, 45000);

/* ---------------------------------------------------------
   Pedidos: compras hechas, por local y categoría
   --------------------------------------------------------- */
const ORDER_SITES = [
  [/shoppingchina\.com\.py/i, 'Shopping China'], [/tiendanaranja\.com\.py/i, 'Tienda Naranja'], [/nissei\.com/i, 'Nissei'],
  [/biggie\.com\.py/i, 'Biggie'], [/stock\.com\.py/i, 'Stock'], [/superseis\.com\.py/i, 'Superseis'], [/tupi\.com\.py/i, 'Tupi'],
  [/gonzalezgimenez/i, 'González Giménez'], [/bristol\.com\.py/i, 'Bristol'], [/casarica\.com\.py/i, 'Casa Rica'],
  [/salemma\.com\.py/i, 'Salemma'], [/unicentro/i, 'Unicentro'], [/mercadolibre/i, 'Mercado Libre'], [/amazon\./i, 'Amazon']
];
const ORDER_CATEGORIES = ['Supermercado', 'Electrónica', 'Hogar', 'Ropa y calzado', 'Salud y belleza', 'Mascotas', 'Regalos'];
const orderStoreFromUrl = function (url) { const hit = ORDER_SITES.find(function (site) { return site[0].test(url); }); return hit ? hit[1] : ''; };
const orderNumberFromUrl = function (url) {
  const match = String(url).match(/order_id\/(\d+)/i) || String(url).match(/(?:order|orders|pedido|pedidos|view)[\/=#-](?:id[\/=])?(\d{3,})/i);
  return match ? match[1] : '';
};
// "2x Yerba 1 kg 23500" → {qty: 2, name: 'Yerba 1 kg', price: 23500}. El precio es el último número de 4+ cifras (o con puntos de miles).
const parseOrderLine = function (line) {
  let text = String(line || '').trim(), qty = 1, price = 0;
  if (!text) return null;
  const qtyMatch = text.match(/^(\d+(?:[.,]\d+)?)\s*[x×]\s+/i);
  if (qtyMatch) { qty = Number(qtyMatch[1].replace(',', '.')) || 1; text = text.slice(qtyMatch[0].length); }
  const priceMatch = text.match(/[\s:;|-]+(?:₲|gs\.?|g\.)?\s*(\d{1,3}(?:\.\d{3})+|\d{4,})\s*(?:₲|gs\.?)?$/i);
  if (priceMatch) { price = Number(priceMatch[1].replace(/\./g, '')) || 0; text = text.slice(0, priceMatch.index).trim(); }
  return text ? { name: text, price: price, qty: qty } : null;
};
const orderLineText = function (item) {
  return (item.qty && item.qty !== 1 ? item.qty + 'x ' : '') + item.name + (item.price ? ' ' + Math.round(item.price) : '');
};
const isCancelled = function (order) { return /cancel|anulad|rechaz/i.test(order.status || ''); };
const orderItemsTotal = function (items) { return items.reduce(function (sum, item) { return sum + (Number(item.price) || 0) * (Number(item.qty) || 1); }, 0); };
const formatOrderDate = function (date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return date || 'Sin fecha';
  return new Date(date + 'T12:00:00').toLocaleDateString('es-PY', { day: 'numeric', month: 'short', year: 'numeric' });
};
const orderCategories = function () {
  return Array.from(new Set(ORDER_CATEGORIES.concat(state.groups.map(shortGroup), state.orders.map(function (order) { return order.category; })).filter(Boolean)));
};
let orderCategory = '';
let editingOrderId = '';
let orderDiscountExtra = {};
const panelSearchUrl = function (name) { return APP_PANEL + '?q=' + encodeURIComponent(name) + '#compras'; };
const ORDER_ICON_EDIT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 5 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16l-1 4z"></path></svg>';
const ORDER_ICON_DELETE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"></path></svg>';
renderOrders = function () {
  const list = $('ordersList'); if (!list) return;
  const query = normalize($('orderSearch').value), storeFilter = $('orderStore').value, sort = $('orderSort').value;
  const stores = Array.from(new Set(state.orders.map(function (order) { return order.store; }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'es'); });
  $('orderStore').innerHTML = '<option value="">Todos</option>' + stores.map(function (store) { return '<option' + (store === storeFilter ? ' selected' : '') + '>' + escapeHTML(store) + '</option>'; }).join('');
  if (storeFilter && stores.indexOf(storeFilter) === -1) $('orderStore').value = '';
  syncPicker('orderStore');
  const base = state.orders.filter(function (order) {
    if ($('orderStore').value && order.store !== $('orderStore').value) return false;
    return !query || normalize([order.store, order.number, order.category, order.items.map(function (item) { return item.name; }).join(' ')].join(' ')).includes(query);
  });
  const usedCategories = Array.from(new Set(state.orders.map(function (order) { return order.category || 'Sin categoría'; }))).sort(function (a, b) { return a.localeCompare(b, 'es'); });
  if (orderCategory && usedCategories.indexOf(orderCategory) === -1) orderCategory = '';
  $('orderCats').innerHTML = state.orders.length ? ['' ].concat(usedCategories).map(function (category) {
    const count = category ? base.filter(function (order) { return (order.category || 'Sin categoría') === category; }).length : base.length;
    return '<button class="filter-chip' + (category === orderCategory ? ' active' : '') + '" type="button" data-order-cat="' + escapeHTML(category) + '" aria-pressed="' + String(category === orderCategory) + '">' + escapeHTML(category || 'Todas') + ' <span class="chip-count">' + count + '</span></button>';
  }).join('') : '';
  const shown = base.filter(function (order) { return !orderCategory || (order.category || 'Sin categoría') === orderCategory; }).sort(function (a, b) {
    const cancelled = (isCancelled(a) ? 1 : 0) - (isCancelled(b) ? 1 : 0);
    if (cancelled) return cancelled;
    if (sort === 'old') return a.date.localeCompare(b.date);
    if (sort === 'total') return b.total - a.total;
    if (sort === 'store') return a.store.localeCompare(b.store, 'es') || b.date.localeCompare(a.date);
    return b.date.localeCompare(a.date) || b.updatedAt - a.updatedAt;
  });
  const paid = shown.filter(function (order) { return !isCancelled(order); });
  const spent = paid.reduce(function (sum, order) { return sum + order.total; }, 0);
  $('ordersSummary').innerHTML = state.orders.length
    ? '<div><span>Gastado</span><strong title="' + escapeHTML(formatMoney(spent)) + '">' + escapeHTML(spent >= 1e7 ? '₲ ' + (spent / 1e6).toLocaleString('es-PY', { maximumFractionDigits: 1 }) + ' M' : formatMoney(spent)) + '</strong></div><div><span>Pedidos</span><strong>' + paid.length + (paid.length !== shown.length ? '<small> +' + (shown.length - paid.length) + ' cancel.</small>' : '') + '</strong></div><div><span>Promedio</span><strong>' + escapeHTML(formatMoney(paid.length ? spent / paid.length : 0)) + '</strong></div>'
    : '';
  $('ordersSummary').hidden = !state.orders.length;
  $('orderCats').hidden = !state.orders.length;
  $('ordersList').previousElementSibling.hidden = !state.orders.length;
  if (!state.orders.length) {
    list.innerHTML = '<div class="empty-state orders-empty"><strong>Sin pedidos todavía</strong>Guardá cada compra con su local, fecha, n.º y enlace. Desde la calculadora, “Guardar pedido” la carga sola.</div>';
    return;
  }
  list.innerHTML = shown.length ? shown.map(function (order) {
    const items = order.items.length ? '<details class="order-items"><summary>' + countLabel(order.items.length, 'producto', 'productos') + '</summary><ul>' + order.items.map(function (item) {
      return '<li><span class="order-item-name">' + (item.qty !== 1 ? '<b>' + escapeHTML(String(item.qty)) + '×</b> ' : '') + escapeHTML(item.name) + '</span>' +
        (item.price ? '<span class="order-item-price">' + escapeHTML(formatMoney(item.price)) + '</span>' : '<span></span>') +
        '<a class="order-compare" href="' + escapeHTML(panelSearchUrl(item.name)) + '" target="_blank" rel="noopener" title="Comparar precio hoy en el Panel" aria-label="Comparar precio de ' + escapeHTML(item.name) + '">Hoy ↗</a></li>';
    }).join('') + '</ul></details>' : '';
    return '<article class="order-card' + (isCancelled(order) ? ' is-cancelled' : '') + '" data-order-id="' + escapeHTML(order.id) + '">' +
      '<div class="order-top"><strong class="order-store">' + escapeHTML(order.store || 'Sin local') + '</strong><span class="order-total">' + escapeHTML(formatMoney(order.total)) + '</span></div>' +
      '<div class="order-meta"><time datetime="' + escapeHTML(order.date) + '">' + escapeHTML(formatOrderDate(order.date)) + '</time>' + (order.number ? '<span>#' + escapeHTML(order.number) + '</span>' : '') + (order.category ? '<span class="order-cat">' + escapeHTML(order.category) + '</span>' : '') + (isCancelled(order) ? '<span class="order-status">' + escapeHTML(order.status) + '</span>' : '') + '</div>' +
      (order.refund || order.discountPercent ? '<div class="order-discount">' +
        '<span>Reintegro <b>' + escapeHTML(formatMoney(order.refund)) + '</b>' + escapeHTML((order.discountPercent ? ' · ' + formatNumber(order.discountPercent) + '%' : '') + (order.discountLabel ? ' · ' + order.discountLabel : '') + (order.cap ? ' · tope ' + (order.capMode === 'compra' ? 'compra ' : '') + formatMoney(order.cap) : '')) + '</span>' +
        '<span>Neto <b>' + escapeHTML(formatMoney(Math.max(0, order.total - order.refund))) + '</b></span></div>' : '') +
      items +
      '<div class="order-actions">' + (order.url ? '<a class="cross-link" href="' + escapeHTML(order.url) + '" target="_blank" rel="noopener">Ver pedido ↗</a>' : '<span></span>') +
      '<span class="order-buttons"><button class="icon-action" type="button" data-edit-order="' + escapeHTML(order.id) + '" aria-label="Editar pedido" title="Editar">' + ORDER_ICON_EDIT + '</button>' +
      '<button class="icon-action danger-action" type="button" data-delete-order="' + escapeHTML(order.id) + '" aria-label="Eliminar pedido" title="Eliminar">' + ORDER_ICON_DELETE + '</button></span></div></article>';
  }).join('') : '<div class="empty-state">Ningún pedido coincide.</div>';
};
const openOrderDialog = function (order) {
  editingOrderId = order && order.id || '';
  $('orderDialogTitle').textContent = editingOrderId ? 'Editar pedido' : 'Nuevo pedido';
  $('orderUrl').value = order && order.url || '';
  $('orderStoreInput').value = order && order.store || '';
  $('orderDate').value = order && order.date || localDate();
  $('orderNumber').value = order && order.number || '';
  $('orderCategory').value = order && order.category || '';
  $('orderItems').value = order && order.items ? order.items.map(orderLineText).join('\n') : '';
  $('orderTotal').value = order && order.total ? moneyText(order.total) : '';
  $('orderDiscountPercent').value = order && order.discountPercent ? String(order.discountPercent) : '';
  $('orderRefund').value = order && order.refund ? moneyText(order.refund) : '';
  orderDiscountExtra = { discountLabel: order && order.discountLabel || '', cap: order && order.cap || 0, capMode: order && order.capMode || '' };
  $('orderDiscountNote').hidden = !(orderDiscountExtra.discountLabel || orderDiscountExtra.cap);
  $('orderDiscountNote').textContent = [orderDiscountExtra.discountLabel, orderDiscountExtra.cap ? 'Tope de ' + (orderDiscountExtra.capMode === 'compra' ? 'compra' : 'reintegro') + ' ' + formatMoney(orderDiscountExtra.cap) : ''].filter(Boolean).join(' · ');
  $('orderStoreOptions').innerHTML = Array.from(new Set(ORDER_SITES.map(function (site) { return site[1]; }).concat(state.orders.map(function (entry) { return entry.store; }), state.priceHistory.map(function (entry) { return entry.supermarket; })).filter(Boolean))).map(function (store) { return '<option value="' + escapeHTML(store) + '"></option>'; }).join('');
  $('orderCategoryOptions').innerHTML = orderCategories().map(function (category) { return '<option value="' + escapeHTML(category) + '"></option>'; }).join('');
  updateOrderHint();
  $('orderDialog').showModal();
  setTimeout(function () { (editingOrderId || order ? $('orderStoreInput') : $('orderUrl')).focus(); }, 30);
};
const updateOrderHint = function () {
  const items = $('orderItems').value.split('\n').map(parseOrderLine).filter(Boolean);
  const sum = orderItemsTotal(items);
  $('orderTotal').placeholder = sum ? moneyText(sum) : 'Suma de los productos';
  $('orderHint').textContent = items.length ? countLabel(items.length, 'producto', 'productos') + (sum ? ' · suman ' + formatMoney(sum) : '') : '';
};
$('orderItems').addEventListener('input', updateOrderHint);
$('orderUrl').addEventListener('input', function () {
  const url = this.value.trim();
  const store = orderStoreFromUrl(url), number = orderNumberFromUrl(url);
  if (store && !$('orderStoreInput').value) $('orderStoreInput').value = store;
  if (number && !$('orderNumber').value) $('orderNumber').value = number;
});
const closeOrderDialog = function () { editingOrderId = ''; $('orderDialog').close(); };
$('orderClose').addEventListener('click', closeOrderDialog);
$('orderCancel').addEventListener('click', closeOrderDialog);
$('orderForm').addEventListener('submit', function (event) {
  event.preventDefault();
  const store = $('orderStoreInput').value.trim(), date = $('orderDate').value, url = $('orderUrl').value.trim();
  if (!store) { $('orderHint').textContent = 'Falta el local.'; $('orderStoreInput').focus(); return; }
  if (!date) { $('orderHint').textContent = 'Falta la fecha.'; $('orderDate').focus(); return; }
  if (url && !/^https?:\/\//i.test(url)) { $('orderHint').textContent = 'El enlace tiene que empezar con https://'; $('orderUrl').focus(); return; }
  const before = state.orders.find(function (entry) { return entry.id === editingOrderId; });
  const items = $('orderItems').value.split('\n').map(parseOrderLine).filter(Boolean).map(function (item) {
    const old = before && before.items.find(function (entry) { return normalize(entry.name) === normalize(item.name); });
    return old && old.refund ? Object.assign(item, { refund: old.refund }) : item;
  });
  const order = {
    id: editingOrderId || makeId(), store: store, date: date, number: $('orderNumber').value.trim(), category: $('orderCategory').value.trim(), url: url,
    total: parseAmount($('orderTotal').value) || orderItemsTotal(items), items: items, updatedAt: Date.now()
  };
  order.discountPercent = Math.max(0, Math.min(100, parseAmount($('orderDiscountPercent').value)));
  order.refund = parseAmount($('orderRefund').value) || (order.discountPercent ? Math.round(order.total * order.discountPercent / 100) : 0);
  Object.assign(order, orderDiscountExtra);
  const index = state.orders.findIndex(function (entry) { return entry.id === order.id; });
  if (index === -1) state.orders.push(order); else state.orders[index] = Object.assign({}, state.orders[index], order);
  const wasEditing = !!editingOrderId;
  closeOrderDialog();
  touchState();
  showToast(wasEditing ? 'Pedido actualizado' : 'Pedido guardado');
});
$('addOrder').addEventListener('click', function () { openOrderDialog(null); });
// Importar pedidos: {"orders":[...]} (o un respaldo completo). Se fusionan por id; lo importado reemplaza.
$('importOrders').addEventListener('click', function () { $('importOrdersFile').click(); });
$('importOrdersFile').addEventListener('change', async function () {
  const file = this.files && this.files[0];
  if (!file) return;
  try {
    if (file.size > 10 * 1024 * 1024) throw new Error('El archivo supera los 10 MB.');
    const text = await file.text();
    const start = text.indexOf('{');
    const parsed = JSON.parse(start > 0 ? text.slice(start, text.lastIndexOf('}') + 1) : text);
    const source = parsed.shoppingList || parsed;
    const incoming = normalizeOrders(Array.isArray(source) ? source : source.orders).filter(function (order) { return order.store || order.items.length; });
    if (!incoming.length) throw new Error('No encontré pedidos en el archivo.');
    const now = Date.now(), known = new Set(state.orders.map(function (order) { return order.id; }));
    incoming.forEach(function (order) { order.updatedAt = now; });
    const ids = new Set(incoming.map(function (order) { return order.id; }));
    state.deletedOrderIds = state.deletedOrderIds.filter(function (id) { return !ids.has(id); });
    state.orders = mergeOrders(state.orders, incoming, state.deletedOrderIds);
    const added = incoming.filter(function (order) { return !known.has(order.id); }).length;
    touchState();
    showToast(added + ' nuevos · ' + (incoming.length - added) + ' actualizados');
  } catch (error) {
    showToast('No se pudo importar: ' + String(error.message || error));
  } finally {
    this.value = '';
  }
});
$('orderSearch').addEventListener('input', renderOrders);
$('orderStore').addEventListener('change', renderOrders);
$('orderSort').addEventListener('change', renderOrders);
$('orderCats').addEventListener('click', function (event) {
  const chip = event.target.closest('[data-order-cat]');
  if (!chip) return;
  orderCategory = chip.dataset.orderCat;
  renderOrders();
});
$('ordersList').addEventListener('click', async function (event) {
  const edit = event.target.closest('[data-edit-order]');
  if (edit) { openOrderDialog(state.orders.find(function (order) { return order.id === edit.dataset.editOrder; })); return; }
  const remove = event.target.closest('[data-delete-order]');
  if (!remove) return;
  const order = state.orders.find(function (entry) { return entry.id === remove.dataset.deleteOrder; });
  if (!order) return;
  const confirmed = await askConfirmation({ title: 'Eliminar pedido', message: 'Se eliminará el pedido de ' + (order.store || 'este local') + ' del ' + formatOrderDate(order.date) + '.', confirmText: 'Eliminar', danger: true });
  if (!confirmed) return;
  state.orders = state.orders.filter(function (entry) { return entry.id !== order.id; });
  state.deletedOrderIds = Array.from(new Set(state.deletedOrderIds.concat([order.id])));
  touchState();
  showToast('Pedido eliminado');
});
// "Guardar pedido": suma el carrito a la tanda del día (mismo local) y abre el pedido para completar n.º, enlace o categoría.
$('calcToOrder').addEventListener('click', function () {
  if (!state.calculatorLines.length) { showToast('No hay productos para guardar'); return; }
  const chosen = currentDiscountForSaving();
  const store = chosen.promo ? promotionStore(chosen.promo) : $('storeSelect').value.trim();
  const result = saveCartAsOrder(chosen, store, localDate(), getCartTotal(), chosen.result ? chosen.result.saving || 0 : 0);
  touchState();
  openOrderDialog(result.order);
  $('orderHint').textContent = result.created ? 'Pedido nuevo. Completá lo que falte.' : 'Se sumó al pedido de hoy en ' + (store || 'este local') + '.';
});

/* ---------------------------------------------------------
   Inicio
   --------------------------------------------------------- */
state = applyDefaultCatalogMigration(state);
persistLocal();
applyTheme();
renderList();
$('discountCompare').open = false;
$('keypadPanel').open = true;
renderAccount();
if (session && session.userId && activeUserId !== String(session.userId)) switchUser(session.userId);
if (session) {
  syncWithCloud(true).catch(function () {});
}
loadPromotions();
// Llegada desde otra app: ?producto=&precio=&cant=&lugar= abre la calculadora con eso cargado.
(function () {
  const params = new URLSearchParams(location.search);
  const product = (params.get('producto') || '').trim().slice(0, 160), place = (params.get('lugar') || '').trim().slice(0, 80);
  if (location.hash === '#perfil') { history.replaceState(null, '', location.pathname); refreshCrossLinks(); setView('profile'); return; }
  if (location.hash === '#pedidos') {
    const search = (params.get('buscar') || '').trim().slice(0, 120);
    history.replaceState(null, '', location.pathname);
    if (search) $('orderSearch').value = search;
    refreshCrossLinks(); renderOrders(); setView('orders');
    return;
  }
  if (!product && !place && location.hash !== '#calculadora') { refreshCrossLinks(); return; }
  history.replaceState(null, '', location.pathname);
  if (place) { $('storeSelect').value = place; refreshStoreSearch(); }
  if (product) {
    selectedItemId = '';
    $('calcProductName').value = product;
    $('calcProductGroup').textContent = 'Libre'; $('calcProductGroup').hidden = false;
    $('calcUnitPrice').value = moneyText(parseAmount(params.get('precio') || ''));
    $('calcQuantity').value = String(Number(params.get('cant')) > 0 ? Number(params.get('cant')) : 1);
    $('addCalcItem').textContent = 'Agregar';
  }
  refreshCrossLinks();
  calcFocusAdd = !!product;
  setView('calculator');
  if (calcFocusAdd) scrollToCalculator();
  if (product) showToast('Revisá el precio y tocá Agregar');
}());
document.addEventListener('keydown', function (event) {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const target = event.target;
    if (target && /INPUT|TEXTAREA|SELECT/.test(target.tagName)) return;
    event.preventDefault();
    $('searchInput').focus();
  }
  if (event.key === 'Escape' && !$('calculatorView').hidden) setView('list');
});
// En el navegador de Android: ofrecer abrir la app instalada (si no está, el intent lleva a descargarla).
(function () {
  const inApp = /; wv\)/.test(navigator.userAgent) || !!window.Capacitor;
  if (inApp || !/android/i.test(navigator.userAgent) || storage.get('compra.appBanner', '') === 'no') return;
  const fallback = 'https://github.com/yosoymitxel/calculadora-para-descuentos/releases/latest';
  $('appBannerOpen').href = 'intent:#Intent;action=android.intent.action.MAIN;category=android.intent.category.LAUNCHER;package=py.yosoymitxel.compra;S.browser_fallback_url=' + encodeURIComponent(fallback) + ';end';
  $('appBanner').hidden = false;
  $('appBannerClose').addEventListener('click', function () { storage.set('compra.appBanner', 'no'); $('appBanner').hidden = true; });
}());
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(function () {});
// Dentro del APK (la WebView pone "; wv)" en el user agent) la tarjeta solo aparece si hay una versión más nueva.
// El workflow escribe el número de compilación en data-build; los releases se llaman v1.0.<n>.
const checkApkUpdate = async function () {
  const card = $('apkCard'), build = Number(card.dataset.build) || 0;
  card.hidden = true;
  if (!build || !navigator.onLine) return;
  try {
    const response = await fetch('https://api.github.com/repos/yosoymitxel/calculadora-para-descuentos/releases/latest', { cache: 'no-store' });
    if (!response.ok) return;
    const latest = Number(String((await response.json()).tag_name || '').split('.').pop()) || 0;
    if (latest <= build) return;
    $('apkTitle').textContent = 'Actualización disponible';
    $('apkCopy').textContent = 'Hay una versión nueva (1.0.' + latest + '; tenés la 1.0.' + build + '). Descargala y abrila para instalarla encima: tus listas se conservan.';
    $('apkLink').textContent = 'Actualizar app';
    $('apkLink').removeAttribute('target');
    card.hidden = false;
    showToast('Hay una versión nueva de la app');
  } catch (error) { /* sin conexión: se vuelve a mirar al abrir */ }
};
if (/; wv\)/.test(navigator.userAgent)) checkApkUpdate();
