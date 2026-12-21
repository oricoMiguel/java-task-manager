package com.taskmanager.task_manager.service;

import java.util.List;

import com.taskmanager.task_manager.dto.TarefaRequestDTO;
import com.taskmanager.task_manager.dto.TarefaResponseDTO;
import com.taskmanager.task_manager.dto.TarefaUpdateDTO;
import com.taskmanager.task_manager.model.Tarefa;
import com.taskmanager.task_manager.repository.TarefaRepository;

import org.springframework.stereotype.Service;

@Service
public class TarefaService {

    private final TarefaRepository tarefaRepository;

    public TarefaService(TarefaRepository tarefaRepository) {
        this.tarefaRepository = tarefaRepository;
    }


    public List<TarefaResponseDTO> listarTarefasDTO() {
        return tarefaRepository.findAll()
        .stream()
        .map(this::converterParaDTO)
        .toList();

    }

    public List<TarefaResponseDTO> buscarPorStatusDTO(String status){
        return tarefaRepository.findByStatus(status)
        .stream()
        .map(this::converterParaDTO)
        .toList();
    }

    public List<TarefaResponseDTO> buscarPorPrioridadeDTO(String prioridade){
        return tarefaRepository.findByPrioridade(prioridade)
        .stream()
        .map(this::converterParaDTO)
        .toList();
    }


    public Tarefa criarTarefa(Tarefa tarefa) {
    if (tarefa.getTitulo() != null && !tarefa.getTitulo().isBlank()
        && tarefa.getDescricao() != null && !tarefa.getDescricao().isBlank()) {

        return tarefaRepository.save(tarefa);

    } else {
        return null;
        }
    }

    public Tarefa atualizarTarefaDTO(Long id, TarefaUpdateDTO dto) {
    Tarefa tarefa = tarefaRepository.findById(id).orElse(null);

    if (tarefa == null) {
        return null;
    }

        tarefa.setTitulo(dto.getTitulo());
        tarefa.setDescricao(dto.getDescricao());
        tarefa.setPrioridade(dto.getPrioridade());
        tarefa.setStatus(dto.getStatus());

        return tarefaRepository.save(tarefa);
    }

    public boolean excluirTarefa(Long id) {
    if (!tarefaRepository.existsById(id)) {
        return false;
    }
        tarefaRepository.deleteById(id);
        return true;
    }


    public Tarefa converterParaEntidade(TarefaRequestDTO dto){
        Tarefa tarefa = new Tarefa();

        tarefa.setTitulo(dto.getTitulo());
        tarefa.setDescricao(dto.getDescricao());
        tarefa.setPrioridade(dto.getPrioridade());
        tarefa.setStatus("PENDENTE");

        return tarefa;
    }

    public TarefaResponseDTO converterParaDTO(Tarefa tarefa) {
        TarefaResponseDTO dto = new TarefaResponseDTO();

        dto.setId(tarefa.getId());
        dto.setTitulo(tarefa.getTitulo());
        dto.setDescricao(tarefa.getDescricao());
        dto.setPrioridade(tarefa.getPrioridade());
        dto.setStatus(tarefa.getStatus());

        return dto;
    }

}
