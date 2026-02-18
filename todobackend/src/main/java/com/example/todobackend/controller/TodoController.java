package com.example.todobackend.controller;

import com.example.todobackend.model.Todo;
import com.example.todobackend.service.TodoService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.lang.NonNull;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/todos")
@CrossOrigin(origins = "http://localhost:3000")
public class TodoController {

    private final TodoService todoService;

    public TodoController(TodoService todoService) {
        this.todoService = todoService;
    }

    // CREATE TODO
    @PostMapping
    public ResponseEntity<Todo> createTodo(@Valid @NonNull @RequestBody Todo todo) {
        return ResponseEntity.ok(todoService.createTodo(todo));
    }

    // GET ALL TODOS OR FILTER BY COMPLETED
    @GetMapping
    public ResponseEntity<List<Todo>> getTodos(
            @RequestParam(required = false) Boolean completed) {
        return ResponseEntity.ok(todoService.getAllTodos(completed));
    }

    // UPDATE TODO
    @PutMapping("/{id}")
    public ResponseEntity<Todo> updateTodo(
            @PathVariable @NonNull Long id,
            @Valid @NonNull @RequestBody Todo todo) {
        return ResponseEntity.ok(todoService.updateTodo(id, todo));
    }

    // DELETE TODO
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTodo(@PathVariable @NonNull Long id) {
        todoService.deleteTodo(id);
        return ResponseEntity.noContent().build();
    }
}
