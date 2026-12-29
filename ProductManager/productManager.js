const searchInput = document.querySelector('.search-input');
const countText = document.querySelector('.count-text');
const newButton = document.querySelector('.new-button');
const exportButton = document.querySelector('.export-button');
const emptyMessage = document.querySelector('.empty-message');
const tableContainer = document.querySelector('.table-container');
const tableBody = document.querySelector('.products-body');
const noResults = document.querySelector('.no-results');
const sortHeaders = document.querySelectorAll('th.sortable');
const toast = document.querySelector('.toast');

const newDialog = document.querySelector('.new-dialog');
const newForm = document.querySelector('.new-form');
const newName = document.querySelector('.new-name');
const newType = document.querySelector('.new-type');
const newPrice = document.querySelector('.new-price');
const newPriority = document.querySelector('.new-priority');
const newOptions = document.querySelector('.new-options');
const newError = document.querySelector('.form-error');
const deleteDialog = document.querySelector('.delete-dialog');
const deleteMessage = document.querySelector('.delete-message');

const VARIABLE_PRICE = 2;

let products = [];
let sortKey = null;
let sortAscending = true;
let toastTimer;

const normalize = text => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const sameName = (a, b) => a.toLowerCase() === b.toLowerCase();
const parseOptions = text => [...new Set(text.split(',').map(option => option.trim()).filter(Boolean))];
const parseCount = text => /^\d+$/.test(String(text).trim()) ? Number(text) : null;

const showToast = (message, isError = false) => {
    toast.textContent = message;
    toast.classList.toggle('error', isError);
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.hidden = true, isError ? 3500 : 1400);
};

const loadProducts = () => {
    const data = DataSaver.getProductsData();
    products = data ?? [];
    return data !== null;
};

const typeOptions = currentType => {
    const types = [[0, 'Normal'], [VARIABLE_PRICE, 'Precio variable']];
    if(!types.some(([value]) => value === currentType))
        types.push([currentType, `Tipo ${currentType}`]);
    return types;
};

const createRow = product => {
    const row = document.createElement('tr');
    row.dataset.name = product.name;

    const nameInput = document.createElement('input');
    nameInput.className = 'name-input';
    nameInput.type = 'text';
    nameInput.value = product.name;

    const priceInput = document.createElement('input');
    priceInput.className = 'price-input';
    priceInput.type = 'number';
    priceInput.min = 0;
    priceInput.step = 50;
    priceInput.value = product.price;
    priceInput.disabled = product.type === VARIABLE_PRICE;

    const typeSelect = document.createElement('select');
    typeSelect.className = 'type-select';
    typeOptions(product.type).forEach(([value, label]) => {
        const option = new Option(label, value);
        option.selected = value === product.type;
        typeSelect.add(option);
    });

    const priorityInput = document.createElement('input');
    priorityInput.className = 'priority-input';
    priorityInput.type = 'number';
    priorityInput.min = 0;
    priorityInput.step = 1;
    priorityInput.value = product.priority;

    const optionsInput = document.createElement('input');
    optionsInput.className = 'options-input';
    optionsInput.type = 'text';
    optionsInput.value = product.options.join(', ');

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-row';
    deleteButton.type = 'button';
    deleteButton.title = 'Eliminar producto';
    deleteButton.textContent = '✕';

    [nameInput, priceInput, typeSelect, priorityInput, optionsInput, deleteButton].forEach(element => {
        const cell = document.createElement('td');
        cell.append(element);
        row.append(cell);
    });

    nameInput.addEventListener('change', () => commitEdit(row, 'name'));
    priceInput.addEventListener('change', () => commitEdit(row, 'price'));
    typeSelect.addEventListener('change', () => commitEdit(row, 'type'));
    priorityInput.addEventListener('change', () => commitEdit(row, 'priority'));
    optionsInput.addEventListener('change', () => commitEdit(row, 'options'));
    deleteButton.addEventListener('click', () => askDelete(row));
    row.querySelectorAll('input').forEach(input => input.addEventListener('keydown', e => {
        if(e.key === 'Enter') input.blur();
    }));

    row.search = normalize([product.name, ...product.options].join(' '));
    return row;
};

const sortedProducts = () => {
    const list = [...products];
    if(sortKey === null) return list;

    const direction = sortAscending ? 1 : -1;
    return list.sort((a, b) => sortKey === 'name'
        ? direction * a.name.localeCompare(b.name, 'es')
        : direction * (a[sortKey] - b[sortKey]));
};

