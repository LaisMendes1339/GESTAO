// ============================================
// SISTEMA DE ARMAZENAMENTO LOCAL (100% OFFLINE) - COMPLETO
// ============================================
class SistemaArmazenamento {
    constructor() {
        this.inicializarDados();
    }
    
    // Inicializar dados no localStorage se não existirem
    inicializarDados() {
        const colecoes = [
            'projetos', 
            'colaboradores', 
            'equipamentos', 
            'registros',
            'registrosCampo', 
            'entregasMaterial',
            'gastos',
            'planejamentosPreCampo'
        ];
        colecoes.forEach(colecao => {
            if (!localStorage.getItem(`sistema_ambiental_${colecao}`)) {
                localStorage.setItem(`sistema_ambiental_${colecao}`, JSON.stringify([]));
            }
        });
    }
    
    // ==================== PLANEJAMENTOS PRÉ-CAMPO ====================
    async salvarPlanejamentoPreCampo(planejamento) {
        try {
            planejamento.id = 'planejamento_' + Date.now();
            planejamento.createdAt = new Date().toISOString();
            
            let planejamentos = this.obterPlanejamentosPreCampo();
            planejamentos.push(planejamento);
            
            localStorage.setItem('sistema_ambiental_planejamentosPreCampo', JSON.stringify(planejamentos));
            
            this.mostrarFeedback('Planejamento salvo com sucesso!', 'sucesso');
            return planejamento;
        } catch (error) {
            console.error('Erro ao salvar planejamento:', error);
            this.mostrarFeedback('Erro ao salvar planejamento!', 'erro');
            throw error;
        }
    }
    
    obterPlanejamentosPreCampo() {
        return JSON.parse(localStorage.getItem('sistema_ambiental_planejamentosPreCampo') || '[]');
    }
    
    obterPlanejamentosPorProjeto(projetoId) {
        const planejamentos = this.obterPlanejamentosPreCampo();
        return planejamentos.filter(p => p.projetoId === projetoId);
    }
    
    // ==================== REGISTROS DE CAMPO ====================
    async salvarRegistroCampo(registro) {
        try {
            registro.id = 'reg_campo_' + Date.now();
            registro.createdAt = new Date().toISOString();
            
            let registros = this.obterRegistrosCampo();
            registros.push(registro);
            
            localStorage.setItem('sistema_ambiental_registrosCampo', JSON.stringify(registros));
            
            this.mostrarFeedback('Registro em campo salvo com sucesso!', 'sucesso');
            return registro;
        } catch (error) {
            console.error('Erro ao salvar registro em campo:', error);
            this.mostrarFeedback('Erro ao salvar registro!', 'erro');
            throw error;
        }
    }
    
    obterRegistrosCampo() {
        return JSON.parse(localStorage.getItem('sistema_ambiental_registrosCampo') || '[]');
    }
    
    obterRegistroCampoPorProjeto(projetoId) {
        const registros = this.obterRegistrosCampo();
        return registros.filter(r => r.projetoId === projetoId);
    }
    
    // ==================== ENTREGAS DE MATERIAL ====================
    async salvarEntregaMaterial(entrega) {
        try {
            entrega.id = 'entrega_' + Date.now();
            entrega.createdAt = new Date().toISOString();
            entrega.dataEntrega = new Date().toISOString();
            
            let entregas = this.obterEntregasMaterial();
            entregas.push(entrega);
            
            localStorage.setItem('sistema_ambiental_entregasMaterial', JSON.stringify(entregas));
            
            this.mostrarFeedback('Entrega de material registrada com sucesso!', 'sucesso');
            return entrega;
        } catch (error) {
            console.error('Erro ao salvar entrega de material:', error);
            this.mostrarFeedback('Erro ao registrar entrega!', 'erro');
            throw error;
        }
    }
    
    obterEntregasMaterial() {
        return JSON.parse(localStorage.getItem('sistema_ambiental_entregasMaterial') || '[]');
    }
    
    obterEntregaPorProjeto(projetoId) {
        const entregas = this.obterEntregasMaterial();
        return entregas.find(e => e.projetoId === projetoId);
    }
    
    // ==================== GASTOS ====================
    async salvarGasto(gasto) {
        try {
            gasto.id = 'gasto_' + Date.now();
            gasto.createdAt = new Date().toISOString();
            
            let gastos = this.obterGastos();
            gastos.push(gasto);
            
            localStorage.setItem('sistema_ambiental_gastos', JSON.stringify(gastos));
            
            this.mostrarFeedback('Gasto salvo com sucesso!', 'sucesso');
            return gasto;
        } catch (error) {
            console.error('Erro ao salvar gasto:', error);
            this.mostrarFeedback('Erro ao salvar gasto!', 'erro');
            throw error;
        }
    }
    
    obterGastos() {
        return JSON.parse(localStorage.getItem('sistema_ambiental_gastos') || '[]');
    }
    
    obterGastosPorProjeto(projetoId) {
        const gastos = this.obterGastos();
        return gastos.filter(g => g.projetoId === projetoId);
    }
    
    // Salvar projeto
    async salvarProjeto(projeto) {
        try {
            // Adicionar timestamps e ID
            projeto.id = 'proj_' + Date.now();
            projeto.createdAt = new Date().toISOString();
            projeto.updatedAt = new Date().toISOString();
            projeto.status = projeto.status || 'planejamento';
            
            // Carregar projetos existentes
            let projetos = this.obterProjetos();
            projetos.push(projeto);
            
            // Salvar no localStorage
            localStorage.setItem('sistema_ambiental_projetos', JSON.stringify(projetos));
            
            this.mostrarFeedback('Projeto salvo com sucesso!', 'sucesso');
            return projeto;
        } catch (error) {
            console.error('Erro ao salvar projeto:', error);
            this.mostrarFeedback('Erro ao salvar projeto!', 'erro');
            throw error;
        }
    }
    
    // Atualizar projeto
    async atualizarProjeto(id, dadosAtualizados) {
        try {
            let projetos = this.obterProjetos();
            const index = projetos.findIndex(p => p.id === id);
            
            if (index === -1) {
                throw new Error('Projeto não encontrado');
            }
            
            projetos[index] = { ...projetos[index], ...dadosAtualizados, updatedAt: new Date().toISOString() };
            
            localStorage.setItem('sistema_ambiental_projetos', JSON.stringify(projetos));
            
            this.mostrarFeedback('Projeto atualizado com sucesso!', 'sucesso');
            return projetos[index];
        } catch (error) {
            console.error('Erro ao atualizar projeto:', error);
            this.mostrarFeedback('Erro ao atualizar projeto!', 'erro');
            throw error;
        }
    }
    
    // Obter todos os projetos
    obterProjetos() {
        return JSON.parse(localStorage.getItem('sistema_ambiental_projetos') || '[]');
    }
    
    // Obter projeto por ID
    obterProjetoPorId(id) {
        const projetos = this.obterProjetos();
        return projetos.find(p => p.id === id);
    }
    
    // Deletar projeto
    async deletarProjeto(id) {
        try {
            let projetos = this.obterProjetos();
            projetos = projetos.filter(p => p.id !== id);
            localStorage.setItem('sistema_ambiental_projetos', JSON.stringify(projetos));
            
            this.mostrarFeedback('Projeto excluído com sucesso!', 'sucesso');
            return true;
        } catch (error) {
            console.error('Erro ao deletar projeto:', error);
            this.mostrarFeedback('Erro ao excluir projeto!', 'erro');
            throw error;
        }
    }
    
    // Salvar colaborador
    async salvarColaborador(colaborador) {
        try {
            colaborador.id = 'colab_' + Date.now();
            colaborador.createdAt = new Date().toISOString();
            colaborador.projetosAtivos = colaborador.projetosAtivos || 0;
            
            let colaboradores = this.obterColaboradores();
            colaboradores.push(colaborador);
            
            localStorage.setItem('sistema_ambiental_colaboradores', JSON.stringify(colaboradores));
            
            this.mostrarFeedback('Colaborador salvo com sucesso!', 'sucesso');
            return colaborador;
        } catch (error) {
            console.error('Erro ao salvar colaborador:', error);
            this.mostrarFeedback('Erro ao salvar colaborador!', 'erro');
            throw error;
        }
    }
    
    obterColaboradores() {
        return JSON.parse(localStorage.getItem('sistema_ambiental_colaboradores') || '[]');
    }
    
    // Salvar equipamento
    async salvarEquipamento(equipamento) {
        try {
            equipamento.id = 'equip_' + Date.now();
            equipamento.createdAt = new Date().toISOString();
            equipamento.quantidadeDisponivel = equipamento.quantidadeTotal;
            
            let equipamentos = this.obterEquipamentos();
            equipamentos.push(equipamento);
            
            localStorage.setItem('sistema_ambiental_equipamentos', JSON.stringify(equipamentos));
            
            this.mostrarFeedback('Equipamento salvo com sucesso!', 'sucesso');
            return equipamento;
        } catch (error) {
            console.error('Erro ao salvar equipamento:', error);
            this.mostrarFeedback('Erro ao salvar equipamento!', 'erro');
            throw error;
        }
    }
    
    obterEquipamentos() {
        return JSON.parse(localStorage.getItem('sistema_ambiental_equipamentos') || '[]');
    }
    
    // Mostrar feedback visual
    mostrarFeedback(mensagem, tipo = 'sucesso') {
        const container = document.getElementById('feedbackContainer');
        const feedback = document.createElement('div');
        feedback.className = `feedback ${tipo}`;
        feedback.innerHTML = `
            <i class="fas ${tipo === 'sucesso' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
            <span>${mensagem}</span>
        `;
        container.appendChild(feedback);
        
        // Remover após 3 segundos
        setTimeout(() => {
            feedback.style.opacity = '0';
            feedback.style.transform = 'translateX(100%)';
            setTimeout(() => feedback.remove(), 300);
        }, 2800);
    }
}

