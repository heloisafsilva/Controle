document.addEventListener('DOMContentLoaded', function() {
    // Comentando a limpeza do localStorage para manter os dados entre sessões
    // localStorage.removeItem('clientesData');
    // localStorage.removeItem('produtosData');
    // localStorage.removeItem('vendasData');

    // Clientes Modal functionality
    const modal = document.getElementById('modal-cliente');
    const btnNovoCliente = document.getElementById('btn-novo-cliente');
    const closeModal = document.querySelector('.close-modal');
    const cancelModal = document.querySelector('.cancel-modal');
    const formCliente = document.getElementById('form-cliente');
    
    // Editar Clientes Modal functionality
    const modalEditarCliente = document.getElementById('modal-editar-cliente');
    const closeModalEditar = document.querySelector('.close-modal-editar');
    const cancelModalEditar = document.querySelector('.cancel-modal-editar');
    const formEditarCliente = document.getElementById('form-editar-cliente');
    
    // Produtos Modal functionality
    const modalProduto = document.getElementById('modal-produto');
    const btnNovoProduto = document.getElementById('btn-novo-produto');
    const closeModalProduto = document.querySelector('.close-modal-produto');
    const cancelModalProduto = document.querySelector('.cancel-modal-produto');
    const formProduto = document.getElementById('form-produto');
    
    // Vendas Modal functionality
    const modalVenda = document.getElementById('modal-venda');
    const btnRegistrarVenda = document.getElementById('btn-registrar-venda');
    const closeModalVenda = document.querySelector('.close-modal-venda');
    const cancelModalVenda = document.querySelector('.cancel-modal-venda');
    const formVenda = document.getElementById('form-venda');
    const produtoVendaSelect = document.getElementById('produto-venda');
    const produtoInfo = document.getElementById('produto-info');
    
    // Open modal
    btnNovoCliente.addEventListener('click', function() {
        modal.style.display = 'block';
        formCliente.reset(); // Clear form fields
    });
    
    // Close modal with X button
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close modal with Cancel button
    cancelModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
        if (event.target === modalProduto) {
            modalProduto.style.display = 'none';
        }
        if (event.target === modalVenda) {
            modalVenda.style.display = 'none';
        }
    });
    
    // Open product modal
    btnNovoProduto.addEventListener('click', function() {
        modalProduto.style.display = 'block';
        formProduto.reset(); // Clear form fields
    });
    
    // Close product modal with X button
    closeModalProduto.addEventListener('click', function() {
        modalProduto.style.display = 'none';
    });
    
    // Close product modal with Cancel button
    cancelModalProduto.addEventListener('click', function() {
        modalProduto.style.display = 'none';
    });
    
    // Open sales modal
    btnRegistrarVenda.addEventListener('click', function() {
        modalVenda.style.display = 'block';
        formVenda.reset(); // Clear form fields
        produtoInfo.innerHTML = ''; // Clear product info
        populateProdutoSelect(); // Populate product dropdown
    });
    
    // Close sales modal with X button
    closeModalVenda.addEventListener('click', function() {
        modalVenda.style.display = 'none';
    });
    
    // Close sales modal with Cancel button
    cancelModalVenda.addEventListener('click', function() {
        modalVenda.style.display = 'none';
    });
    
    // Form submission
    formCliente.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Get form values
        const razaoSocial = document.getElementById('razao-social').value;
        const cnpj = document.getElementById('cnpj').value;
        const endereco = document.getElementById('endereco').value;
        
        // Add new client to the table
        addClienteToTable({
            razaoSocial: razaoSocial,
            cnpj: cnpj,
            endereco: endereco
        });
        
        // Store in localStorage (optional for persistence)
        saveClientesToLocalStorage();
        
        // Close modal
        modal.style.display = 'none';
    });
    // Display current date
    const currentDate = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('current-date').textContent = currentDate.toLocaleDateString('pt-BR', options);

    // Tab switching functionality
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Hide all tab contents
            tabContents.forEach(tab => tab.classList.remove('active'));
            
            // Show the selected tab content
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Initialize or load clients data from localStorage
    let clientesData = JSON.parse(localStorage.getItem('clientesData')) || [];

    // Initialize or load products data from localStorage
    let produtosData = JSON.parse(localStorage.getItem('produtosData')) || [];
    
    // Initialize or load sales data from localStorage
    let vendasData = JSON.parse(localStorage.getItem('vendasData')) || [];

    // Function to add a client to the table
    function addClienteToTable(cliente) {
        // Add to data array
        clientesData.push(cliente);
        
        // Add to HTML table
        const clientesTable = document.getElementById('clientes-table');
        const row = document.createElement('tr');
        const index = clientesData.length - 1; // Índice do cliente adicionado
        row.innerHTML = `
            <td>${cliente.razaoSocial}</td>
            <td>${cliente.cnpj}</td>
            <td>${cliente.endereco}</td>
            <td>
                <button class="btn btn-primary btn-editar-cliente" data-index="${index}">Editar</button>
                <button class="btn btn-secondary">Detalhes</button>
            </td>
        `;
        clientesTable.appendChild(row);
    }
    
    // Function to save clients to localStorage
    function saveClientesToLocalStorage() {
        localStorage.setItem('clientesData', JSON.stringify(clientesData));
    }
    
    // Function to add a product to the table
    function addProdutoToTable(produto) {
        // Add to data array
        produtosData.push(produto);
        
        // Add to HTML table
        const produtosTable = document.getElementById('produtos-table');
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.nome}</td>
            <td>${produto.quantidade}</td>
            <td>${produto.preco}</td>
            <td>
                <button class="btn btn-primary">Editar</button>
                <button class="btn btn-secondary">Detalhes</button>
            </td>
        `;
        produtosTable.appendChild(row);
    }
    
    // Function to save products to localStorage
    function saveProdutosToLocalStorage() {
        localStorage.setItem('produtosData', JSON.stringify(produtosData));
    }
    
    // Function to save sales to localStorage
    function saveVendasToLocalStorage() {
        localStorage.setItem('vendasData', JSON.stringify(vendasData));
    }
    
    // Function to populate product dropdown in sales form
    function populateProdutoSelect() {
        // Clear existing options except the first one
        while (produtoVendaSelect.options.length > 1) {
            produtoVendaSelect.remove(1);
        }
        
        // Add products with quantity > 0 to dropdown
        produtosData.forEach(produto => {
            if (produto.quantidade > 0) {
                const option = document.createElement('option');
                option.value = produto.codigo;
                option.textContent = `${produto.nome} - ${produto.codigo}`;
                produtoVendaSelect.appendChild(option);
            }
        });
    }
    
    // Function to find product by code
    function findProdutoByCodigo(codigo) {
        return produtosData.find(produto => produto.codigo === codigo);
    }
    
    // Function to update product quantity
    function updateProdutoQuantidade(codigo, quantidadeVendida) {
        const index = produtosData.findIndex(produto => produto.codigo === codigo);
        if (index !== -1) {
            produtosData[index].quantidade -= quantidadeVendida;
            saveProdutosToLocalStorage();
            return true;
        }
        return false;
    }
    
    // Function to add a sale to the table
    function addVendaToTable(venda) {
        // Add to data array
        vendasData.push(venda);
        
        // Add to HTML table
        const vendasTable = document.getElementById('vendas-table');
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${venda.data}</td>
            <td>${venda.produto}</td>
            <td>${venda.quantidade}</td>
            <td>${venda.valorTotal}</td>
            <td>
                <button class="btn btn-secondary">Detalhes</button>
            </td>
        `;
        vendasTable.appendChild(row);
    }
    
    // Populate clients table
    const clientesTable = document.getElementById('clientes-table');
    clientesTable.innerHTML = ''; // Clear table first
    clientesData.forEach((cliente, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${cliente.razaoSocial || cliente.nome || ''}</td>
            <td>${cliente.cnpj || ''}</td>
            <td>${cliente.endereco || ''}</td>
            <td>
                <button class="btn btn-primary btn-editar-cliente" data-index="${index}">Editar</button>
                <button class="btn btn-secondary">Detalhes</button>
            </td>
        `;
        clientesTable.appendChild(row);
    });
    
    // Adicionar event listeners para os botões de editar cliente
    setupEditarClienteButtons();

    // Format CNPJ input while typing
    const cnpjInput = document.getElementById('cnpj');
    cnpjInput.addEventListener('input', function(e) {
        formatCNPJ(e.target);
    });
    
    const editarCnpjInput = document.getElementById('editar-cnpj');
    editarCnpjInput.addEventListener('input', function(e) {
        formatCNPJ(e.target);
    });
    
    // Função para formatar CNPJ
    function formatCNPJ(input) {
        let value = input.value.replace(/\D/g, '');
        if (value.length > 14) value = value.slice(0, 14);
        
        // Format CNPJ: XX.XXX.XXX/XXXX-XX
        if (value.length > 12) {
            value = value.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2}).*/, '$1.$2.$3/$4-$5');
        } else if (value.length > 8) {
            value = value.replace(/^(\d{2})(\d{3})(\d{3})(\d*).*/, '$1.$2.$3/$4');
        } else if (value.length > 5) {
            value = value.replace(/^(\d{2})(\d{3})(\d*).*/, '$1.$2.$3');
        } else if (value.length > 2) {
            value = value.replace(/^(\d{2})(\d*).*/, '$1.$2');
        }
        
        input.value = value;
    }
    

    
    // Função para configurar os botões de editar cliente
    function setupEditarClienteButtons() {
        const editButtons = document.querySelectorAll('.btn-editar-cliente');
        editButtons.forEach(button => {
            button.addEventListener('click', function() {
                const index = parseInt(this.getAttribute('data-index'));
                const cliente = clientesData[index];
                
                // Preencher o formulário de edição
                document.getElementById('editar-razao-social').value = cliente.razaoSocial || cliente.nome || '';
                document.getElementById('editar-cnpj').value = cliente.cnpj || '';
                document.getElementById('editar-endereco').value = cliente.endereco || '';
                document.getElementById('editar-cliente-index').value = index;
                
                // Mostrar o modal de edição
                modalEditarCliente.style.display = 'block';
            });
        });
    }
    
    // Processar o formulário de edição de cliente
    formEditarCliente.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Obter o índice do cliente a ser editado
        const index = parseInt(document.getElementById('editar-cliente-index').value);
        
        if (index >= 0 && index < clientesData.length) {
            // Obter os valores do formulário
            const razaoSocial = document.getElementById('editar-razao-social').value;
            const cnpj = document.getElementById('editar-cnpj').value;
            const endereco = document.getElementById('editar-endereco').value;
            
            // Atualizar os dados do cliente
            clientesData[index].razaoSocial = razaoSocial;
            clientesData[index].cnpj = cnpj;
            clientesData[index].endereco = endereco;
            
            // Atualizar o localStorage
            localStorage.setItem('clientesData', JSON.stringify(clientesData));
            
            // Atualizar a tabela
            const clientesTable = document.getElementById('clientes-table');
            clientesTable.innerHTML = '';
            clientesData.forEach((cliente, idx) => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${cliente.razaoSocial || cliente.nome || ''}</td>
                    <td>${cliente.cnpj || ''}</td>
                    <td>${cliente.endereco || ''}</td>
                    <td>
                        <button class="btn btn-primary btn-editar-cliente" data-index="${idx}">Editar</button>
                        <button class="btn btn-secondary">Detalhes</button>
                    </td>
                `;
                clientesTable.appendChild(row);
            });
            
            // Reconfigurar os botões de editar
            setupEditarClienteButtons();
            
            // Fechar o modal
            modalEditarCliente.style.display = 'none';
        }
    });
    
    // Populate products table
    const produtosTable = document.getElementById('produtos-table');
    produtosTable.innerHTML = ''; // Clear table first
    produtosData.forEach(produto => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${produto.codigo}</td>
            <td>${produto.nome}</td>
            <td>${produto.quantidade}</td>
            <td>${produto.preco}</td>
            <td>
                <button class="btn btn-primary">Editar</button>
                <button class="btn btn-secondary">Detalhes</button>
            </td>
        `;
        produtosTable.appendChild(row);
    });
    
    // Form submission for products
    formProduto.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Get form values
        const codigo = document.getElementById('codigo').value;
        const nome = document.getElementById('nome-produto').value;
        const quantidade = document.getElementById('quantidade').value;
        const precoValue = document.getElementById('preco').value;
        
        // Format price if it doesn't start with R$
        let preco = precoValue;
        if (!precoValue.startsWith('R$')) {
            preco = `R$ ${precoValue}`;
        }
        
        // Add new product to the table
        addProdutoToTable({
            codigo: codigo,
            nome: nome,
            quantidade: parseInt(quantidade),
            preco: preco
        });
        
        // Store in localStorage for persistence
        saveProdutosToLocalStorage();
        
        // Close modal
        modalProduto.style.display = 'none';
    });
    
    // Format price input while typing
    const precoInput = document.getElementById('preco');
    precoInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/[^0-9.,]/g, '');
        
        // Format with decimal places
        if (value.includes(',')) {
            const parts = value.split(',');
            if (parts[1].length > 2) {
                parts[1] = parts[1].substring(0, 2);
                value = parts.join(',');
            }
        }
        
        e.target.value = value;
    });
    
    // Show product info when a product is selected in the sales form
    produtoVendaSelect.addEventListener('change', function() {
        const selectedProduto = findProdutoByCodigo(this.value);
        produtoInfo.innerHTML = '';
        
        if (selectedProduto) {
            produtoInfo.innerHTML = `
                <p><span class="info-label">Produto:</span> ${selectedProduto.nome}</p>
                <p><span class="info-label">Código:</span> ${selectedProduto.codigo}</p>
                <p><span class="info-label">Preço:</span> ${selectedProduto.preco}</p>
                <p><span class="info-label">Disponível:</span> ${selectedProduto.quantidade} unidades</p>
            `;
            
            // Set max quantity to available quantity
            document.getElementById('quantidade-venda').max = selectedProduto.quantidade;
        }
    });
    
    // Form submission for sales
    formVenda.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Get form values
        const produtoCodigo = document.getElementById('produto-venda').value;
        const quantidadeVendida = parseInt(document.getElementById('quantidade-venda').value);
        
        // Find the selected product
        const selectedProduto = findProdutoByCodigo(produtoCodigo);
        
        if (!selectedProduto) {
            alert('Produto não encontrado!');
            return;
        }
        
        if (quantidadeVendida > selectedProduto.quantidade) {
            alert(`Quantidade insuficiente! Disponível: ${selectedProduto.quantidade}`);
            return;
        }
        
        // Calculate total value
        const precoNumerico = parseFloat(selectedProduto.preco.replace('R$ ', '').replace(',', '.'));
        const valorTotal = `R$ ${(precoNumerico * quantidadeVendida).toFixed(2).replace('.', ',')}`;
        
        // Format current date
        const currentDate = new Date();
        const formattedDate = currentDate.toLocaleDateString('pt-BR');
        
        // Add sale to table
        addVendaToTable({
            data: formattedDate,
            produto: selectedProduto.nome,
            produtoCodigo: produtoCodigo,
            quantidade: quantidadeVendida,
            valorTotal: valorTotal,
            timestamp: currentDate.getTime()
        });
        
        // Update product quantity
        updateProdutoQuantidade(produtoCodigo, quantidadeVendida);
        
        // Update products table
        const produtosTable = document.getElementById('produtos-table');
        produtosTable.innerHTML = ''; // Clear table first
        produtosData.forEach(produto => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${produto.codigo}</td>
                <td>${produto.nome}</td>
                <td>${produto.quantidade}</td>
                <td>${produto.preco}</td>
                <td>
                    <button class="btn btn-primary">Editar</button>
                    <button class="btn btn-secondary">Detalhes</button>
                </td>
            `;
            produtosTable.appendChild(row);
        });
        
        // Store in localStorage
        saveVendasToLocalStorage();
        
        // Close modal
        modalVenda.style.display = 'none';
    });
    
    // Populate sales table
    const vendasTable = document.getElementById('vendas-table');
    vendasTable.innerHTML = ''; // Clear table first
    vendasData.forEach(venda => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${venda.data}</td>
            <td>${venda.produto}</td>
            <td>${venda.quantidade}</td>
            <td>${venda.valorTotal}</td>
            <td>
                <button class="btn btn-secondary">Detalhes</button>
            </td>
        `;
        vendasTable.appendChild(row);
    });
});