const render = () => {
    tableBody.replaceChildren(...sortedProducts().map(createRow));
    sortHeaders.forEach(header => {
        header.classList.toggle('asc', header.dataset.sort === sortKey && sortAscending);
        header.classList.toggle('desc', header.dataset.sort === sortKey && !sortAscending);
    });
    applyFilter();
};

const applyFilter = () => {
    const query = normalize(searchInput.value.trim());
    let visible = 0;
    for(const row of tableBody.children){
        row.hidden = query !== '' && !row.search.includes(query);
        if(!row.hidden) visible++;
    }
    noResults.hidden = visible > 0 || products.length === 0;
    countText.textContent = query === ''
        ? `${products.length} productos`
        : `${visible} de ${products.length} productos`;
};

//Every change is applied over the data that is saved right now, so edits made from the cash register are not lost
const updateProduct = (oldName, changes) => {
    const fresh = DataSaver.getProductsData() ?? [];
    const target = fresh.find(product => sameName(product.name, oldName));
    if(!target)
        return {error: 'Ese producto ya no existe. Se recargó la lista.', reload: true};

    if(changes.name !== undefined){
        if(changes.name === '')
            return {error: 'El nombre no puede estar vacío.'};
        if(fresh.some(product => product !== target && sameName(product.name, changes.name)))
            return {error: 'Ya existe un producto con ese nombre.'};
        target.name = changes.name;
        target.words = General.clearString(changes.name).split(' ');
    }
    if(changes.price !== undefined) target.price = changes.price;
    if(changes.type !== undefined) target.type = changes.type;
    if(changes.priority !== undefined) target.priority = changes.priority;
    if(changes.options !== undefined) target.options = changes.options;

    DataSaver.saveProductsData(fresh);
    if(changes.name !== undefined && !sameName(oldName, changes.name))
        moveClientExceptions(oldName, changes.name);
    products = fresh;
    return {product: target};
};

//Special prices of the clients are saved by the lowercase name of the product
const moveClientExceptions = (oldName, newName) => {
    const data = localStorage.getItem('ClientsData');
    if(!data) return;

    const clients = JSON.parse(data);
    let changed = false;
    clients.forEach(client => {
        const oldKey = oldName.toLowerCase();
        if(client.exceptions && oldKey in client.exceptions){
            client.exceptions[newName.toLowerCase()] = client.exceptions[oldKey];
            delete client.exceptions[oldKey];
            changed = true;
        }
    });
    if(changed) DataSaver.saveStringClientsData(JSON.stringify(clients));
};

const readField = (row, field) => {
    const value = {
        name: () => row.querySelector('.name-input').value.trim(),
        price: () => parseCount(row.querySelector('.price-input').value),
        type: () => Number(row.querySelector('.type-select').value),
        priority: () => parseCount(row.querySelector('.priority-input').value),
        options: () => parseOptions(row.querySelector('.options-input').value)
    }[field]();
    return value;
};

const restoreRow = row => {
    const product = products.find(p => sameName(p.name, row.dataset.name));
    if(!product) return;
    row.querySelector('.name-input').value = product.name;
    row.querySelector('.price-input').value = product.price;
    row.querySelector('.type-select').value = product.type;
    row.querySelector('.priority-input').value = product.priority;
    row.querySelector('.options-input').value = product.options.join(', ');
    row.querySelector('.price-input').disabled = product.type === VARIABLE_PRICE;
};

const commitEdit = (row, field) => {
    const value = readField(row, field);
    if((field === 'price' || field === 'priority') && value === null){
        showToast(field === 'price' ? 'El precio debe ser un número entero.' : 'La prioridad debe ser un número entero.', true);
        restoreRow(row);
        return;
    }

    const changes = {[field]: value};
    if(field === 'type' && value === VARIABLE_PRICE)
        changes.price = 0;

    const result = updateProduct(row.dataset.name, changes);
    if(result.error){
        showToast(result.error, true);
        if(result.reload){
            loadProducts();
            render();
        }else
            restoreRow(row);
        return;
    }

    const product = result.product;
    row.dataset.name = product.name;
    row.search = normalize([product.name, ...product.options].join(' '));
    row.querySelector('.name-input').value = product.name;
    row.querySelector('.price-input').value = product.price;
    row.querySelector('.price-input').disabled = product.type === VARIABLE_PRICE;
    row.querySelector('.options-input').value = product.options.join(', ');
    showToast('Guardado ✓');
    applyFilter();
};

