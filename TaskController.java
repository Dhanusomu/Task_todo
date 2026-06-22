package com.example.taskvalid;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:3000")
public class TaskController {
    private final TaskRepository repo;
    public TaskController(TaskRepository repo){
        this.repo = repo;
    }

    @GetMapping("/show")
    public List<Task> showTask(){
        return repo.findAll();
    }

    @GetMapping("/task")
    public String sayTask() {
        List<Task> all = repo.findAll();
        return all.get(0).getTask();
    }
    @GetMapping("/task/name")
    public String sayName() {
        List<Task> all = repo.findAll();
        return all.get(0).getName();
    }
    @GetMapping("/task/duedate")
    public String sayDuedate() {
        List<Task> all = repo.findAll();
        return all.get(0).getDuedate();
    }

    @PostMapping("/task")
    public String SavTask(@RequestBody Task m){
        repo.save(m);
        return "Task Saved";
    }
}