// Instância global
const sistema = new SistemaArmazenamento();

// ============================================
// VARIÁVEIS GLOBAIS
// ============================================
let tempoTrabalhadoInterval = null;
let startTime = null;
let currentCoords = null;
let offlineData = [];
let arquivoComprovante = null;
let projetoSelecionado = null;

// ============================================
// INICIALIZAÇÃO DO SISTEMA
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    // Definir data atual no header
    const hoje = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById('dataAtual').textContent = hoje.toLocaleDateString('pt-BR', options);
    
    // Eventos de navegação
    setupNavigation();
    
    // Eventos de acesso
    setupAcesso();
    
    // Carregar dados iniciais
    loadInitialData();
    
    // Inicializar mapa
    initMap();
    
    // Setup dos eventos dos formulários
    setupFormEvents();
});

// ============================================
// SISTEMA DE ACESSO
// ============================================
function setupAcesso() {
    const btnAcessar = document.getElementById('btnAcessar');
    const codigoInput = document.getElementById('codigoAcesso');
    const btnSair = document.getElementById('btnSair');
    const telaAcesso = document.getElementById('telaAcesso');
    const sistemaPrincipal = document.getElementById('sistemaPrincipal');
    const mensagemErro = document.getElementById('mensagemErro');
    
    btnAcessar.addEventListener('click', function() {
        const codigo = codigoInput.value.trim();
        
        if (codigo === '061098') {
            // Acesso concedido
            telaAcesso.style.display = 'none';
            sistemaPrincipal.style.display = 'block';
            
            // Salvar no localStorage que está logado
            localStorage.setItem('sistemaAmbientalLogado', 'true');
        } else {
            // Código incorreto
            mensagemErro.textContent = 'Código de acesso incorreto!';
            mensagemErro.style.display = 'block';
            codigoInput.value = '';
            codigoInput.focus();
        }
    });
    
    // Permitir acesso com Enter
    codigoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            btnAcessar.click();
        }
    });
    
    // Botão sair
    btnSair.addEventListener('click', function() {
        if (confirm('Deseja sair do sistema?')) {
            localStorage.removeItem('sistemaAmbientalLogado');
            location.reload();
        }
    });
    
    // Verificar se já está logado
    if (localStorage.getItem('sistemaAmbientalLogado') === 'true') {
        telaAcesso.style.display = 'none';
        sistemaPrincipal.style.display = 'block';
    }
}

// ============================================
// NAVEGAÇÃO ENTRE ABAS
// ============================================
function setupNavigation() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remover classe active de todos os botões
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // Adicionar classe active ao botão clicado
            this.classList.add('active');
            
            // Esconder todos os conteúdos
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Mostrar o conteúdo correspondente
            document.getElementById(tabId).classList.add('active');
            
            // Carregar dados específicos da aba
            loadTabData(tabId);
        });
    });
}

// ============================================
// CARREGAR DADOS INICIAIS
// ============================================
function loadInitialData() {
    // Carregar projetos
    loadProjetos();
    
    // Carregar equipe
    loadEquipe();
    
    // Carregar materiais
    loadMateriais();
    
    // Carregar dados do dashboard
    loadDashboardData();
    
    // Popular selects
    populateSelects();
}

