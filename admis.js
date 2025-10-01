
        // Tab functionality
        function showTab(tabName) {
            // Hide all tabs
            const tabs = document.querySelectorAll('.tab-content');
            tabs.forEach(tab => tab.classList.remove('active'));

            // Remove active class from all nav tabs
            const navTabs = document.querySelectorAll('.tab-btn');
            navTabs.forEach(tab => tab.classList.remove('active'));

            // Show selected tab
            document.getElementById(tabName).classList.add('active');
            event.target.classList.add('active');
        }

        // Modal functions
        function openModal(modalId) {
            document.getElementById(modalId).style.display = 'block';
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            if (event.target.classList.contains('modal')) {
                event.target.style.display = 'none';
            }
        }

        // Form submissions
        document.getElementById('movimientoFinancieroForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Movimiento financiero guardado exitosamente!');
            closeModal('movimientoFinancieroModal');
            this.reset();
        });

        document.getElementById('presupuestoForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Categoría de presupuesto guardada exitosamente!');
            closeModal('presupuestoModal');
            this.reset();
        });

        // Data persistence functions
        function saveTableData(tableId, data) {
            localStorage.setItem(tableId, JSON.stringify(data));
        }

        function loadTableData(tableId) {
            const data = localStorage.getItem(tableId);
            return data ? JSON.parse(data) : null;
        }

        function getTableData(tableId) {
            const table = document.getElementById(tableId);
            const rows = table.querySelectorAll('tr');
            const data = [];
            
            rows.forEach(row => {
                const cells = row.querySelectorAll('td');
                if (cells.length > 0) {
                    const rowData = [];
                    cells.forEach((cell, index) => {
                        if (index === cells.length - 1) {
                            // Skip the actions column
                            return;
                        }
                        if (index === 0) {
                            // Skip row number, it will be auto-generated
                            return;
                        }
                        rowData.push(cell.innerHTML);
                    });
                    data.push(rowData);
                }
            });
            return data;
        }

        function renderTableData(tableId, data) {
            const table = document.getElementById(tableId);
            table.innerHTML = ''; // Clear existing rows
            
            data.forEach((rowData, index) => {
                const newRow = table.insertRow();
                
                // Add row number
                const rowNumberCell = newRow.insertCell();
                rowNumberCell.className = 'row-number';
                rowNumberCell.textContent = index + 1;
                
                // Add data cells
                rowData.forEach(cellData => {
                    const cell = newRow.insertCell();
                    cell.className = 'editable-cell';
                    cell.contentEditable = true;
                    cell.innerHTML = cellData;
                });
                
                // Add actions cell
                const actionsCell = newRow.insertCell();
                actionsCell.innerHTML = '<button class="delete-row-btn" onclick="deleteRow(this)">🗑️</button>';
            });
        }

        // Excel-like table functionality with persistence
        function addRowMovimientos() {
            const table = document.getElementById('movimientosFinancierosTable');
            const rowCount = table.rows.length + 1;
            const newRow = table.insertRow();
            
            newRow.innerHTML = `
                <td class="row-number">${rowCount}</td>
                <td class="editable-cell" contenteditable="true">2024-01-01</td>
                <td class="editable-cell" contenteditable="true">Nueva descripción</td>
                <td class="editable-cell" contenteditable="true">-</td>
                <td class="editable-cell" contenteditable="true">-</td>
                <td class="editable-cell" contenteditable="true">Efectivo</td>
                <td class="editable-cell" contenteditable="true">$0.00</td>
                <td><button class="delete-row-btn" onclick="deleteRow(this)">🗑️</button></td>
            `;
            updateRowNumbers('movimientosFinancierosTable');
            saveCurrentTableData('movimientosFinancierosTable');
        }

        function addRowResumen() {
            const table = document.getElementById('resumenMensualTable');
            const rowCount = table.rows.length + 1;
            const newRow = table.insertRow();
            
            newRow.innerHTML = `
                <td class="row-number">${rowCount}</td>
                <td class="editable-cell" contenteditable="true"><strong>Nuevo Mes</strong></td>
                <td class="editable-cell" contenteditable="true" style="color: #22c55e; font-weight: 600;">$0.00</td>
                <td class="editable-cell" contenteditable="true" style="color: #ef4444; font-weight: 600;">$0.00</td>
                <td class="editable-cell" contenteditable="true"><strong style="color: #22c55e;">$0.00</strong></td>
                <td class="editable-cell" contenteditable="true">0 movimientos</td>
                <td><button class="delete-row-btn" onclick="deleteRow(this)">🗑️</button></td>
            `;
            updateRowNumbers('resumenMensualTable');
            saveCurrentTableData('resumenMensualTable');
        }

        function addRowPresupuesto() {
            const table = document.getElementById('presupuestoTable');
            const rowCount = table.rows.length + 1;
            const newRow = table.insertRow();
            
            newRow.innerHTML = `
                <td class="row-number">${rowCount}</td>
                <td class="editable-cell" contenteditable="true"><strong>Nueva Categoría</strong></td>
                <td class="editable-cell" contenteditable="true">$0.00</td>
                <td class="editable-cell" contenteditable="true" style="color: #ef4444;">$0.00</td>
                <td class="editable-cell" contenteditable="true" style="color: #22c55e;"><strong>$0.00</strong></td>
                <td class="editable-cell" contenteditable="true">0.0%</td>
                <td class="editable-cell" contenteditable="true"><span class="badge badge-success">Sin Uso</span></td>
                <td><button class="delete-row-btn" onclick="deleteRow(this)">🗑️</button></td>
            `;
            updateRowNumbers('presupuestoTable');
            saveCurrentTableData('presupuestoTable');
        }

        function deleteRow(button) {
            const row = button.closest('tr');
            const table = row.closest('tbody');
            const tableId = table.id;
            row.remove();
            updateRowNumbers(tableId);
            saveCurrentTableData(tableId);
        }

        function updateRowNumbers(tableId) {
            const table = document.getElementById(tableId);
            const rows = table.querySelectorAll('tr');
            rows.forEach((row, index) => {
                const rowNumberCell = row.querySelector('.row-number');
                if (rowNumberCell) {
                    rowNumberCell.textContent = index + 1;
                }
            });
        }

        function saveCurrentTableData(tableId) {
            const data = getTableData(tableId);
            saveTableData(tableId, data);
        }

        // Load saved data on page load
        function loadAllTableData() {
            // Load Movimientos data
            const movimientosData = loadTableData('movimientosFinancierosTable');
            if (movimientosData && movimientosData.length > 0) {
                renderTableData('movimientosFinancierosTable', movimientosData);
            }

            // Load Resumen data
            const resumenData = loadTableData('resumenMensualTable');
            if (resumenData && resumenData.length > 0) {
                renderTableData('resumenMensualTable', resumenData);
            }

            // Load Presupuesto data
            const presupuestoData = loadTableData('presupuestoTable');
            if (presupuestoData && presupuestoData.length > 0) {
                renderTableData('presupuestoTable', presupuestoData);
            }
        }

        // Enhanced search functionality
        document.getElementById('searchMovimientos').addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('#movimientosFinancierosTable tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });

        document.getElementById('searchPresupuesto').addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const rows = document.querySelectorAll('#presupuestoTable tr');
            
            rows.forEach(row => {
                const text = row.textContent.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });

        // Keyboard navigation for cells
        document.addEventListener('keydown', function(e) {
            if (e.target.classList.contains('editable-cell')) {
                const currentCell = e.target;
                const currentRow = currentCell.parentElement;
                const currentTable = currentRow.closest('table');
                const cells = Array.from(currentTable.querySelectorAll('.editable-cell'));
                const currentIndex = cells.indexOf(currentCell);

                switch(e.key) {
                    case 'Tab':
                        e.preventDefault();
                        const nextIndex = e.shiftKey ? currentIndex - 1 : currentIndex + 1;
                        if (cells[nextIndex]) {
                            cells[nextIndex].focus();
                        }
                        break;
                    case 'Enter':
                        e.preventDefault();
                        const cellsInColumn = Array.from(currentTable.querySelectorAll(`tr td:nth-child(${currentCell.cellIndex + 1})`))
                            .filter(cell => cell.classList.contains('editable-cell'));
                        const columnIndex = cellsInColumn.indexOf(currentCell);
                        if (cellsInColumn[columnIndex + 1]) {
                            cellsInColumn[columnIndex + 1].focus();
                        }
                        break;
                }
            }
        });

        // Auto-save functionality with persistence
        document.addEventListener('input', function(e) {
            if (e.target.classList.contains('editable-cell')) {
                const table = e.target.closest('tbody');
                if (table) {
                    // Debounce the save to avoid too many saves
                    clearTimeout(window.saveTimeout);
                    window.saveTimeout = setTimeout(() => {
                        saveCurrentTableData(table.id);
                        console.log('Datos guardados automáticamente');
                    }, 500);
                }
            }
        });

        // Set today's date as default for date inputs and load saved data
        document.addEventListener('DOMContentLoaded', function() {
            const today = new Date().toISOString().split('T')[0];
            const dateInputs = document.querySelectorAll('input[type="date"]');
            dateInputs.forEach(input => {
                if (!input.value) {
                    input.value = today;
                }
            });

            // Load all saved table data
            loadAllTableData();
        });

        // Month selector functionality
        document.getElementById('mesSelector').addEventListener('change', function(e) {
            console.log('Mes seleccionado:', e.target.value);
            // Aquí puedes agregar lógica para filtrar datos por mes
        });

        (function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'98784903d49ce716',t:'MTc1OTI4MzE3NS4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();