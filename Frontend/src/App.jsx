
import { useState, useEffect } from 'react'
import './App.css'
import Cabecalho from './Cabecalho.jsx'
import api from './services/api'

function App() {
  const [tarefas, setTarefas] = useState([])

  const [novaTarefa, setNovaTarefa] = useState("")
  const [novaDescricao, setNovaDescricao] = useState("")
  const [novaPrioridade, setNovaPrioridade] = useState("ALTA")

  const [tarefaEditada, setTarefaEditada] = useState("")
  const [descricaoEditada, setDescricaoEditada] = useState("")
  const [prioridadeEditada, setPrioridadeEditada] = useState("ALTA")
  const [statusEditado, setStatusEditado] = useState("PENDENTE")

  const [filtroPrioridade, setFiltroPrioridade] = useState("")
  const [filtroStatus, setFiltroStatus] = useState("")
  const [idEditando, setIdEditando] = useState(null)

  const [notificacao, setNotificacao] = useState(null)

  useEffect(() => {
    api.get('/tarefas')
      .then((resposta) => setTarefas(resposta.data))
      .catch((erro) => {
        console.log("Erro ao buscar tarefas:", erro)
        mostrarNotificacao("erro", "Não foi possível carregar as tarefas.")
      })
  }, [])

  useEffect(() => {
    if (!notificacao) return

    const temporizador = setTimeout(() => {
      setNotificacao(null)
    }, 3000)

    return () => clearTimeout(temporizador)
  }, [notificacao])

  function mostrarNotificacao(tipo, mensagem) {
    setNotificacao({ tipo, mensagem })
  }

  function adicionarTarefa() {
    if (!novaTarefa.trim()) return

    const novaTarefaDTO = {
      titulo: novaTarefa,
      descricao: novaDescricao,
      prioridade: novaPrioridade
    }

    api.post('/tarefas', novaTarefaDTO)
      .then((resposta) => {
        setTarefas((tarefasAtuais) => [...tarefasAtuais, resposta.data])
        setNovaTarefa("")
        setNovaDescricao("")
        setNovaPrioridade("ALTA")

        mostrarNotificacao("sucesso", "Tarefa criada com sucesso!")
      })
      .catch((erro) => {
        console.log("Erro ao cadastrar:", erro)
        mostrarNotificacao("erro", "Não foi possível criar a tarefa.")
      })
  }

  function removerTarefa(id) {
    api.delete(`/tarefas/${id}`)
      .then(() => {
        setTarefas((tarefasAtuais) =>
          tarefasAtuais.filter((tarefa) => tarefa.id !== id)
        )

        mostrarNotificacao("sucesso", "Tarefa excluída com sucesso!")
      })
      .catch((erro) => {
        console.log("Erro ao remover:", erro)
        mostrarNotificacao("erro", "Não foi possível excluir a tarefa.")
      })
  }

  function editarTarefa(id) {
    const tarefa = tarefas.find((tarefa) => tarefa.id === id)

    if (!tarefa) return

    setIdEditando(id)
    setTarefaEditada(tarefa.titulo)
    setDescricaoEditada(tarefa.descricao || "")
    setPrioridadeEditada(tarefa.prioridade)
    setStatusEditado(tarefa.status)
  }

  function salvarTarefa() {
    if (!tarefaEditada.trim()) return

    const tarefaAtualizada = {
      titulo: tarefaEditada,
      descricao: descricaoEditada,
      prioridade: prioridadeEditada,
      status: statusEditado
    }

    api.put(`/tarefas/${idEditando}`, tarefaAtualizada)
      .then((resposta) => {
        setTarefas((tarefasAtuais) =>
          tarefasAtuais.map((tarefa) =>
            tarefa.id === idEditando ? resposta.data : tarefa
          )
        )

        setIdEditando(null)

        mostrarNotificacao("sucesso", "Tarefa atualizada com sucesso!")
      })
      .catch((erro) => {
        console.log("Erro ao atualizar:", erro)
        mostrarNotificacao("erro", "Não foi possível atualizar a tarefa.")
      })
  }

  const tarefasFiltradas = tarefas.filter((tarefa) => {
    return (
      (filtroStatus === "" || tarefa.status === filtroStatus) &&
      (filtroPrioridade === "" || tarefa.prioridade === filtroPrioridade)
    )
  })

  const total = tarefas.length
  const pendentes = tarefas.filter(t => t.status === "PENDENTE").length
  const andamento = tarefas.filter(t => t.status === "EM_ANDAMENTO").length
  const concluidas = tarefas.filter(t => t.status === "CONCLUIDA").length

  function nomeStatus(status) {
    const nomes = {
      PENDENTE: "Pendente",
      EM_ANDAMENTO: "Em andamento",
      CONCLUIDA: "Concluída"
    }

    return nomes[status] || status
  }

  function nomePrioridade(prioridade) {
    const nomes = {
      ALTA: "Alta",
      MEDIA: "Média",
      BAIXA: "Baixa"
    }

    return nomes[prioridade] || prioridade
  }

  return (
    <div className="app-container">

      {notificacao && (
        <div className={`toast toast-${notificacao.tipo}`} role="status">
          <span>
            {notificacao.tipo === "sucesso" ? "✓" : "!"}
          </span>

          {notificacao.mensagem}

          <button
            onClick={() => setNotificacao(null)}
            aria-label="Fechar notificação"
          >
            ×
          </button>
        </div>
      )}

      <Cabecalho nome="Miguel" />

      <main className="dashboard">

        <section className="welcome-section">
          <span className="eyebrow">SEU ESPAÇO DE PRODUTIVIDADE</span>
          <h1>Meu gerenciador de tarefas</h1>
          <p>Organize suas atividades e acompanhe seu progresso.</p>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon purple">▦</span>
            <span className="stat-label">Total de tarefas</span>
            <strong>{total}</strong>
          </div>

          <div className="stat-card">
            <span className="stat-icon orange">◷</span>
            <span className="stat-label">Pendentes</span>
            <strong>{pendentes}</strong>
          </div>

          <div className="stat-card">
            <span className="stat-icon blue">↻</span>
            <span className="stat-label">Em andamento</span>
            <strong>{andamento}</strong>
          </div>

          <div className="stat-card">
            <span className="stat-icon green">✓</span>
            <span className="stat-label">Concluídas</span>
            <strong>{concluidas}</strong>
          </div>
        </section>

        <section className="content-panel">
          <div className="section-heading">
            <div>
              <h2>Adicionar tarefa</h2>
              <p>Preencha as informações da sua nova atividade.</p>
            </div>
          </div>

          <div className="task-form">
            <input
              type="text"
              placeholder="Nome da tarefa"
              value={novaTarefa}
              onChange={(e) => setNovaTarefa(e.target.value)}
            />

            <input
              type="text"
              placeholder="Descrição (opcional)"
              value={novaDescricao}
              onChange={(e) => setNovaDescricao(e.target.value)}
            />

            <select
              value={novaPrioridade}
              onChange={(e) => setNovaPrioridade(e.target.value)}
            >
              <option value="ALTA">Prioridade alta</option>
              <option value="MEDIA">Prioridade média</option>
              <option value="BAIXA">Prioridade baixa</option>
            </select>

            <button className="primary-button" onClick={adicionarTarefa}>
              + Adicionar
            </button>
          </div>
        </section>

        <section className="tasks-section">
          <div className="section-heading tasks-heading">
            <div>
              <h2>Minhas tarefas</h2>
              <p>{tarefasFiltradas.length} atividade(s) encontrada(s)</p>
            </div>

            <div className="filters">
              <select
                value={filtroStatus}
                onChange={(e) => setFiltroStatus(e.target.value)}
              >
                <option value="">Todos os status</option>
                <option value="PENDENTE">Pendente</option>
                <option value="EM_ANDAMENTO">Em andamento</option>
                <option value="CONCLUIDA">Concluída</option>
              </select>

              <select
                value={filtroPrioridade}
                onChange={(e) => setFiltroPrioridade(e.target.value)}
              >
                <option value="">Todas as prioridades</option>
                <option value="ALTA">Alta</option>
                <option value="MEDIA">Média</option>
                <option value="BAIXA">Baixa</option>
              </select>
            </div>
          </div>

          <div className="task-list">
            {tarefasFiltradas.length === 0 ? (
              <div className="empty-state">
                <span>▤</span>
                <h3>Nenhuma tarefa encontrada</h3>
                <p>Adicione uma tarefa ou altere os filtros.</p>
              </div>
            ) : (
              tarefasFiltradas.map((tarefa) => (
                <article
                  className={`task-card task-${tarefa.status.toLowerCase()}`}
                  key={tarefa.id}
                >
                  {tarefa.id === idEditando ? (
                    <div className="edit-form">
                      <input
                        value={tarefaEditada}
                        onChange={(e) => setTarefaEditada(e.target.value)}
                        placeholder="Título"
                      />

                      <input
                        value={descricaoEditada}
                        onChange={(e) => setDescricaoEditada(e.target.value)}
                        placeholder="Descrição"
                      />

                      <select
                        value={prioridadeEditada}
                        onChange={(e) => setPrioridadeEditada(e.target.value)}
                      >
                        <option value="ALTA">Alta</option>
                        <option value="MEDIA">Média</option>
                        <option value="BAIXA">Baixa</option>
                      </select>

                      <select
                        value={statusEditado}
                        onChange={(e) => setStatusEditado(e.target.value)}
                      >
                        <option value="PENDENTE">Pendente</option>
                        <option value="EM_ANDAMENTO">Em andamento</option>
                        <option value="CONCLUIDA">Concluída</option>
                      </select>

                      <div className="task-actions">
                        <button className="primary-button" onClick={salvarTarefa}>
                          Salvar alterações
                        </button>

                        <button
                          className="secondary-button"
                          onClick={() => setIdEditando(null)}
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="task-info">
                        <h3>{tarefa.titulo}</h3>
                        <p>{tarefa.descricao || "Sem descrição"}</p>

                        <div className="task-badges">
                          <span className={`badge priority-${tarefa.prioridade.toLowerCase()}`}>
                            {nomePrioridade(tarefa.prioridade)}
                          </span>

                          <span className={`badge status-${tarefa.status.toLowerCase()}`}>
                            {nomeStatus(tarefa.status)}
                          </span>
                        </div>
                      </div>

                      <div className="task-actions">
                        <button
                          className="secondary-button"
                          onClick={() => editarTarefa(tarefa.id)}
                        >
                          Editar
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => removerTarefa(tarefa.id)}
                        >
                          Excluir
                        </button>
                      </div>
                    </>
                  )}
                </article>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
