package com.iteam.crmback.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iteam.crmback.models.Client;
import com.iteam.crmback.services.ClientService;

@RestController
@RequestMapping("/api/clients")
@CrossOrigin("*") 
public class ClientController {

    @Autowired
    private ClientService clientService;

    @GetMapping
    public List<Client> getAll() {
        return clientService.getAllClients();
    }

    @PostMapping
    public Client add(@RequestBody Client client) {
        return clientService.saveClient(client);
    }
}