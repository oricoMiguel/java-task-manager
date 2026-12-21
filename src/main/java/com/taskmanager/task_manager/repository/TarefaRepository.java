package com.taskmanager.task_manager.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.taskmanager.task_manager.model.Tarefa; 

import java.util.List;

public interface TarefaRepository extends JpaRepository<Tarefa, Long> {

    //Consulta no BD pelo Status
    List<Tarefa> findByStatus(String status);

    //Consulta no BD pela Prioridade
    List<Tarefa> findByPrioridade(String prioridade);

}