
        // Data Storage with sample data
        let data = {
            productos: JSON.parse(localStorage.getItem('productos')) || [
                { id: 1, nombre: "Mermelada de Fresa", categoria: "Frutas Rojas", precio: 12.50, stock: 45 },
                { id: 2, nombre: "Mermelada de Naranja", categoria: "Cítricos", precio: 11.00, stock: 32 },
                { id: 3, nombre: "Mermelada de Durazno", categoria: "Frutas Dulces", precio: 13.75, stock: 28 },
                { id: 4, nombre: "Mermelada de Mora", categoria: "Frutas Rojas", precio: 14.25, stock: 19 },
                { id: 5, nombre: "Mermelada de Mango", categoria: "Frutas Tropicales", precio: 15.00, stock: 22 }
            ],
            clientes: JSON.parse(localStorage.getItem('clientes')) || [
                { id: 1, nombre: "María González", email: "maria.gonzalez@email.com", telefono: "+52 555-0123", direccion: "Av. Reforma 123, CDMX" },
                { id: 2, nombre: "Carlos Rodríguez", email: "carlos.rodriguez@email.com", telefono: "+52 555-0456", direccion: "Calle Juárez 456, Guadalajara" },
                { id: 3, nombre: "Ana Martínez", email: "ana.martinez@email.com", telefono: "+52 555-0789", direccion: "Blvd. Insurgentes 789, Monterrey" },
                { id: 4, nombre: "Luis Hernández", email: "luis.hernandez@email.com", telefono: "+52 555-0321", direccion: "Av. Universidad 321, Puebla" }
            ],
            proveedores: JSON.parse(localStorage.getItem('proveedores')) || [
                { id: 1, nombre: "Frutas del Valle S.A.", email: "ventas@frutasdelvalle.com", telefono: "+52 555-1111", direccion: "Zona Industrial Norte, Michoacán", producto: "Fresas Orgánicas" },
                { id: 2, nombre: "Cítricos Mexicanos", email: "contacto@citricosmx.com", telefono: "+52 555-2222", direccion: "Carretera Federal 200, Veracruz", producto: "Naranjas Valencia" },
                { id: 3, nombre: "Azúcar Refinada Premium", email: "info@azucarpremium.com", telefono: "+52 555-3333", direccion: "Parque Industrial, Morelos", producto: "Azúcar Refinada" },
                { id: 4, nombre: "Envases Ecológicos", email: "pedidos@envaseseco.com", telefono: "+52 555-4444", direccion: "Zona Metropolitana, Estado de México", producto: "Frascos de Vidrio" }
            ],
            pedidos: JSON.parse(localStorage.getItem('pedidos')) || [
                { id: 1, clienteId: 1, productoId: 1, cantidad: 12, total: "150.00", estado: "Completado" },
                { id: 2, clienteId: 2, productoId: 3, cantidad: 8, total: "110.00", estado: "En Proceso" },
                { id: 3, clienteId: 3, productoId: 2, cantidad: 15, total: "165.00", estado: "Pendiente" },
                { id: 4, clienteId: 4, productoId: 5, cantidad: 6, total: "90.00", estado: "Completado" },
                { id: 5, clienteId: 1, productoId: 4, cantidad: 10, total: "142.50", estado: "En Proceso" }
            ],
            ventas: JSON.parse(localStorage.getItem('ventas')) || [
                { id: 1, pedidoId: 1, fecha: "2024-01-15", total: "150.00", direccion: "Av. Reforma 123, CDMX" },
                { id: 2, pedidoId: 4, fecha: "2024-01-18", total: "90.00", direccion: "Av. Universidad 321, Puebla" },
                { id: 3, pedidoId: 2, fecha: "2024-01-20", total: "110.00", direccion: "Calle Juárez 456, Guadalajara" }
            ],
            inventario: JSON.parse(localStorage.getItem('inventario')) || [
                { id: 1, productoId: 1, stockActual: 45, stockMinimo: 20, ultimaActualizacion: "2024-01-20" },
                { id: 2, productoId: 2, stockActual: 32, stockMinimo: 25, ultimaActualizacion: "2024-01-19" },
                { id: 3, productoId: 3, stockActual: 28, stockMinimo: 30, ultimaActualizacion: "2024-01-18" },
                { id: 4, productoId: 4, stockActual: 19, stockMinimo: 15, ultimaActualizacion: "2024-01-17" },
                { id: 5, productoId: 5, stockActual: 22, stockMinimo: 20, ultimaActualizacion: "2024-01-16" }
            ],
            recetas: JSON.parse(localStorage.getItem('recetas')) || [
                { id: 1, nombre: "Mermelada Clásica de Fresa", ingredientes: "2 kg fresas frescas, 1.5 kg azúcar, jugo de 2 limones, 1 sobre pectina", tiempo: 45, rendimiento: 8 },
                { id: 2, nombre: "Mermelada de Naranja Amarga", ingredientes: "2 kg naranjas, 1.8 kg azúcar, 500ml agua, ralladura de naranja", tiempo: 60, rendimiento: 10 },
                { id: 3, nombre: "Mermelada de Durazno Especiada", ingredientes: "2.5 kg duraznos, 1.6 kg azúcar, canela, vainilla, jugo de limón", tiempo: 50, rendimiento: 9 },
                { id: 4, nombre: "Mermelada de Mora Silvestre", ingredientes: "2 kg moras, 1.4 kg azúcar, pectina natural, jugo de limón", tiempo: 40, rendimiento: 7 }
            ]
        };

        let editingId = null;
        let currentSection = 'dashboard';

        // Navigation
        function showSection(sectionName) {
            // Hide all sections
            document.querySelectorAll('.content-section').forEach(section => {
                section.classList.remove('active');
            });
            
            // Remove active class from nav items and floating options
            document.querySelectorAll('.nav-item, .floating-option').forEach(item => {
                item.classList.remove('active');
            });
            
            // Show selected section
            document.getElementById(sectionName).classList.add('active');
            
            // Add active class to clicked nav item or floating option
            if (sectionName === 'cargar-html' || sectionName === 'configuracion') {
                // For floating menu options
                if (event && event.target) {
                    const option = event.target.closest('.floating-option');
                    if (option) {
                        option.classList.add('active');
                    }
                }
                // Hide floating menu after selection
                const menu = document.getElementById('floatingAdminMenu');
                const btn = document.getElementById('floatingAdminBtn');
                menu.classList.remove('show');
                btn.classList.remove('collapsed');
            } else {
                // For sidebar nav items
                if (event && event.target) {
                    const navItem = event.target.closest('.nav-item');
                    if (navItem) {
                        navItem.classList.add('active');
                    }
                }
            }
            
            currentSection = sectionName;
            
            // Load data for the section
            loadSectionData(sectionName);
        }

        // Floating Admin Button functionality
        function abrirArchivoHTML() {
            // Nombre de tu archivo HTML (cambia "mi-archivo" por el nombre de tu archivo)
            const nombreArchivo = "admis"; // 👈 Pon aquí el nombre de tu archivo
            
            // Construir la URL del archivo
            const url = nombreArchivo.endsWith('.html') ? `./${nombreArchivo}` : `./${nombreArchivo}.html`;
            
            // Abrir directamente en la misma ventana
            window.location.href = url;
        }

        function loadSectionData(section) {
            switch(section) {
                case 'dashboard':
                    updateDashboard();
                    break;
                case 'productos':
                    renderTable('productos');
                    break;
                case 'clientes':
                    renderTable('clientes');
                    break;
                case 'proveedores':
                    renderTable('proveedores');
                    break;
                case 'pedidos':
                    renderTable('pedidos');
                    updatePedidoSelects();
                    break;
                case 'ventas':
                    renderTable('ventas');
                    updateVentaSelects();
                    break;
                case 'inventario':
                    renderTable('inventario');
                    updateInventarioSelects();
                    break;
                case 'recetas':
                    renderTable('recetas');
                    break;
            }
        }

        // Modal Functions
        function openModal(modalId) {
            document.getElementById(modalId).style.display = 'block';
            editingId = null;
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
            editingId = null;
            // Reset form
            const form = document.querySelector(`#${modalId} form`);
            if (form) form.reset();
        }

        // Save to localStorage
        function saveData(type) {
            localStorage.setItem(type, JSON.stringify(data[type]));
        }

        // Generate ID
        function generateId(type) {
            return data[type].length > 0 ? Math.max(...data[type].map(item => item.id)) + 1 : 1;
        }

        // Dashboard
        function updateDashboard() {
            document.getElementById('totalProductos').textContent = data.productos.length;
            document.getElementById('totalClientes').textContent = data.clientes.length;
            document.getElementById('totalPedidos').textContent = data.pedidos.filter(p => p.estado !== 'Completado').length;
            
            const totalVentas = data.ventas.reduce((sum, venta) => sum + parseFloat(venta.total), 0);
            document.getElementById('totalVentas').textContent = `$${totalVentas.toFixed(2)}`;
        }

        // Render Tables
        function renderTable(type) {
            const tbody = document.getElementById(`tabla${type.charAt(0).toUpperCase() + type.slice(1)}`);
            tbody.innerHTML = '';

            data[type].forEach(item => {
                const row = document.createElement('tr');
                row.innerHTML = getRowHTML(type, item);
                tbody.appendChild(row);
            });
        }

        function getRowHTML(type, item) {
            switch(type) {
                case 'productos':
                    return `
                        <td>${item.id}</td>
                        <td>${item.nombre}</td>
                        <td>${item.categoria}</td>
                        <td>$${item.precio}</td>
                        <td>${item.stock}</td>
                        <td>
                            <button class="btn btn-secondary" onclick="viewDetails('${type}', ${item.id})">👁️</button>
                            <button class="btn btn-warning" onclick="editItem('${type}', ${item.id})">✏️</button>
                            <button class="btn btn-danger" onclick="deleteItem('${type}', ${item.id})">🗑️</button>
                        </td>
                    `;
                case 'clientes':
                    return `
                        <td>${item.id}</td>
                        <td>${item.nombre}</td>
                        <td>${item.email}</td>
                        <td>${item.telefono}</td>
                        <td>${item.direccion}</td>
                        <td>
                            <button class="btn btn-secondary" onclick="viewDetails('${type}', ${item.id})">👁️</button>
                            <button class="btn btn-warning" onclick="editItem('${type}', ${item.id})">✏️</button>
                            <button class="btn btn-danger" onclick="deleteItem('${type}', ${item.id})">🗑️</button>
                        </td>
                    `;
                case 'proveedores':
                    return `
                        <td>${item.id}</td>
                        <td>${item.nombre}</td>
                        <td>${item.email}</td>
                        <td>${item.telefono}</td>
                        <td>${item.direccion}</td>
                        <td>${item.producto}</td>
                        <td>
                            <button class="btn btn-secondary" onclick="viewDetails('${type}', ${item.id})">👁️</button>
                            <button class="btn btn-warning" onclick="editItem('${type}', ${item.id})">✏️</button>
                            <button class="btn btn-danger" onclick="deleteItem('${type}', ${item.id})">🗑️</button>
                        </td>
                    `;
                case 'pedidos':
                    const cliente = data.clientes.find(c => c.id == item.clienteId);
                    const producto = data.productos.find(p => p.id == item.productoId);
                    return `
                        <td>${item.id}</td>
                        <td>${cliente ? cliente.nombre : 'N/A'}</td>
                        <td>${producto ? producto.nombre : 'N/A'}</td>
                        <td>${item.cantidad}</td>
                        <td>$${item.total}</td>
                        <td><span class="badge ${getStatusClass(item.estado)}">${item.estado}</span></td>
                        <td>
                            <button class="btn btn-secondary" onclick="viewDetails('${type}', ${item.id})">👁️</button>
                            <button class="btn btn-warning" onclick="editItem('${type}', ${item.id})">✏️</button>
                            <button class="btn btn-danger" onclick="deleteItem('${type}', ${item.id})">🗑️</button>
                        </td>
                    `;
                case 'ventas':
                    const pedido = data.pedidos.find(p => p.id == item.pedidoId);
                    const clienteVenta = pedido ? data.clientes.find(c => c.id == pedido.clienteId) : null;
                    return `
                        <td>${item.id}</td>
                        <td>#${item.pedidoId}</td>
                        <td>${clienteVenta ? clienteVenta.nombre : 'N/A'}</td>
                        <td>${item.fecha}</td>
                        <td>$${item.total}</td>
                        <td>${item.direccion}</td>
                        <td>
                            <button class="btn btn-secondary" onclick="viewDetails('${type}', ${item.id})">👁️</button>
                            <button class="btn btn-warning" onclick="editItem('${type}', ${item.id})">✏️</button>
                            <button class="btn btn-danger" onclick="deleteItem('${type}', ${item.id})">🗑️</button>
                        </td>
                    `;
                case 'inventario':
                    const productoInv = data.productos.find(p => p.id == item.productoId);
                    const estado = item.stockActual <= item.stockMinimo ? 'Bajo' : 'Normal';
                    return `
                        <td>${item.id}</td>
                        <td>${productoInv ? productoInv.nombre : 'N/A'}</td>
                        <td>${item.stockActual}</td>
                        <td>${item.stockMinimo}</td>
                        <td>${item.ultimaActualizacion}</td>
                        <td><span class="badge ${estado === 'Bajo' ? 'badge-danger' : 'badge-success'}">${estado}</span></td>
                        <td>
                            <button class="btn btn-secondary" onclick="viewDetails('${type}', ${item.id})">👁️</button>
                            <button class="btn btn-warning" onclick="editItem('${type}', ${item.id})">✏️</button>
                            <button class="btn btn-danger" onclick="deleteItem('${type}', ${item.id})">🗑️</button>
                        </td>
                    `;
                case 'recetas':
                    return `
                        <td>${item.id}</td>
                        <td>${item.nombre}</td>
                        <td>${item.ingredientes.substring(0, 50)}...</td>
                        <td>${item.tiempo} min</td>
                        <td>${item.rendimiento} unidades</td>
                        <td>
                            <button class="btn btn-secondary" onclick="viewDetails('${type}', ${item.id})">👁️</button>
                            <button class="btn btn-warning" onclick="editItem('${type}', ${item.id})">✏️</button>
                            <button class="btn btn-danger" onclick="deleteItem('${type}', ${item.id})">🗑️</button>
                        </td>
                    `;
            }
        }

        function getStatusClass(status) {
            switch(status) {
                case 'Pendiente': return 'badge-warning';
                case 'En Proceso': return 'badge-info';
                case 'Completado': return 'badge-success';
                case 'Cancelado': return 'badge-danger';
                default: return 'badge-secondary';
            }
        }

        // CRUD Operations
        function viewDetails(type, id) {
            const item = data[type].find(item => item.id === id);
            if (item) {
                alert(`Detalles de ${type}:\n${JSON.stringify(item, null, 2)}`);
            }
        }

        function editItem(type, id) {
            const item = data[type].find(item => item.id === id);
            if (item) {
                editingId = id;
                fillForm(type, item);
                openModal(`modal${type.charAt(0).toUpperCase() + type.slice(1).slice(0, -1)}`);
            }
        }

        function deleteItem(type, id) {
            if (confirm('¿Estás seguro de que quieres eliminar este elemento?')) {
                data[type] = data[type].filter(item => item.id !== id);
                saveData(type);
                renderTable(type);
                updateDashboard();
            }
        }

        function fillForm(type, item) {
            switch(type) {
                case 'productos':
                    document.getElementById('nombreProducto').value = item.nombre;
                    document.getElementById('categoriaProducto').value = item.categoria;
                    document.getElementById('precioProducto').value = item.precio;
                    document.getElementById('stockProducto').value = item.stock;
                    break;
                case 'clientes':
                    document.getElementById('nombreCliente').value = item.nombre;
                    document.getElementById('emailCliente').value = item.email;
                    document.getElementById('telefonoCliente').value = item.telefono;
                    document.getElementById('direccionCliente').value = item.direccion;
                    break;
                case 'proveedores':
                    document.getElementById('nombreProveedor').value = item.nombre;
                    document.getElementById('emailProveedor').value = item.email;
                    document.getElementById('telefonoProveedor').value = item.telefono;
                    document.getElementById('direccionProveedor').value = item.direccion;
                    document.getElementById('productoProveedor').value = item.producto;
                    break;
                case 'pedidos':
                    document.getElementById('clientePedido').value = item.clienteId;
                    document.getElementById('productoPedido').value = item.productoId;
                    document.getElementById('cantidadPedido').value = item.cantidad;
                    document.getElementById('estadoPedido').value = item.estado;
                    break;
                case 'ventas':
                    document.getElementById('pedidoVenta').value = item.pedidoId;
                    document.getElementById('fechaVenta').value = item.fecha;
                    document.getElementById('direccionVenta').value = item.direccion;
                    break;
                case 'inventario':
                    document.getElementById('productoInventario').value = item.productoId;
                    document.getElementById('stockInventario').value = item.stockActual;
                    document.getElementById('stockMinimoInventario').value = item.stockMinimo;
                    break;
                case 'recetas':
                    document.getElementById('nombreReceta').value = item.nombre;
                    document.getElementById('ingredientesReceta').value = item.ingredientes;
                    document.getElementById('tiempoReceta').value = item.tiempo;
                    document.getElementById('rendimientoReceta').value = item.rendimiento;
                    break;
            }
        }

        // Update Select Options
        function updatePedidoSelects() {
            const clienteSelect = document.getElementById('clientePedido');
            const productoSelect = document.getElementById('productoPedido');
            
            clienteSelect.innerHTML = '<option value="">Seleccionar cliente...</option>';
            data.clientes.forEach(cliente => {
                clienteSelect.innerHTML += `<option value="${cliente.id}">${cliente.nombre}</option>`;
            });
            
            productoSelect.innerHTML = '<option value="">Seleccionar producto...</option>';
            data.productos.forEach(producto => {
                productoSelect.innerHTML += `<option value="${producto.id}">${producto.nombre}</option>`;
            });
        }

        function updateVentaSelects() {
            const pedidoSelect = document.getElementById('pedidoVenta');
            pedidoSelect.innerHTML = '<option value="">Seleccionar pedido...</option>';
            data.pedidos.forEach(pedido => {
                const cliente = data.clientes.find(c => c.id == pedido.clienteId);
                pedidoSelect.innerHTML += `<option value="${pedido.id}">#${pedido.id} - ${cliente ? cliente.nombre : 'N/A'}</option>`;
            });
        }

        function updateInventarioSelects() {
            const productoSelect = document.getElementById('productoInventario');
            productoSelect.innerHTML = '<option value="">Seleccionar producto...</option>';
            data.productos.forEach(producto => {
                productoSelect.innerHTML += `<option value="${producto.id}">${producto.nombre}</option>`;
            });
        }

        // Search Functionality
        function setupSearch() {
            const searchInputs = document.querySelectorAll('.search-box');
            searchInputs.forEach(input => {
                input.addEventListener('input', function() {
                    const searchTerm = this.value.toLowerCase();
                    const type = this.id.replace('search', '').toLowerCase();
                    filterTable(type, searchTerm);
                });
            });
        }

        function filterTable(type, searchTerm) {
            const tbody = document.getElementById(`tabla${type.charAt(0).toUpperCase() + type.slice(1)}`);
            const rows = tbody.querySelectorAll('tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        }

        // Form Submissions
        document.getElementById('formProducto').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const producto = {
                id: editingId || generateId('productos'),
                nombre: document.getElementById('nombreProducto').value,
                categoria: document.getElementById('categoriaProducto').value,
                precio: parseFloat(document.getElementById('precioProducto').value),
                stock: parseInt(document.getElementById('stockProducto').value)
            };
            
            if (editingId) {
                const index = data.productos.findIndex(p => p.id === editingId);
                data.productos[index] = producto;
            } else {
                data.productos.push(producto);
            }
            
            saveData('productos');
            renderTable('productos');
            closeModal('modalProducto');
            updateDashboard();
        });

        document.getElementById('formCliente').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const cliente = {
                id: editingId || generateId('clientes'),
                nombre: document.getElementById('nombreCliente').value,
                email: document.getElementById('emailCliente').value,
                telefono: document.getElementById('telefonoCliente').value,
                direccion: document.getElementById('direccionCliente').value
            };
            
            if (editingId) {
                const index = data.clientes.findIndex(c => c.id === editingId);
                data.clientes[index] = cliente;
            } else {
                data.clientes.push(cliente);
            }
            
            saveData('clientes');
            renderTable('clientes');
            closeModal('modalCliente');
            updateDashboard();
        });

        document.getElementById('formProveedor').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const proveedor = {
                id: editingId || generateId('proveedores'),
                nombre: document.getElementById('nombreProveedor').value,
                email: document.getElementById('emailProveedor').value,
                telefono: document.getElementById('telefonoProveedor').value,
                direccion: document.getElementById('direccionProveedor').value,
                producto: document.getElementById('productoProveedor').value
            };
            
            if (editingId) {
                const index = data.proveedores.findIndex(p => p.id === editingId);
                data.proveedores[index] = proveedor;
            } else {
                data.proveedores.push(proveedor);
            }
            
            saveData('proveedores');
            renderTable('proveedores');
            closeModal('modalProveedor');
        });

        document.getElementById('formPedido').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const clienteId = parseInt(document.getElementById('clientePedido').value);
            const productoId = parseInt(document.getElementById('productoPedido').value);
            const cantidad = parseInt(document.getElementById('cantidadPedido').value);
            const producto = data.productos.find(p => p.id === productoId);
            const total = producto ? (producto.precio * cantidad) : 0;
            
            const pedido = {
                id: editingId || generateId('pedidos'),
                clienteId: clienteId,
                productoId: productoId,
                cantidad: cantidad,
                total: total.toFixed(2),
                estado: document.getElementById('estadoPedido').value
            };
            
            if (editingId) {
                const index = data.pedidos.findIndex(p => p.id === editingId);
                data.pedidos[index] = pedido;
            } else {
                data.pedidos.push(pedido);
            }
            
            saveData('pedidos');
            renderTable('pedidos');
            closeModal('modalPedido');
            updateDashboard();
        });

        document.getElementById('formVenta').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const pedidoId = parseInt(document.getElementById('pedidoVenta').value);
            const pedido = data.pedidos.find(p => p.id === pedidoId);
            
            const venta = {
                id: editingId || generateId('ventas'),
                pedidoId: pedidoId,
                fecha: document.getElementById('fechaVenta').value,
                total: pedido ? pedido.total : 0,
                direccion: document.getElementById('direccionVenta').value
            };
            
            if (editingId) {
                const index = data.ventas.findIndex(v => v.id === editingId);
                data.ventas[index] = venta;
            } else {
                data.ventas.push(venta);
            }
            
            saveData('ventas');
            renderTable('ventas');
            closeModal('modalVenta');
            updateDashboard();
        });

        document.getElementById('formInventario').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const inventario = {
                id: editingId || generateId('inventario'),
                productoId: parseInt(document.getElementById('productoInventario').value),
                stockActual: parseInt(document.getElementById('stockInventario').value),
                stockMinimo: parseInt(document.getElementById('stockMinimoInventario').value),
                ultimaActualizacion: new Date().toLocaleDateString()
            };
            
            if (editingId) {
                const index = data.inventario.findIndex(i => i.id === editingId);
                data.inventario[index] = inventario;
            } else {
                data.inventario.push(inventario);
            }
            
            saveData('inventario');
            renderTable('inventario');
            closeModal('modalInventario');
        });

        document.getElementById('formReceta').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const receta = {
                id: editingId || generateId('recetas'),
                nombre: document.getElementById('nombreReceta').value,
                ingredientes: document.getElementById('ingredientesReceta').value,
                tiempo: parseInt(document.getElementById('tiempoReceta').value),
                rendimiento: parseInt(document.getElementById('rendimientoReceta').value)
            };
            
            if (editingId) {
                const index = data.recetas.findIndex(r => r.id === editingId);
                data.recetas[index] = receta;
            } else {
                data.recetas.push(receta);
            }
            
            saveData('recetas');
            renderTable('recetas');
            closeModal('modalReceta');
        });

        // HTML Loader Functions
        function cargarHTML() {
            const fileName = document.getElementById('htmlFileName').value.trim();
            const url = document.getElementById('htmlUrl').value.trim();
            const viewer = document.getElementById('htmlViewer');
            
            let finalUrl = '';
            
            // Priorizar nombre de archivo si está presente
            if (fileName) {
                // Construir URL relativa con el nombre del archivo
                finalUrl = `./${fileName}.html`;
            } else if (url) {
                // Usar URL completa si no hay nombre de archivo
                try {
                    new URL(url);
                    finalUrl = url;
                } catch (e) {
                    alert('Por favor, ingresa una URL válida (debe comenzar con http:// o https://)');
                    return;
                }
            } else {
                alert('Por favor, ingresa el nombre del archivo o una URL válida');
                return;
            }
            
            // Crear iframe para mostrar el contenido
            viewer.innerHTML = `
                <iframe src="${finalUrl}" class="html-content" 
                        onload="this.style.display='block'" 
                        onerror="mostrarErrorCarga()"
                        sandbox="allow-same-origin allow-scripts allow-popups allow-forms">
                </iframe>
            `;
        }
        
        function mostrarErrorCarga() {
            const viewer = document.getElementById('htmlViewer');
            viewer.innerHTML = `
                <div class="viewer-placeholder">
                    <div class="placeholder-icon">❌</div>
                    <h3>Error al cargar</h3>
                    <p>No se pudo cargar el archivo HTML. Verifica que la URL sea correcta y accesible.</p>
                </div>
            `;
        }
        
        function limpiarVisor() {
            const viewer = document.getElementById('htmlViewer');
            document.getElementById('htmlFileName').value = '';
            document.getElementById('htmlUrl').value = '';
            viewer.innerHTML = `
                <div class="viewer-placeholder">
                    <div class="placeholder-icon">🌐</div>
                    <h3>Visor de HTML</h3>
                    <p>Escribe el nombre de tu archivo HTML o pega una URL completa para visualizarlo aquí</p>
                </div>
            `;
        }
        
        // Configuration Functions
        function guardarConfiguracion() {
            const nombreEmpresa = document.getElementById('nombreEmpresa').value;
            const moneda = document.getElementById('moneda').value;
            
            const config = {
                nombreEmpresa: nombreEmpresa,
                moneda: moneda,
                fechaActualizacion: new Date().toISOString()
            };
            
            localStorage.setItem('configuracion', JSON.stringify(config));
            
            // Actualizar el logo en la sidebar
            document.querySelector('.logo').textContent = nombreEmpresa;
            
            alert('Configuración guardada exitosamente');
        }
        
        function exportarDatos() {
            const datosCompletos = {
                ...data,
                configuracion: JSON.parse(localStorage.getItem('configuracion') || '{}'),
                fechaExportacion: new Date().toISOString()
            };
            
            const dataStr = JSON.stringify(datosCompletos, null, 2);
            const dataBlob = new Blob([dataStr], {type: 'application/json'});
            
            const link = document.createElement('a');
            link.href = URL.createObjectURL(dataBlob);
            link.download = `diem_backup_${new Date().toISOString().split('T')[0]}.json`;
            link.click();
        }
        
        function importarDatos() {
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = '.json';
            
            input.onchange = function(e) {
                const file = e.target.files[0];
                if (!file) return;
                
                const reader = new FileReader();
                reader.onload = function(e) {
                    try {
                        const importedData = JSON.parse(e.target.result);
                        
                        // Validar estructura de datos
                        if (importedData.productos && importedData.clientes) {
                            // Confirmar importación
                            if (confirm('¿Estás seguro de que quieres importar estos datos? Esto reemplazará todos los datos actuales.')) {
                                // Importar datos
                                Object.keys(data).forEach(key => {
                                    if (importedData[key]) {
                                        data[key] = importedData[key];
                                        saveData(key);
                                    }
                                });
                                
                                // Importar configuración si existe
                                if (importedData.configuracion) {
                                    localStorage.setItem('configuracion', JSON.stringify(importedData.configuracion));
                                }
                                
                                alert('Datos importados exitosamente');
                                location.reload(); // Recargar para mostrar los nuevos datos
                            }
                        } else {
                            alert('El archivo no tiene el formato correcto');
                        }
                    } catch (error) {
                        alert('Error al leer el archivo. Asegúrate de que sea un archivo JSON válido.');
                    }
                };
                reader.readAsText(file);
            };
            
            input.click();
        }

        // Initialize
        document.addEventListener('DOMContentLoaded', function() {
            setupSearch();
            updateDashboard();
            renderTable('productos');
            
            // Set today's date as default for sales
            document.getElementById('fechaVenta').value = new Date().toISOString().split('T')[0];
            
            // Load saved configuration
            const savedConfig = JSON.parse(localStorage.getItem('configuracion') || '{}');
            if (savedConfig.nombreEmpresa) {
                document.getElementById('nombreEmpresa').value = savedConfig.nombreEmpresa;
                document.querySelector('.logo').textContent = savedConfig.nombreEmpresa;
            }
            if (savedConfig.moneda) {
                document.getElementById('moneda').value = savedConfig.moneda;
            }
            
            // Close modals when clicking outside
            window.addEventListener('click', function(e) {
                if (e.target.classList.contains('modal')) {
                    e.target.style.display = 'none';
                }
            });
            
            // Auto-expand floating button on hover
            const floatingBtn = document.getElementById('floatingAdminBtn');
            floatingBtn.addEventListener('mouseenter', function() {
                this.classList.remove('collapsed');
            });
            
            // Auto-collapse floating button when not hovering
            floatingBtn.addEventListener('mouseleave', function() {
                setTimeout(() => {
                    if (!this.matches(':hover')) {
                        this.classList.add('collapsed');
                    }
                }, 2000);
            });
        });

(function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'9878463541c1e716',t:'MTc1OTI4MzA2MC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();