const askDelete = row => {
    deleteMessage.textContent = `¿Eliminar "${row.dataset.name}"?`;
    deleteDialog.returnValue = '';
    deleteDialog.addEventListener('close', () => {
        if(deleteDialog.returnValue === 'delete') deleteProduct(row);
    }, {once: true});
    deleteDialog.showModal();
};

const deleteProduct = row => {
    const fresh = (DataSaver.getProductsData() ?? []).filter(product => !sameName(product.name, row.dataset.name));
    DataSaver.saveProductsData(fresh);
    products = fresh;
    row.remove();
    applyFilter();
    showToast('Producto eliminado');
};

const openNewDialog = () => {
    newForm.reset();
    newPrice.disabled = false;
    newError.hidden = true;
    newDialog.showModal();
    newName.focus();
};

const createProduct = () => {
    const name = newName.value.trim();
    const type = Number(newType.value);
    const price = type === VARIABLE_PRICE ? 0 : parseCount(newPrice.value);
    const priority = parseCount(newPriority.value);

    const fail = message => {
        newError.textContent = message;
        newError.hidden = false;
    };

    if(name === '') return fail('Escribe el nombre del producto.');
    if(price === null) return fail('El precio debe ser un número entero.');
    if(priority === null) return fail('La prioridad debe ser un número entero.');

    const fresh = DataSaver.getProductsData() ?? [];
    if(fresh.some(product => sameName(product.name, name)))
        return fail('Ya existe un producto con ese nombre.');

    fresh.push(new Product(name, price, type, parseOptions(newOptions.value), priority));
    DataSaver.saveProductsData(fresh);
    products = fresh;

    newDialog.close();
    searchInput.value = '';
    render();
    const row = [...tableBody.children].find(r => sameName(r.dataset.name, name));
    row.scrollIntoView({block: 'center'});
    row.classList.add('highlight');
    showToast('Producto creado ✓');
};

const cleanField = text => String(text).replace(/[;,\r\n]+/g, ' ').replace(/\s+/g, ' ').replace(/^#+/, '').trim();
const pad = number => String(number).padStart(2, '0');

const buildPricesText = items => {
    const now = new Date();
    const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(now.getMinutes())}:00`;
    const lines = [
        '# Los Parientes - lista de precios para el buscador del celular',
        `#updated=${stamp}`,
        'Producto;Precio;Tipo;Prioridad;Opciones'
    ];
    items.forEach(product => lines.push([
        cleanField(product.name),
        product.price,
        product.type,
        product.priority,
        product.options.map(cleanField).join(', ')
    ].join(';')));
    return lines.join('\n') + '\n';
};

const exportPrices = () => {
    const fresh = DataSaver.getProductsData();
    if(!fresh){
        showToast('No hay productos para exportar.', true);
        return;
    }

    const blob = new Blob([buildPricesText(fresh)], {type: 'text/plain;charset=utf-8'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'prices.txt';
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    showToast(`prices.txt descargado (${fresh.length} productos)`);
};

const refresh = () => {
    const hasData = loadProducts();
    emptyMessage.hidden = hasData;
    tableContainer.hidden = !hasData;
    newButton.disabled = !hasData;
    exportButton.disabled = !hasData;
    render();
};

searchInput.addEventListener('input', applyFilter);
searchInput.addEventListener('keydown', e => {
    if(e.key === 'Escape'){
        searchInput.value = '';
        applyFilter();
    }
});
newButton.addEventListener('click', openNewDialog);
exportButton.addEventListener('click', exportPrices);
document.querySelector('.new-cancel').addEventListener('click', () => newDialog.close());
newForm.addEventListener('submit', e => {
    e.preventDefault();
    createProduct();
});
newType.addEventListener('change', () => {
    newPrice.disabled = Number(newType.value) === VARIABLE_PRICE;
});
sortHeaders.forEach(header => header.addEventListener('click', () => {
    const key = header.dataset.sort;
    if(sortKey !== key){
        sortKey = key;
        sortAscending = true;
    }else if(sortAscending)
        sortAscending = false;
    else
        sortKey = null;
    render();
}));
window.addEventListener('storage', e => {
    if(e.key === 'ProductsData'){
        refresh();
        showToast('Lista actualizada desde la caja');
    }
});

refresh();
searchInput.focus();