// ============================================
// CARREGAR PROJETOS COM FUNCIONALIDADES COMPLETAS
// ============================================
function loadProjetos() {
    const projetos = sistema.obterProjetos();
    const tbody = document.getElementById('tbodyProjetos');
    tbody.innerHTML = '';
    
    projetos.forEach(projeto => {
        const row = document.createElement('tr');
        
        const statusClass = {
            'planejamento': 'status-planejamento',
            'em_campo': 'status-campo',
            'concluido': 'status-concluido',
            'suspenso': 'status-suspenso'
        }[projeto.status] || 'status-planejamento';
        
        const statusText = {
            'planejamento': 'Planejamento',
            'em_campo': 'Em Campo',
            'concluido': 'Concluído',
            'suspenso': 'Suspenso'
        }[projeto.status] || 'Planejamento';
        
        const dataInicio = projeto.dataInicio ? new Date(projeto.dataInicio).toLocaleDateString('pt-BR') : '-';
        
        row.innerHTML = `
            <td><strong>${projeto.nome}</strong></td>
            <td>${projeto.cliente || '-'}</td>
            <td>${projeto.localizacao || '-'}</td>
            <td>${dataInicio}</td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td>
                <button class="btn-action btn-view" onclick="viewProjeto('${projeto.id}')">
                    <i class="fas fa-eye"></i> Ver
                </button>
                <button class="btn-action btn-edit" onclick="editProjeto('${projeto.id}')">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn-action btn-delete" onclick="deleteProjeto('${projeto.id}')">
                    <i class="fas fa-trash"></i> Excluir
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    // Atualizar contador
    document.getElementById('totalProjetos').textContent = projetos.length;
}

// ============================================
// VISUALIZAR PROJETO COMPLETO
// ============================================
function viewProjeto(id) {
    const projeto = sistema.obterProjetoPorId(id);
    if (!projeto) {
        sistema.mostrarFeedback('Projeto não encontrado!', 'erro');
        return;
    }
    
    const detalhesDiv = document.getElementById('detalhesProjeto');
    const conteudoDiv = document.getElementById('conteudoDetalhesProjeto');
    
    const dataInicio = projeto.dataInicio ? new Date(projeto.dataInicio).toLocaleDateString('pt-BR') : '-';
    const dataFim = projeto.dataFim ? new Date(projeto.dataFim).toLocaleDateString('pt-BR') : '-';
    
    conteudoDiv.innerHTML = `
        <div style="background: #f5f5f5; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <h4 style="margin-bottom: 15px; color: #2E7D32;"><i class="fas fa-info-circle"></i> Informações do Projeto</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px;">
                <div>
                    <strong>Nome:</strong> ${projeto.nome}
                </div>
                <div>
                    <strong>Cliente:</strong> ${projeto.cliente}
                </div>
                <div>
                    <strong>Localização:</strong> ${projeto.localizacao || '-'}
                </div>
                <div>
                    <strong>Tipo de Serviço:</strong> ${getTipoServicoText(projeto.tipoServico)}
                </div>
                <div>
                    <strong>Data Início:</strong> ${dataInicio}
                </div>
                <div>
                    <strong>Data Fim:</strong> ${dataFim}
                </div>
                <div>
                    <strong>Orçamento:</strong> ${formatCurrency(projeto.orcamento)}
                </div>
                <div>
                    <strong>Status:</strong> <span class="status-badge status-${projeto.status}">${getStatusText(projeto.status)}</span>
                </div>
            </div>
        </div>
        
        <div style="background: #e3f2fd; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
            <h4 style="margin-bottom: 15px; color: #1976D2;"><i class="fas fa-tasks"></i> Atividades Relacionadas</h4>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                <div>
                    <strong>Planejamentos Pré-Campo:</strong> ${sistema.obterPlanejamentosPorProjeto(id).length}
                </div>
                <div>
                    <strong>Registros em Campo:</strong> ${sistema.obterRegistroCampoPorProjeto(id).length}
                </div>
                <div>
                    <strong>Entregas de Material:</strong> ${sistema.obterEntregaPorProjeto(id) ? '1' : '0'}
                </div>
                <div>
                    <strong>Gastos Registrados:</strong> ${sistema.obterGastosPorProjeto(id).length}
                </div>
            </div>
        </div>
    `;
    
    projetoSelecionado = id;
    detalhesDiv.style.display = 'block';
    
    // Scroll para os detalhes
    detalhesDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ============================================
// EDITAR PROJETO
// ============================================
function editProjeto(id) {
    const projeto = sistema.obterProjetoPorId(id);
    if (!projeto) {
        sistema.mostrarFeedback('Projeto não encontrado!', 'erro');
        return;
    }
    
    // Preencher modal de edição
    document.getElementById('editProjetoId').value = projeto.id;
    document.getElementById('editNomeProjeto').value = projeto.nome;
    document.getElementById('editClienteProjeto').value = projeto.cliente;
    document.getElementById('editLocalizacaoProjeto').value = projeto.localizacao || '';
    document.getElementById('editTipoServicoProjeto').value = projeto.tipoServico || 'monitoramento';
    document.getElementById('editDataInicioProjeto').value = projeto.dataInicio || '';
    document.getElementById('editDataFimProjeto').value = projeto.dataFim || '';
    document.getElementById('editOrcamentoProjeto').value = projeto.orcamento || '';
    document.getElementById('editStatusProjeto').value = projeto.status || 'planejamento';
    
    // Abrir modal
    openModal('modalEditarProjeto');
}

// ============================================
// ATUALIZAR PROJETO
// ============================================
async function updateProjeto() {
    const id = document.getElementById('editProjetoId').value;
    const nome = document.getElementById('editNomeProjeto').value.trim();
    const cliente = document.getElementById('editClienteProjeto').value.trim();
    
    if (!nome || !cliente) {
        sistema.mostrarFeedback('Nome e cliente são obrigatórios!', 'erro');
        return;
    }
    
    const dadosAtualizados = {
        nome,
        cliente,
        localizacao: document.getElementById('editLocalizacaoProjeto').value.trim(),
        tipoServico: document.getElementById('editTipoServicoProjeto').value,
        dataInicio: document.getElementById('editDataInicioProjeto').value,
        dataFim: document.getElementById('editDataFimProjeto').value,
        orcamento: parseFloat(document.getElementById('editOrcamentoProjeto').value) || 0,
        status: document.getElementById('editStatusProjeto').value
    };
    
    try {
        await sistema.atualizarProjeto(id, dadosAtualizados);
        closeModal('modalEditarProjeto');
        loadProjetos();
        sistema.mostrarFeedback('Projeto atualizado com sucesso!', 'sucesso');
    } catch (error) {
        sistema.mostrarFeedback('Erro ao atualizar projeto!', 'erro');
    }
}

// Funções auxiliares
function getTipoServicoText(tipo) {
    const tipos = {
        'monitoramento': 'Monitoramento Ambiental',
        'avaliacao': 'Avaliação de Impacto',
        'licenciamento': 'Licenciamento Ambiental',
        'recuperacao': 'Recuperação de Áreas'
    };
    return tipos[tipo] || tipo;
}

function getStatusText(status) {
    const statusText = {
        'planejamento': 'Planejamento',
        'em_campo': 'Em Campo',
        'concluido': 'Concluído',
        'suspenso': 'Suspenso'
    };
    return statusText[status] || status;
}
// ============================================
// CARREGAR EQUIPE
// ============================================
function loadEquipe() {
    const colaboradores = sistema.obterColaboradores();
    const tbody = document.getElementById('tbodyEquipe');
    tbody.innerHTML = '';
    
    colaboradores.forEach(colaborador => {
        const disponibilidadeText = colaborador.disponibilidade ? 'Disponível' : 'Ocupado';
        const disponibilidadeClass = colaborador.disponibilidade ? 'status-campo' : 'status-suspenso';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${colaborador.nome}</strong></td>
            <td>${getFuncaoText(colaborador.funcao)}</td>
            <td>${colaborador.especialidade || '-'}</td>
            <td><span class="status-badge ${disponibilidadeClass}">${disponibilidadeText}</span></td>
            <td>${colaborador.projetosAtivos || 0}</td>
            <td>
                <button class="btn-action btn-edit" onclick="editColaborador('${colaborador.id}')">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn-action btn-delete" onclick="deleteColaborador('${colaborador.id}')">
                    <i class="fas fa-trash"></i> Excluir
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    // Atualizar contador
    document.getElementById('totalEquipes').textContent = colaboradores.length;
}

function getFuncaoText(funcao) {
    const funcoes = {
        'tecnico': 'Técnico de Campo',
        'engenheiro': 'Engenheiro Ambiental',
        'biologo': 'Biólogo',
        'geografo': 'Geógrafo',
        'coordenador': 'Coordenador'
    };
    return funcoes[funcao] || funcao;
}

// ============================================
// CARREGAR MATERIAIS
// ============================================
function loadMateriais() {
    const equipamentos = sistema.obterEquipamentos();
    const tbody = document.getElementById('tbodyMateriais');
    tbody.innerHTML = '';
    
    equipamentos.forEach(equipamento => {
        const emUso = equipamento.quantidadeTotal - equipamento.quantidadeDisponivel;
        
        const statusClass = {
            'ok': 'status-campo',
            'manutencao': 'status-suspenso',
            'danificado': 'status-suspenso',
            'perdido': 'status-perigo'
        }[equipamento.status] || 'status-campo';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${equipamento.nome}</strong></td>
            <td>${equipamento.tipo || '-'}</td>
            <td>${equipamento.quantidadeTotal || 0}</td>
            <td>${equipamento.quantidadeDisponivel || 0}</td>
            <td>${emUso}</td>
            <td><span class="status-badge ${statusClass}">${equipamento.status || 'OK'}</span></td>
            <td>
                <button class="btn-action btn-edit" onclick="editEquipamento('${equipamento.id}')">
                    <i class="fas fa-edit"></i> Editar
                </button>
                <button class="btn-action btn-delete" onclick="deleteEquipamento('${equipamento.id}')">
                    <i class="fas fa-trash"></i> Excluir
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

// ============================================
// POPULAR SELECTS
// ============================================
function populateSelects() {
    // Projetos
    const projetos = sistema.obterProjetos();
    const selects = ['projetoPreCampo', 'projetoCampo', 'projetoPosCampo', 'projetoRelatorio', 'filtroProjetoFinanceiro'];
    
    selects.forEach(selectId => {
        const select = document.getElementById(selectId);
        if (!select) return;
        
        select.innerHTML = '<option value="">Selecione um projeto</option>';
        
        projetos.forEach(projeto => {
            const option = document.createElement('option');
            option.value = projeto.id;
            option.textContent = projeto.nome;
            select.appendChild(option);
        });
    });
    
    // Equipe para pré-campo
    const colaboradores = sistema.obterColaboradores();
    const equipeSelect = document.getElementById('equipePreCampo');
    
    if (equipeSelect) {
        equipeSelect.innerHTML = '<option value="">Selecione os colaboradores</option>';
        colaboradores.forEach(colaborador => {
            const option = document.createElement('option');
            option.value = colaborador.id;
            option.textContent = colaborador.nome;
            equipeSelect.appendChild(option);
        });
    }
    
    // Materiais para campo
    const equipamentos = sistema.obterEquipamentos();
    const materiaisSelect = document.getElementById('materialSelecionado');
    
    if (materiaisSelect) {
        materiaisSelect.innerHTML = '<option value="">Selecione um material</option>';
        equipamentos.forEach(equipamento => {
            if (equipamento.quantidadeDisponivel > 0) {
                const option = document.createElement('option');
                option.value = equipamento.id;
                option.textContent = `${equipamento.nome} (${equipamento.quantidadeDisponivel} disponíveis)`;
                materiaisSelect.appendChild(option);
            }
        });
    }
}

// ============================================
// INICIALIZAR MAPA
// ============================================
function initMap() {
    if (document.getElementById('mapaDashboard')) {
        const map = L.map('mapaDashboard').setView([-15.7801, -47.9292], 4);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
        
        // Adicionar marcador de exemplo
        L.marker([-15.7801, -47.9292]).addTo(map)
            .bindPopup('Escritório Principal')
            .openPopup();
    }
}

// ============================================
// SETUP DOS EVENTOS DOS FORMULÁRIOS - COMPLETO
// ============================================
function setupFormEvents() {
    // ===== PROJETOS =====
    document.getElementById('btnNovoProjeto').addEventListener('click', function() {
        openModal('modalNovoProjeto');
    });
    
    document.getElementById('btnSalvarProjeto').addEventListener('click', saveProjeto);
    document.getElementById('btnAtualizarProjeto').addEventListener('click', updateProjeto);
    document.getElementById('btnFecharDetalhes').addEventListener('click', function() {
        document.getElementById('detalhesProjeto').style.display = 'none';
    });
    
    // ===== COLABORADORES =====
    document.getElementById('btnNovoColaborador').addEventListener('click', function() {
        openModal('modalNovoColaborador');
    });
    
    document.getElementById('btnSalvarColaborador').addEventListener('click', saveColaborador);
    
    // ===== EQUIPAMENTOS =====
    document.getElementById('btnNovoEquipamento').addEventListener('click', function() {
        openModal('modalNovoEquipamento');
    });
    
    document.getElementById('btnSalvarEquipamento').addEventListener('click', saveEquipamento);
    
    // ===== PRÉ-CAMPO =====
    document.getElementById('btnSalvarPreCampo').addEventListener('click', savePlanejamentoPreCampo);
    document.getElementById('btnGerarChecklistPDF').addEventListener('click', gerarChecklistPDF);
    
    // ===== EM CAMPO =====
    document.getElementById('btnSalvarCampo').addEventListener('click', saveRegistroCampo);
    document.getElementById('btnCheckIn').addEventListener('click', iniciarCheckIn);
    document.getElementById('btnCheckOut').addEventListener('click', finalizarCheckOut);
    document.getElementById('btnCapturarGPS').addEventListener('click', capturarGPS);
    document.getElementById('kmFinal').addEventListener('input', calculateKMTotal);
    document.getElementById('btnAddGasto').addEventListener('click', function() {
        openModal('modalNovoGasto');
    });
    document.getElementById('btnAddMaterial').addEventListener('click', function() {
        openModal('modalNovoMaterial');
    });
    document.getElementById('btnAdicionarGasto').addEventListener('click', adicionarGasto);
    document.getElementById('btnAdicionarMaterial').addEventListener('click', adicionarMaterial);
    document.getElementById('btnGerarRelatorioCampoPDF').addEventListener('click', gerarRelatorioCampoPDF);
    
    // ===== PÓS-CAMPO =====
    document.getElementById('checkEntregaMaterial').addEventListener('change', function() {
        document.getElementById('comprovanteEntrega').style.display = this.checked ? 'block' : 'none';
    });
    
    document.getElementById('fileComprovante').addEventListener('change', handleComprovanteUpload);
    document.getElementById('btnSalvarEntrega').addEventListener('click', saveEntregaMaterial);
    document.getElementById('btnGerarRelatorioPosPDF').addEventListener('click', gerarRelatorioPosPDF);
    document.getElementById('btnAprovarProjeto').addEventListener('click', aprovarProjeto);
    
    // ===== FINANCEIRO =====
    document.getElementById('btnAplicarFiltroFinanceiro').addEventListener('click', aplicarFiltroFinanceiro);
    
    // ===== RELATÓRIOS =====
    document.getElementById('btnGerarRelatorioFiltro').addEventListener('click', gerarRelatorioFiltrado);
    document.getElementById('btnGerarPDFRelatorio').addEventListener('click', gerarPDFRelatorio);
    
    // ===== BUSCAS =====
    document.getElementById('searchProjetos').addEventListener('input', searchProjetos);
    document.getElementById('searchEquipe').addEventListener('input', searchEquipe);
    document.getElementById('searchMateriais').addEventListener('input', searchMateriais);
    
    // ===== FECHAR MODAIS =====
    document.querySelectorAll('.close, .close-modal').forEach(btn => {
        btn.addEventListener('click', function() {
            const modalId = this.closest('.modal').id;
            closeModal(modalId);
        });
    });
    
    // ===== CARREGAR DADOS DAS ABAS =====
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            setTimeout(() => loadTabData(tabId), 100);
        });
    });
}

// ============================================
// CHECK-IN / CHECK-OUT
// ============================================
function iniciarCheckIn() {
    startTime = new Date();
    document.getElementById('btnCheckIn').disabled = true;
    document.getElementById('btnCheckOut').disabled = false;
    
    tempoTrabalhadoInterval = setInterval(() => {
        const now = new Date();
        const diff = Math.floor((now - startTime) / 1000);
        const hours = Math.floor(diff / 3600).toString().padStart(2, '0');
        const minutes = Math.floor((diff % 3600) / 60).toString().padStart(2, '0');
        const seconds = (diff % 60).toString().padStart(2, '0');
        document.getElementById('tempoTrabalhado').textContent = `${hours}:${minutes}:${seconds}`;
    }, 1000);
    
    sistema.mostrarFeedback('Check-in realizado com sucesso!', 'sucesso');
}

function finalizarCheckOut() {
    clearInterval(tempoTrabalhadoInterval);
    document.getElementById('btnCheckIn').disabled = false;
    document.getElementById('btnCheckOut').disabled = true;
    
    sistema.mostrarFeedback('Check-out realizado com sucesso!', 'sucesso');
}

// ============================================
// CAPTURAR GPS
// ============================================
function capturarGPS() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                currentCoords = { latitude, longitude };
                document.getElementById('coordenadasDisplay').textContent = 
                    `Lat: ${latitude.toFixed(6)}, Lng: ${longitude.toFixed(6)}`;
                sistema.mostrarFeedback('Localização capturada!', 'sucesso');
            },
            (error) => {
                sistema.mostrarFeedback('Erro ao capturar localização: ' + error.message, 'erro');
                document.getElementById('coordenadasDisplay').textContent = 'Erro ao obter GPS';
            },
            { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
        );
    } else {
        sistema.mostrarFeedback('GPS não suportado neste dispositivo!', 'erro');
    }
}

// ============================================
// SALVAR PLANEJAMENTO PRÉ-CAMPO
// ============================================
async function savePlanejamentoPreCampo() {
    const projetoId = document.getElementById('projetoPreCampo').value;
    
    if (!projetoId) {
        sistema.mostrarFeedback('Selecione um projeto!', 'erro');
        return;
    }
    
    // Obter checklist selecionados
    const checklistItems = document.querySelectorAll('input[name="checklistPreCampo"]:checked');
    const checklist = Array.from(checklistItems).map(item => item.value);
    
    // Obter equipe selecionada
    const equipeSelect = document.getElementById('equipePreCampo');
    const equipeSelecionada = Array.from(equipeSelect.selectedOptions).map(opt => opt.value);
    
    const planejamento = {
        projetoId,
        checklist,
        custoPrevisto: parseFloat(document.getElementById('custoPrevisto').value) || 0,
        equipe: equipeSelecionada,
        observacoes: document.getElementById('obsPreCampo').value.trim(),
        dataPlanejamento: new Date().toISOString()
    };
    
    try {
        await sistema.salvarPlanejamentoPreCampo(planejamento);
        
        // Limpar formulário
        document.getElementById('projetoPreCampo').value = '';
        document.querySelectorAll('input[name="checklistPreCampo"]').forEach(cb => cb.checked = false);
        document.getElementById('custoPrevisto').value = '';
        document.getElementById('equipePreCampo').value = '';
        document.getElementById('obsPreCampo').value = '';
        
        // Mostrar histórico
        loadHistoricoPreCampo();
        
        sistema.mostrarFeedback('Planejamento salvo com sucesso!', 'sucesso');
    } catch (error) {
        sistema.mostrarFeedback('Erro ao salvar planejamento!', 'erro');
    }
}

// ============================================
// CARREGAR HISTÓRICO PRÉ-CAMPO
// ============================================
function loadHistoricoPreCampo() {
    const planejamentos = sistema.obterPlanejamentosPreCampo();
    const listaDiv = document.getElementById('listaPlanejamentos');
    
    if (planejamentos.length === 0) {
        document.getElementById('historicoPreCampo').style.display = 'none';
        return;
    }
    
    let html = '<div style="display: grid; gap: 20px;">';
    
    planejamentos.forEach(planejamento => {
        const projeto = sistema.obterProjetoPorId(planejamento.projetoId);
        const data = new Date(planejamento.dataPlanejamento).toLocaleDateString('pt-BR');
        
        html += `
            <div style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                    <h4 style="margin: 0; color: #2E7D32;">${projeto ? projeto.nome : 'Projeto não encontrado'}</h4>
                    <span style="color: #666; font-size: 0.9rem;">${data}</span>
                </div>
                
                <div style="margin-bottom: 15px;">
                    <strong>Checklist Completo:</strong>
                    <ul style="margin-top: 8px; padding-left: 20px;">
                        ${getChecklistHTML(planejamento.checklist)}
                    </ul>
                </div>
                
                ${planejamento.custoPrevisto > 0 ? `
                <div style="margin-bottom: 10px;">
                    <strong>Custo Previsto:</strong> ${formatCurrency(planejamento.custoPrevisto)}
                </div>
                ` : ''}
                
                ${planejamento.observacoes ? `
                <div style="margin-bottom: 10px;">
                    <strong>Observações:</strong>
                    <p style="margin-top: 5px; margin-left: 15px; color: #555;">${planejamento.observacoes}</p>
                </div>
                ` : ''}
                
                <div style="display: flex; gap: 10px; margin-top: 15px;">
                    <button class="btn-action btn-view" onclick="viewPlanejamento('${planejamento.id}')">
                        <i class="fas fa-eye"></i> Ver Detalhes
                    </button>
                    <button class="btn-action btn-info" onclick="gerarPDFPlanejamento('${planejamento.id}')">
                        <i class="fas fa-file-pdf"></i> Gerar PDF
                    </button>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    listaDiv.innerHTML = html;
    document.getElementById('historicoPreCampo').style.display = 'block';
}

function getChecklistHTML(checklist) {
    const itens = {
        'licencas': 'Licenças e Autorizações',
        'metodologia': 'Metodologia de Campo',
        'roteiro': 'Roteiro de Atividades',
        'materiais': 'Materiais e Equipamentos',
        'riscos': 'Análise de Riscos',
        'custos': 'Previsão de Custos',
        'equipe': 'Designação da Equipe'
    };
    
    return checklist.map(item => `<li>${itens[item] || item}</li>`).join('');
}

// ============================================
// GERAR PDF CHECKLIST
// ============================================
function gerarChecklistPDF() {
    const { jsPDF } = window.jspdf;
    
    const projetoId = document.getElementById('projetoPreCampo').value;
    if (!projetoId) {
        sistema.mostrarFeedback('Selecione um projeto!', 'erro');
        return;
    }
    
    const projeto = sistema.obterProjetoPorId(projetoId);
    const checklistItems = document.querySelectorAll('input[name="checklistPreCampo"]:checked');
    
    const pdf = new jsPDF();
    
    // Cabeçalho
    pdf.setFontSize(18);
    pdf.text('Checklist Pré-Campo', 105, 20, { align: 'center' });
    pdf.setFontSize(12);
    pdf.text(`Projeto: ${projeto ? projeto.nome : 'Não informado'}`, 20, 35);
    pdf.text(`Data: ${new Date().toLocaleDateString('pt-BR')}`, 20, 42);
    
    // Linha divisória
    pdf.line(20, 50, 190, 50);
    
    // Checklist
    pdf.setFontSize(14);
    pdf.text('Itens do Checklist:', 20, 65);
    pdf.setFontSize(11);
    
    let y = 75;
    checklistItems.forEach((item, index) => {
        const label = item.nextElementSibling.textContent;
        pdf.text(`${index + 1}. ☐ ${label}`, 25, y);
        y += 10;
    });
    
    // Footer
    pdf.setFontSize(10);
    pdf.text('Sistema Ambiental - Consultoria de Campo', 105, 285, { align: 'center' });
    
    pdf.save(`checklist_pre_campo_${projeto ? projeto.nome.replace(/\s+/g, '_') : 'projeto'}.pdf`);
    sistema.mostrarFeedback('PDF do checklist gerado com sucesso!', 'sucesso');
}

// ============================================
// GERAR PDF PLANEJAMENTO
// ============================================
function gerarPDFPlanejamento(planejamentoId) {
    const { jsPDF } = window.jspdf;
    
    const planejamento = sistema.obterPlanejamentosPreCampo().find(p => p.id === planejamentoId);
    if (!planejamento) return;
    
    const projeto = sistema.obterProjetoPorId(planejamento.projetoId);
    
    const pdf = new jsPDF();
    
    // Cabeçalho
    pdf.setFontSize(18);
    pdf.text('Relatório de Planejamento Pré-Campo', 105, 20, { align: 'center' });
    pdf.setFontSize(12);
    pdf.text(`Projeto: ${projeto ? projeto.nome : 'Não informado'}`, 20, 35);
    pdf.text(`Data: ${new Date(planejamento.dataPlanejamento).toLocaleDateString('pt-BR')}`, 20, 42);
    
    // Linha divisória
    pdf.line(20, 50, 190, 50);
    
    // Checklist
    pdf.setFontSize(14);
    pdf.text('Checklist de Planejamento:', 20, 65);
    pdf.setFontSize(11);
    
    let y = 75;
    const checklistText = getChecklistHTML(planejamento.checklist)
        .replace(/<li>/g, '')
        .replace(/<\/li>/g, '\n')
        .replace(/<ul>|<\/ul>/g, '');
    
    pdf.text(checklistText.split('\n').filter(t => t), 25, y);
    
    // Custo e Observações
    y += 80;
    if (planejamento.custoPrevisto > 0) {
        pdf.text(`Custo Previsto: ${formatCurrency(planejamento.custoPrevisto)}`, 20, y);
        y += 10;
    }
    
    if (planejamento.observacoes) {
        pdf.text('Observações:', 20, y);
        y += 8;
        const observacoesSplit = pdf.splitTextToSize(planejamento.observacoes, 170);
        pdf.text(observacoesSplit, 25, y);
    }
    
    // Footer
    pdf.setFontSize(10);
    pdf.text('Sistema Ambiental - Consultoria de Campo', 105, 285, { align: 'center' });
    
    pdf.save(`planejamento_${projeto ? projeto.nome.replace(/\s+/g, '_') : 'projeto'}.pdf`);
    sistema.mostrarFeedback('PDF do planejamento gerado com sucesso!', 'sucesso');
}

// ============================================
// ADICIONAR GASTO
// ============================================
async function adicionarGasto() {
    const tipo = document.getElementById('tipoGasto').value;
    const valor = parseFloat(document.getElementById('valorGasto').value);
    const descricao = document.getElementById('descGasto').value.trim();
    
    if (!tipo || !valor) {
        sistema.mostrarFeedback('Tipo e valor são obrigatórios!', 'erro');
        return;
    }
    
    // Obter projeto atual da aba campo
    const projetoId = document.getElementById('projetoCampo').value;
    
    const gasto = {
        projetoId,
        tipo,
        valor,
        descricao,
        data: new Date().toISOString()
    };
    
    try {
        await sistema.salvarGasto(gasto);
        
        // Limpar modal
        document.getElementById('tipoGasto').value = 'combustivel';
        document.getElementById('valorGasto').value = '';
        document.getElementById('descGasto').value = '';
        
        closeModal('modalNovoGasto');
        sistema.mostrarFeedback('Gasto adicionado com sucesso!', 'sucesso');
        
        // Atualizar lista de gastos
        loadListaGastos();
    } catch (error) {
        sistema.mostrarFeedback('Erro ao adicionar gasto!', 'erro');
    }
}

// ============================================
// CARREGAR LISTA DE GASTOS
// ============================================
function loadListaGastos() {
    const projetoId = document.getElementById('projetoCampo').value;
    const listaDiv = document.getElementById('listaGastos');
    
    if (!projetoId) {
        listaDiv.innerHTML = '<button id="btnAddGasto" class="btn-add"><i class="fas fa-plus"></i> Adicionar Gasto</button>';
        return;
    }
    
    const gastos = sistema.obterGastosPorProjeto(projetoId);
    
    if (gastos.length === 0) {
        listaDiv.innerHTML = `
            <p style="text-align: center; padding: 20px; color: #999;">
                Nenhum gasto registrado ainda
            </p>
            <button id="btnAddGasto" class="btn-add">
                <i class="fas fa-plus"></i> Adicionar Gasto
            </button>
        `;
        return;
    }
    
    let html = '';
    let total = 0;
    
    gastos.forEach(gasto => {
        total += gasto.valor;
        html += `
            <div class="gasto-item">
                <div class="gasto-info">
                    <strong>${getTipoGastoText(gasto.tipo)}</strong>
                    <span>${gasto.descricao || '-'}</span>
                    <span style="font-size: 0.85rem; color: #666;">
                        ${new Date(gasto.data).toLocaleDateString('pt-BR')}
                    </span>
                </div>
                <div style="text-align: right;">
                    <strong style="color: #2E7D32; font-size: 1.1rem;">${formatCurrency(gasto.valor)}</strong>
                    <button class="btn-action btn-delete" style="margin-top: 5px;" onclick="deleteGasto('${gasto.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    html += `
        <div style="background: #e8f5e9; padding: 15px; border-radius: 8px; margin-top: 15px; text-align: right;">
            <strong>Total de Gastos:</strong> <span style="color: #2E7D32; font-size: 1.2rem;">${formatCurrency(total)}</span>
        </div>
        <button id="btnAddGasto" class="btn-add" style="margin-top: 15px;">
            <i class="fas fa-plus"></i> Adicionar Gasto
        </button>
    `;
    
    listaDiv.innerHTML = html;
    
    // Re-adicionar evento
    document.getElementById('btnAddGasto').addEventListener('click', function() {
        openModal('modalNovoGasto');
    });
}

function getTipoGastoText(tipo) {
    const tipos = {
        'combustivel': 'Combustível',
        'alimentacao': 'Alimentação',
        'hospedagem': 'Hospedagem',
        'pedagio': 'Pedágio',
        'insumos': 'Insumos',
        'imprevistos': 'Imprevistos'
    };
    return tipos[tipo] || tipo;
}

// ============================================
// GERAR RELATÓRIO EM CAMPO PDF
// ============================================
function gerarRelatorioCampoPDF() {
    const { jsPDF } = window.jspdf;
    
    const projetoId = document.getElementById('projetoCampo').value;
    if (!projetoId) {
        sistema.mostrarFeedback('Selecione um projeto!', 'erro');
        return;
    }
    
    const projeto = sistema.obterProjetoPorId(projetoId);
    const registros = sistema.obterRegistroCampoPorProjeto(projetoId);
    const gastos = sistema.obterGastosPorProjeto(projetoId);
    
    const pdf = new jsPDF();
    
    // Cabeçalho
    pdf.setFontSize(18);
    pdf.text('Relatório de Atividades em Campo', 105, 20, { align: 'center' });
    pdf.setFontSize(12);
    pdf.text(`Projeto: ${projeto ? projeto.nome : 'Não informado'}`, 20, 35);
    pdf.text(`Cliente: ${projeto ? projeto.cliente : '-'}`, 20, 42);
    pdf.text(`Período: ${registros.length} registro(s)`, 20, 49);
    
    // Linha divisória
    pdf.line(20, 57, 190, 57);
    
    // Resumo
    let y = 70;
    pdf.setFontSize(14);
    pdf.text('Resumo das Atividades:', 20, y);
    pdf.setFontSize(11);
    y += 10;
    
    pdf.text(`• Registros em Campo: ${registros.length}`, 25, y);
    y += 8;
    pdf.text(`• Gastos Registrados: ${gastos.length}`, 25, y);
    y += 8;
    
    let totalGastos = 0;
    gastos.forEach(g => totalGastos += g.valor);
    pdf.text(`• Total de Gastos: ${formatCurrency(totalGastos)}`, 25, y);
    
    // Detalhamento dos registros
    y += 15;
    pdf.setFontSize(14);
    pdf.text('Detalhamento dos Registros:', 20, y);
    pdf.setFontSize(10);
    y += 10;
    
    registros.forEach((registro, index) => {
        if (y > 250) {
            pdf.addPage();
            y = 30;
        }
        
        pdf.text(`Registro ${index + 1}:`, 20, y);
        y += 6;
        pdf.text(`  Início: ${new Date(registro.dataInicio).toLocaleDateString('pt-BR')}`, 25, y);
        y += 6;
        if (registro.dataFimReal) {
            pdf.text(`  Término: ${new Date(registro.dataFimReal).toLocaleDateString('pt-BR')}`, 25, y);
            y += 6;
        }
        if (registro.obsNaoFinalizado) {
            pdf.text(`  Observação: ${registro.obsNaoFinalizado.substring(0, 80)}...`, 25, y);
            y += 6;
        }
        y += 4;
    });
    
    // Footer
    pdf.setFontSize(10);
    pdf.text('Sistema Ambiental - Consultoria de Campo', 105, 285, { align: 'center' });
    
    pdf.save(`relatorio_campo_${projeto ? projeto.nome.replace(/\s+/g, '_') : 'projeto'}.pdf`);
    sistema.mostrarFeedback('PDF do relatório gerado com sucesso!', 'sucesso');
}

// ============================================
// APLICAR FILTRO FINANCEIRO
// ============================================
function aplicarFiltroFinanceiro() {
    const projetoId = document.getElementById('filtroProjetoFinanceiro').value;
    
    if (projetoId) {
        // Filtrar tabela
        const rows = document.querySelectorAll('#tbodyFinanceiroProjeto tr');
        rows.forEach(row => {
            const projetoCell = row.querySelector('td');
            const projetoNome = projetoCell ? projetoCell.textContent : '';
            const projeto = sistema.obterProjetos().find(p => p.nome.includes(projetoNome));
            
            if (projeto && projeto.id === projetoId) {
                row.style.display = '';
            } else {
                row.style.display = 'none';
            }
        });
        
        sistema.mostrarFeedback('Filtro aplicado com sucesso!', 'sucesso');
    } else {
        // Mostrar todos
        const rows = document.querySelectorAll('#tbodyFinanceiroProjeto tr');
        rows.forEach(row => row.style.display = '');
        sistema.mostrarFeedback('Filtro removido!', 'sucesso');
    }
}

// ============================================
// GERAR RELATÓRIO FILTRADO
// ============================================
function gerarRelatorioFiltrado() {
    const projetoId = document.getElementById('projetoRelatorio').value;
    const dataInicio = document.getElementById('dataInicioRel').value;
    const dataFim = document.getElementById('dataFimRel').value;
    const tipo = document.getElementById('tipoRelatorio').value;
    
    const resultadoDiv = document.getElementById('resultadoRelatorio');
    
    let html = '<div style="background: white; padding: 25px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">';
    
    if (!projetoId && !dataInicio && !dataFim) {
        html += '<p class="text-muted">Selecione pelo menos um filtro para gerar o relatório.</p>';
        resultadoDiv.innerHTML = html + '</div>';
        return;
    }
    
    // Obter dados
    let projetos = projetoId ? [sistema.obterProjetoPorId(projetoId)] : sistema.obterProjetos();
    projetos = projetos.filter(p => p);
    
    html += `<h3 style="color: #2E7D32; margin-bottom: 20px;"><i class="fas fa-file-alt"></i> Relatório Gerado</h3>`;
    
    // Filtros aplicados
    html += '<div style="background: #e3f2fd; padding: 15px; border-radius: 8px; margin-bottom: 25px;">';
    html += '<strong>Filtros Aplicados:</strong><ul style="margin-top: 8px; margin-left: 20px;">';
    
    if (projetoId) {
        const projeto = sistema.obterProjetoPorId(projetoId);
        html += `<li>Projeto: ${projeto ? projeto.nome : 'Não encontrado'}</li>`;
    }
    
    if (dataInicio) {
        html += `<li>Data Início: ${new Date(dataInicio).toLocaleDateString('pt-BR')}</li>`;
    }
    
    if (dataFim) {
        html += `<li>Data Fim: ${new Date(dataFim).toLocaleDateString('pt-BR')}</li>`;
    }
    
    html += `<li>Tipo: ${getTipoRelatorioText(tipo)}</li>`;
    html += '</ul></div>';
    
    // Dados por projeto
    projetos.forEach(projeto => {
        html += `
            <div style="margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #e0e0e0;">
                <h4 style="color: #1976D2; margin-bottom: 15px;">${projeto.nome}</h4>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin-bottom: 15px;">
                    <div><strong>Cliente:</strong> ${projeto.cliente}</div>
                    <div><strong>Orçamento:</strong> ${formatCurrency(projeto.orcamento)}</div>
                    <div><strong>Status:</strong> <span class="status-badge status-${projeto.status}">${getStatusText(projeto.status)}</span></div>
                </div>
        `;
        
        // Dados do projeto
        const registros = sistema.obterRegistroCampoPorProjeto(projeto.id);
        const gastos = sistema.obterGastosPorProjeto(projeto.id);
        const entrega = sistema.obterEntregaPorProjeto(projeto.id);
        const planejamentos = sistema.obterPlanejamentosPorProjeto(projeto.id);
        
        html += `
                <div style="background: #f5f5f5; padding: 15px; border-radius: 8px; margin-top: 15px;">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
                        <div><strong>Planejamentos:</strong> ${planejamentos.length}</div>
                        <div><strong>Registros em Campo:</strong> ${registros.length}</div>
                        <div><strong>Gastos:</strong> ${gastos.length}</div>
                        <div><strong>Material Devolvido:</strong> ${entrega ? '<span style="color: green;">✓ Sim</span>' : '<span style="color: red;">✗ Não</span>'}</div>
                    </div>
                </div>
        `;
        
        // Gastos detalhados
        if (gastos.length > 0 && ['completo', 'financeiro'].includes(tipo)) {
            html += `
                <div style="margin-top: 15px;">
                    <h5 style="color: #2E7D32; margin-bottom: 10px;"><i class="fas fa-receipt"></i> Gastos Detalhados</h5>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 10px;">
            `;
            
            let totalGastos = 0;
            gastos.forEach(gasto => {
                totalGastos += gasto.valor;
                html += `
                    <div style="background: white; padding: 10px; border-radius: 5px; border-left: 4px solid #2E7D32;">
                        <div><strong>${getTipoGastoText(gasto.tipo)}</strong></div>
                        <div>${formatCurrency(gasto.valor)}</div>
                        <div style="font-size: 0.85rem; color: #666;">${gasto.descricao || '-'}</div>
                    </div>
                `;
            });
            
            html += `
                    </div>
                    <div style="background: #e8f5e9; padding: 12px; border-radius: 8px; margin-top: 10px; text-align: right;">
                        <strong>Total de Gastos:</strong> ${formatCurrency(totalGastos)}
                    </div>
                </div>
            `;
        }
        
        html += `</div>`;
    });
    
    html += '</div>';
    resultadoDiv.innerHTML = html;
    
    // Adicionar botão de PDF se houver dados
    if (projetos.length > 0) {
        resultadoDiv.innerHTML += `
            <div style="text-align: center; margin-top: 20px;">
                <button id="btnDownloadPDFRelatorio" class="btn-primary" style="padding: 12px 30px;">
                    <i class="fas fa-file-pdf"></i> Baixar PDF do Relatório
                </button>
            </div>
        `;
        
        document.getElementById('btnDownloadPDFRelatorio').addEventListener('click', gerarPDFRelatorio);
    }
}

function getTipoRelatorioText(tipo) {
    const tipos = {
        'completo': 'Relatório Completo',
        'financeiro': 'Financeiro',
        'operacional': 'Operacional',
        'comparativo': 'Comparativo'
    };
    return tipos[tipo] || tipo;
}

// ============================================
// GERAR PDF RELATÓRIO
// ============================================
function gerarPDFRelatorio() {
    const { jsPDF } = window.jspdf;
    const html2canvas = window.html2canvas;
    
    const resultadoDiv = document.getElementById('resultadoRelatorio');
    if (!resultadoDiv || resultadoDiv.querySelector('.text-muted')) {
        sistema.mostrarFeedback('Gere um relatório primeiro!', 'erro');
        return;
    }
    
    // Criar elemento temporário para o PDF
    const printDiv = document.createElement('div');
    printDiv.innerHTML = resultadoDiv.innerHTML;
    printDiv.style.padding = '20px';
    
    document.body.appendChild(printDiv);
    
    html2canvas(printDiv).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        
        const imgWidth = 190;
        const pageHeight = 295;
        const imgHeight = canvas.height * imgWidth / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
        pdf.save('relatorio_sistema_ambiental.pdf');
        
        document.body.removeChild(printDiv);
        sistema.mostrarFeedback('PDF gerado com sucesso!', 'sucesso');
    }).catch(error => {
        console.error('Erro ao gerar PDF:', error);
        sistema.mostrarFeedback('Erro ao gerar PDF!', 'erro');
    });
}

// ============================================
// FUNÇÕES DE PROJETO
// ============================================
async function saveProjeto() {
    const btnSalvar = document.getElementById('btnSalvarProjeto');
    const btnText = btnSalvar.querySelector('span');
    
    // Desabilitar botão durante salvamento
    btnSalvar.disabled = true;
    btnText.textContent = 'Salvando...';
    
    const nome = document.getElementById('nomeProjeto').value.trim();
    const cliente = document.getElementById('clienteProjeto').value.trim();
    const localizacao = document.getElementById('localizacaoProjeto').value.trim();
    const tipoServico = document.getElementById('tipoServicoProjeto').value;
    const dataInicio = document.getElementById('dataInicioProjeto').value;
    const dataFim = document.getElementById('dataFimProjeto').value;
    const orcamento = document.getElementById('orcamentoProjeto').value;
    
    // Validar campos obrigatórios
    if (!nome) {
        sistema.mostrarFeedback('Por favor, preencha o nome do projeto!', 'erro');
        btnSalvar.disabled = false;
        btnText.textContent = 'Salvar Projeto';
        document.getElementById('nomeProjeto').focus();
        return;
    }
    
    if (!cliente) {
        sistema.mostrarFeedback('Por favor, preencha o cliente!', 'erro');
        btnSalvar.disabled = false;
        btnText.textContent = 'Salvar Projeto';
        document.getElementById('clienteProjeto').focus();
        return;
    }
    
    try {
        const projeto = {
            nome,
            cliente,
            localizacao,
            tipoServico,
            dataInicio: dataInicio || null,
            dataFim: dataFim || null,
            orcamento: parseFloat(orcamento) || 0,
            status: 'planejamento'
        };
        
        await sistema.salvarProjeto(projeto);
        
        // Fechar modal e limpar formulário
        closeModal('modalNovoProjeto');
        document.getElementById('nomeProjeto').value = '';
        document.getElementById('clienteProjeto').value = '';
        document.getElementById('localizacaoProjeto').value = '';
        document.getElementById('orcamentoProjeto').value = '';
        
        // Recarregar dados
        loadProjetos();
        populateSelects();
        
    } catch (error) {
        sistema.mostrarFeedback('Erro ao salvar projeto!', 'erro');
    } finally {
        // Reabilitar botão
        btnSalvar.disabled = false;
        btnText.textContent = 'Salvar Projeto';
    }
}

async function deleteProjeto(id) {
    if (confirm('Tem certeza que deseja excluir este projeto?')) {
        try {
            await sistema.deletarProjeto(id);
            loadProjetos();
            populateSelects();
            
            // Esconder detalhes se estiverem sendo exibidos
            document.getElementById('detalhesProjeto').style.display = 'none';
        } catch (error) {
            sistema.mostrarFeedback('Erro ao excluir projeto!', 'erro');
        }
    }
}

// ============================================
// FUNÇÕES DE COLABORADOR
// ============================================
async function saveColaborador() {
    const nome = document.getElementById('nomeColaborador').value.trim();
    
    if (!nome) {
        sistema.mostrarFeedback('Por favor, preencha o nome do colaborador!', 'erro');
        return;
    }
    
    const colaborador = {
        nome,
        email: document.getElementById('emailColaborador').value.trim(),
        funcao: document.getElementById('funcaoColaborador').value,
        especialidade: document.getElementById('especialidadeColaborador').value.trim(),
        disponibilidade: document.getElementById('disponibilidadeColaborador').checked
    };
    
    try {
        await sistema.salvarColaborador(colaborador);
        closeModal('modalNovoColaborador');
        loadEquipe();
        populateSelects();
    } catch (error) {
        sistema.mostrarFeedback('Erro ao salvar colaborador!', 'erro');
    }
}

async function deleteColaborador(id) {
    if (confirm('Tem certeza que deseja excluir este colaborador?')) {
        try {
            // Simplesmente remover do array
            let colaboradores = sistema.obterColaboradores();
            colaboradores = colaboradores.filter(c => c.id !== id);
            localStorage.setItem('sistema_ambiental_colaboradores', JSON.stringify(colaboradores));
            
            sistema.mostrarFeedback('Colaborador excluído!', 'sucesso');
            loadEquipe();
        } catch (error) {
            sistema.mostrarFeedback('Erro ao excluir colaborador!', 'erro');
        }
    }
}

// ============================================
// FUNÇÕES DE EQUIPAMENTO
// ============================================
async function saveEquipamento() {
    const nome = document.getElementById('nomeEquipamento').value.trim();
    
    if (!nome) {
        sistema.mostrarFeedback('Por favor, preencha o nome do equipamento!', 'erro');
        return;
    }
    
    const equipamento = {
        nome,
        tipo: document.getElementById('tipoEquipamento').value,
        quantidadeTotal: parseInt(document.getElementById('quantidadeTotal').value) || 0,
        status: document.getElementById('statusEquipamento').value,
        observacoes: document.getElementById('obsEquipamento').value.trim()
    };
    
    try {
        await sistema.salvarEquipamento(equipamento);
        closeModal('modalNovoEquipamento');
        loadMateriais();
        populateSelects();
    } catch (error) {
        sistema.mostrarFeedback('Erro ao salvar equipamento!', 'erro');
    }
}

async function deleteEquipamento(id) {
    if (confirm('Tem certeza que deseja excluir este equipamento?')) {
        try {
            // Simplesmente remover do array
            let equipamentos = sistema.obterEquipamentos();
            equipamentos = equipamentos.filter(e => e.id !== id);
            localStorage.setItem('sistema_ambiental_equipamentos', JSON.stringify(equipamentos));
            
            sistema.mostrarFeedback('Equipamento excluído!', 'sucesso');
            loadMateriais();
        } catch (error) {
            sistema.mostrarFeedback('Erro ao excluir equipamento!', 'erro');
        }
    }
}

// ============================================
// FUNÇÕES AUXILIARES
// ============================================
function formatCurrency(value) {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    }).format(value || 0);
}

function calculateKMTotal() {
    const kmInicial = parseFloat(document.getElementById('kmInicial').value) || 0;
    const kmFinal = parseFloat(document.getElementById('kmFinal').value) || 0;
    
    if (kmFinal > kmInicial) {
        const total = kmFinal - kmInicial;
        document.getElementById('kmTotal').textContent = total.toFixed(2);
    } else {
        document.getElementById('kmTotal').textContent = '0';
    }
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

// Fechar modal ao clicar fora
window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

function searchProjetos() {
    const searchTerm = document.getElementById('searchProjetos').value.toLowerCase();
    const rows = document.querySelectorAll('#tbodyProjetos tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const match = Array.from(cells).some(cell => 
            cell.textContent.toLowerCase().includes(searchTerm)
        );
        
        row.style.display = match ? '' : 'none';
    });
}

function searchEquipe() {
    const searchTerm = document.getElementById('searchEquipe').value.toLowerCase();
    const rows = document.querySelectorAll('#tbodyEquipe tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const match = Array.from(cells).some(cell => 
            cell.textContent.toLowerCase().includes(searchTerm)
        );
        
        row.style.display = match ? '' : 'none';
    });
}

function searchMateriais() {
    const searchTerm = document.getElementById('searchMateriais').value.toLowerCase();
    const rows = document.querySelectorAll('#tbodyMateriais tr');
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('td');
        const match = Array.from(cells).some(cell => 
            cell.textContent.toLowerCase().includes(searchTerm)
        );
        
        row.style.display = match ? '' : 'none';
    });
}

function loadTabData(tabId) {
    switch(tabId) {
        case 'dashboard':
            loadDashboardData();
            break;
        case 'projetos':
            loadProjetos();
            break;
        case 'equipe':
            loadEquipe();
            break;
        case 'materiais':
            loadMateriais();
            break;
        case 'financeiro':
            loadFinanceiroPorProjeto();
            populateSelects();
            break;
        case 'pre-campo':
            loadHistoricoPreCampo();
            break;
        case 'campo':
            loadListaGastos();
            break;
    }
}

function loadDashboardData() {
    const projetos = sistema.obterProjetos();
    let totalOrcamento = 0;
    
    projetos.forEach(projeto => {
        totalOrcamento += parseFloat(projeto.orcamento) || 0;
    });
    
    document.getElementById('totalOrcamento').textContent = formatCurrency(totalOrcamento);
    document.getElementById('totalAlertas').textContent = '0';
    
    // Exibir alertas
    displayAlertas([]);
}

function displayAlertas(alertas) {
    const container = document.getElementById('listaAlertas');
    container.innerHTML = '';
    
    if (alertas.length === 0) {
        container.innerHTML = '<p class="text-muted">Nenhum alerta no momento</p>';
        return;
    }
    
    alertas.forEach(alerta => {
        const alertaDiv = document.createElement('div');
        alertaDiv.className = `alerta-item ${alerta.severidade}`;
        
        const iconMap = {
            'alta': 'fas fa-exclamation-triangle',
            'media': 'fas fa-exclamation-circle',
            'baixa': 'fas fa-info-circle'
        };
        
        alertaDiv.innerHTML = `
            <i class="${iconMap[alerta.severidade] || iconMap['baixa']}"></i>
            <div class="alerta-info">
                <h4>${alerta.tipo === 'atraso' ? 'Atraso Detectado' : 'Alerta'}</h4>
                <p>${alerta.mensagem}</p>
            </div>
        `;
        
        container.appendChild(alertaDiv);
    });
}

// Funções placeholder
function editColaborador(id) {
    sistema.mostrarFeedback('Funcionalidade em desenvolvimento!', 'info');
}

function editEquipamento(id) {
    sistema.mostrarFeedback('Funcionalidade em desenvolvimento!', 'info');
}

function adicionarMaterial() {
    sistema.mostrarFeedback('Funcionalidade em desenvolvimento!', 'info');
}

function deleteGasto(id) {
    if (confirm('Tem certeza que deseja excluir este gasto?')) {
        let gastos = sistema.obterGastos();
        gastos = gastos.filter(g => g.id !== id);
        localStorage.setItem('sistema_ambiental_gastos', JSON.stringify(gastos));
        loadListaGastos();
        sistema.mostrarFeedback('Gasto excluído!', 'sucesso');
    }
}

function viewPlanejamento(id) {
    sistema.mostrarFeedback('Visualizando planejamento...', 'sucesso');
}

function loadFinanceiroPorProjeto() {
    const projetos = sistema.obterProjetos();
    const tbody = document.getElementById('tbodyFinanceiroProjeto');
    
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    projetos.forEach(projeto => {
        const registrosCampo = sistema.obterRegistroCampoPorProjeto(projeto.id);
        const gastos = sistema.obterGastosPorProjeto(projeto.id);
        
        let custoReal = 0;
        
        // Soma dos gastos
        gastos.forEach(gasto => {
            custoReal += parseFloat(gasto.valor) || 0;
        });
        
        // Adicionar custo baseado nos registros
        registrosCampo.forEach(registro => {
            custoReal += 50;
        });
        
        const orcamento = parseFloat(projeto.orcamento) || 0;
        const diferenca = custoReal - orcamento;
        const statusClass = diferenca <= 0 ? 'status-campo' : 'status-perigo';
        const statusText = diferenca <= 0 ? 'Dentro do Orçamento' : 'Acima do Orçamento';
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><strong>${projeto.nome}</strong></td>
            <td>${projeto.cliente}</td>
            <td>${formatCurrency(orcamento)}</td>
            <td>${formatCurrency(custoReal)}</td>
            <td><span class="status-badge ${statusClass}">${diferenca >= 0 ? '+' : ''}${formatCurrency(diferenca)}</span></td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td>
                <button class="btn-action btn-view" onclick="viewDetalhesFinanceiros('${projeto.id}')">
                    <i class="fas fa-eye"></i> Detalhes
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
}

function viewDetalhesFinanceiros(projetoId) {
    const projeto = sistema.obterProjetoPorId(projetoId);
    const registros = sistema.obterRegistroCampoPorProjeto(projetoId);
    const entrega = sistema.obterEntregaPorProjeto(projetoId);
    const gastos = sistema.obterGastosPorProjeto(projetoId);
    const planejamentos = sistema.obterPlanejamentosPorProjeto(projetoId);
    
    if (!projeto) return;
    
    const detalhes = `
        <div style="background: white; padding: 20px; border-radius: 10px; margin: 10px;">
            <h3 style="margin-bottom: 15px;">Detalhes Financeiros - ${projeto.nome}</h3>
            <div style="margin-top: 20px;">
                <p><strong>Cliente:</strong> ${projeto.cliente}</p>
                <p><strong>Orçamento Total:</strong> ${formatCurrency(projeto.orcamento)}</p>
                <p><strong>Planejamentos Pré-Campo:</strong> ${planejamentos.length}</p>
                <p><strong>Registros em Campo:</strong> ${registros.length}</p>
                <p><strong>Gastos Registrados:</strong> ${gastos.length}</p>
    `;
    
    if (entrega) {
        detalhes += `
            <p><strong style="color: green;">✓ Material Devolvido</strong></p>
            <p><strong>Data da Entrega:</strong> ${new Date(entrega.dataEntrega).toLocaleDateString('pt-BR')}</p>
        `;
    } else {
        detalhes += `<p><strong style="color: red;">✗ Material não devolvido</strong></p>`;
    }
    
    let totalGastos = 0;
    gastos.forEach(g => totalGastos += g.valor);
    
    detalhes += `
                <p><strong>Total de Gastos:</strong> ${formatCurrency(totalGastos)}</p>
            </div>
        </div>
    `;
    
    sistema.mostrarFeedback(detalhes, 'sucesso');
}

// Funções de Em Campo
async function saveRegistroCampo() {
    const projetoId = document.getElementById('projetoCampo').value;
    const dataInicio = document.getElementById('dataInicioCampo').value;
    const dataFimPrevista = document.getElementById('dataFimPrevista').value;
    
    if (!projetoId) {
        sistema.mostrarFeedback('Selecione um projeto!', 'erro');
        return;
    }
    
    if (!dataInicio) {
        sistema.mostrarFeedback('Informe a data de início do campo!', 'erro');
        return;
    }
    
    if (!dataFimPrevista) {
        sistema.mostrarFeedback('Informe a data prevista de término!', 'erro');
        return;
    }
    
    const dataFimReal = document.getElementById('dataFimReal').value;
    const obsNaoFinalizado = document.getElementById('obsNaoFinalizado').value.trim();
    const finalizadoNoPrazo = !dataFimReal || (new Date(dataFimReal) <= new Date(dataFimPrevista));
    
    const registro = {
        projetoId,
        dataInicio,
        dataFimPrevista,
        dataFimReal: dataFimReal || null,
        finalizadoNoPrazo,
        obsNaoFinalizado: finalizadoNoPrazo ? null : obsNaoFinalizado,
        dataRegistro: document.getElementById('dataCampo').value,
        kmInicial: document.getElementById('kmInicial').value,
        kmFinal: document.getElementById('kmFinal').value,
        combustivel: document.getElementById('combustivelLitros').value,
        coordenadas: document.getElementById('coordenadasDisplay').textContent,
        observacoes: document.getElementById('obsCampo').value
    };
    
    try {
        await sistema.salvarRegistroCampo(registro);
        
        // Limpar formulário
        document.getElementById('dataInicioCampo').value = '';
        document.getElementById('dataFimPrevista').value = '';
        document.getElementById('dataFimReal').value = '';
        document.getElementById('obsNaoFinalizado').value = '';
        
        sistema.mostrarFeedback('Registro salvo com sucesso!', 'sucesso');
        loadHistoricoCampo();
    } catch (error) {
        sistema.mostrarFeedback('Erro ao salvar registro!', 'erro');
    }
}

function loadHistoricoCampo() {
    const registros = sistema.obterRegistrosCampo();
    const listaDiv = document.getElementById('listaRegistrosCampo');
    
    if (registros.length === 0) {
        document.getElementById('historicoCampo').style.display = 'none';
        return;
    }
    
    let html = '<div style="display: grid; gap: 20px;">';
    
    registros.forEach(registro => {
        const projeto = sistema.obterProjetoPorId(registro.projetoId);
        const dataInicio = new Date(registro.dataInicio).toLocaleDateString('pt-BR');
        const dataFim = registro.dataFimReal ? new Date(registro.dataFimReal).toLocaleDateString('pt-BR') : '-';
        
        html += `
            <div style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                    <h4 style="margin: 0; color: #2E7D32;">${projeto ? projeto.nome : 'Projeto não encontrado'}</h4>
                    <span style="color: #666; font-size: 0.9rem;">${dataInicio}</span>
                </div>
                
                <div style="margin-bottom: 10px;">
                    <strong>Período:</strong> ${dataInicio} - ${dataFim}
                </div>
                
                ${registro.obsNaoFinalizado ? `
                <div style="background: #fff3e0; padding: 10px; border-radius: 5px; margin-bottom: 10px;">
                    <strong>Observação:</strong>
                    <p style="margin-top: 5px; margin-left: 15px; color: #e65100;">${registro.obsNaoFinalizado}</p>
                </div>
                ` : ''}
                
                <div style="display: flex; gap: 10px; margin-top: 15px;">
                    <button class="btn-action btn-view" onclick="viewRegistroCampo('${registro.id}')">
                        <i class="fas fa-eye"></i> Ver Detalhes
                    </button>
                    <button class="btn-action btn-info" onclick="gerarPDFRegistro('${registro.id}')">
                        <i class="fas fa-file-pdf"></i> Gerar PDF
                    </button>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    listaDiv.innerHTML = html;
    document.getElementById('historicoCampo').style.display = 'block';
}

function viewRegistroCampo(id) {
    sistema.mostrarFeedback('Visualizando registro...', 'sucesso');
}

function gerarPDFRegistro(id) {
    sistema.mostrarFeedback('Gerando PDF...', 'sucesso');
}

// Funções de Pós-Campo
function handleComprovanteUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
        sistema.mostrarFeedback('Tipo de arquivo inválido. Envie imagem ou PDF.', 'erro');
        event.target.value = '';
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        sistema.mostrarFeedback('Arquivo muito grande. Máximo 5MB.', 'erro');
        event.target.value = '';
        return;
    }
    
    arquivoComprovante = file;
    
    if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('previewComprovante');
            preview.innerHTML = `
                <div class="preview-item">
                    <img src="${e.target.result}" alt="Comprovante">
                    <div class="file-name">${file.name}</div>
                </div>
            `;
        };
        reader.readAsDataURL(file);
    } else {
        document.getElementById('previewComprovante').innerHTML = `
            <div class="preview-item">
                <i class="fas fa-file-pdf" style="font-size: 3rem; color: var(--cor-alerta);"></i>
                <div class="file-name">${file.name}</div>
            </div>
        `;
    }
}

