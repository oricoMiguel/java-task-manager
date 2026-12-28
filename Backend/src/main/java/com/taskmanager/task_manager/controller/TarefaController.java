package com.taskmanager.task_manager.controller;


import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.PostMapping; 
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.DeleteMapping;
import com.taskmanager.task_manager.dto.TarefaRequestDTO;
import com.taskmanager.task_manager.dto.TarefaResponseDTO;
import com.taskmanager.task_manager.dto.TarefaUpdateDTO;
import com.taskmanager.task_manager.model.Tarefa;
import com.taskmanager.task_manager.service.TarefaService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/tarefas")
public class TarefaController {

    private final TarefaService tarefaService;

    public TarefaController(TarefaService tarefaService) {
        this.tarefaService = tarefaService;
    }

    //Métodos de busca
    @GetMapping
    public List<TarefaResponseDTO> listarTarefas() {
        return tarefaService.listarTarefasDTO();
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<TarefaResponseDTO>> buscarPorStatus(@PathVariable String status){
        return ResponseEntity.ok(tarefaService.buscarPorStatusDTO(status));
    }

        
   @GetMapping("/prioridade/{prioridade}")
    public ResponseEntity<List<TarefaResponseDTO>> buscarPorPrioridade(@PathVariable String prioridade){
        return ResponseEntity.ok(tarefaService.buscarPorPrioridadeDTO(prioridade));
    }

    //indica que esse método recebe requisições POST
    @PostMapping
    public ResponseEntity<Object> criarTarefa(@RequestBody TarefaRequestDTO dto) {

        Tarefa tarefa = tarefaService.converterParaEntidade(dto);

        Tarefa novaTarefa = tarefaService.criarTarefa(tarefa);

        if (novaTarefa == null) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        } else {
            return ResponseEntity.status(HttpStatus.CREATED).body(tarefaService.converterParaDTO(novaTarefa));
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<Object> atualizarTarefa(@PathVariable Long id, @RequestBody TarefaUpdateDTO dto){
        Tarefa tarefaAtualizada = tarefaService.atualizarTarefaDTO(id, dto);
        
        if(tarefaAtualizada == null){
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Tarefa não encontrada");
        }else{
            return ResponseEntity.ok(tarefaService.converterParaDTO(tarefaAtualizada));
        }

    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Object> excluirTarefa(@PathVariable Long id){
        boolean excluida = tarefaService.excluirTarefa(id);

        if(excluida){
            return ResponseEntity.status(HttpStatus.NO_CONTENT).build();
        }
        return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
    }
}