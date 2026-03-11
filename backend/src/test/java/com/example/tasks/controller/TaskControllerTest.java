package com.example.tasks.controller;

import com.example.tasks.model.Task;
import com.example.tasks.service.TaskService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(TaskController.class)
public class TaskControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private TaskService taskService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    public void createTask_WithInvalidTitle_Returns400AndRFC7807() throws Exception {
        Task invalidTask = new Task("", "Desc", 3, LocalDateTime.now().plusDays(1), "Pending");

        mockMvc.perform(post("/api/tasks")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(invalidTask)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.title").value("Bad Request"))
                .andExpect(jsonPath("$.errors[0].field").value("title"));
    }

    @Test
    public void createTask_WithInvalidPriority_Returns400() throws Exception {
        Task invalidTask = new Task("Title", "Desc", 6, LocalDateTime.now().plusDays(1), "Pending");

        mockMvc.perform(post("/api/tasks")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(invalidTask)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors[0].field").value("priority"));
    }

    @Test
    public void createTask_WithPastDueDate_Returns400() throws Exception {
        Task invalidTask = new Task("Title", "Desc", 3, LocalDateTime.now().minusDays(1), "Pending");

        mockMvc.perform(post("/api/tasks")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(invalidTask)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors[0].field").value("dueDate"));
    }

    @Test
    public void getAllTasks_WithFilters_CallsServiceWithFilters() throws Exception {
        mockMvc.perform(get("/api/tasks")
                .param("status", "Completed")
                .param("priority", "1"))
                .andExpect(status().isOk());

        org.mockito.Mockito.verify(taskService).getAllTasks("Completed", 1);
    }
}