async function saveEntregaMaterial() {
    const projetoId = document.getElementById('projetoPosCampo').value;
    const materialDevolvido = document.getElementById('checkEntregaMaterial').checked;
    
    if (!projetoId) {
        sistema.mostrarFeedback('Selecione um projeto!', 'erro');
        return;
    }
    
    if (!materialDevolvido) {
        sistema.mostrarFeedback('Marque a confirmação de devolução de material!', 'erro');
        return;
    }
    
    let arquivoSalvo = null;
    if (arquivoComprovante) {
        const reader = new FileReader();
        const base64 = await new Promise((resolve) => {
            reader.onload = function(e) {
                resolve(e.target.result);
            };
            reader.readAsDataURL(arquivoComprovante);
        });
        arquivoSalvo = {
            nome: arquivoComprovante.name,
            tipo: arquivoComprovante.type,
            base64: base64
        };
    }
    
    const entrega = {
        projetoId,
        materialDevolvido: true,
        dataEntrega: new Date().toISOString(),
        arquivoComprovante: arquivoSalvo,
        observacoes: null
    };
    
    try {
        await sistema.salvarEntregaMaterial(entrega);
        sistema.mostrarFeedback('Entrega registrada com sucesso!', 'sucesso');
        
        // Limpar formulário
        document.getElementById('checkEntregaMaterial').checked = false;
        document.getElementById('comprovanteEntrega').style.display = 'none';
        document.getElementById('fileComprovante').value = '';
        document.getElementById('previewComprovante').innerHTML = '';
        arquivoComprovante = null;
        
        loadHistoricoPosCampo();
    } catch (error) {
        sistema.mostrarFeedback('Erro ao registrar entrega!', 'erro');
    }
}

function loadHistoricoPosCampo() {
    const entregas = sistema.obterEntregasMaterial();
    const listaDiv = document.getElementById('listaEntregas');
    
    if (entregas.length === 0) {
        document.getElementById('historicoPosCampo').style.display = 'none';
        return;
    }
    
    let html = '<div style="display: grid; gap: 20px;">';
    
    entregas.forEach(entrega => {
        const projeto = sistema.obterProjetoPorId(entrega.projetoId);
        const data = new Date(entrega.dataEntrega).toLocaleDateString('pt-BR');
        
        html += `
            <div style="background: white; padding: 20px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
                <div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 15px;">
                    <h4 style="margin: 0; color: #2E7D32;">${projeto ? projeto.nome : 'Projeto não encontrado'}</h4>
                    <span style="color: #666; font-size: 0.9rem;">${data}</span>
                </div>
                
                <div style="background: #e8f5e9; padding: 15px; border-radius: 8px; margin-bottom: 15px;">
                    <strong style="color: green;">✓ Material Devolvido com Sucesso</strong>
                </div>
                
                ${entrega.arquivoComprovante ? `
                <div style="margin-bottom: 15px;">
                    <strong>Comprovante:</strong> ${entrega.arquivoComprovante.nome}
                </div>
                ` : ''}
                
                <button class="btn-action btn-info" onclick="viewEntrega('${entrega.id}')">
                    <i class="fas fa-eye"></i> Ver Detalhes
                </button>
            </div>
        `;
    });
    
    html += '</div>';
    listaDiv.innerHTML = html;
    document.getElementById('historicoPosCampo').style.display = 'block';
}

function viewEntrega(id) {
    sistema.mostrarFeedback('Visualizando entrega...', 'sucesso');
}

function gerarRelatorioPosPDF() {
    sistema.mostrarFeedback('Gerando PDF...', 'sucesso');
}

function aprovarProjeto() {
    const projetoId = document.getElementById('projetoPosCampo').value;
    if (!projetoId) {
        sistema.mostrarFeedback('Selecione um projeto!', 'erro');
        return;
    }
    
    if (confirm('Deseja aprovar este projeto como concluído?')) {
        // Atualizar status do projeto
        const projeto = sistema.obterProjetoPorId(projetoId);
        if (projeto) {
            projeto.status = 'concluido';
            projeto.updatedAt = new Date().toISOString();
            
            let projetos = sistema.obterProjetos();
            const index = projetos.findIndex(p => p.id === projetoId);
            if (index !== -1) {
                projetos[index] = projeto;
                localStorage.setItem('sistema_ambiental_projetos', JSON.stringify(projetos));
            }
            
            sistema.mostrarFeedback('Projeto aprovado e concluído!', 'sucesso');
            loadProjetos();
        }
    }
}