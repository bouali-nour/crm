package com.iteam.crmback.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iteam.crmback.models.LeaveRequest;
import com.iteam.crmback.services.LeaveRequestService;

@RestController
@RequestMapping("/api/leaves")
@CrossOrigin(origins = "http://localhost:4200") // Haka n-hadhrouh mel tawa l-el Angular
public class LeaveRequestController {

    @Autowired
    private LeaveRequestService leaveRequestService;

    @GetMapping
    public List<LeaveRequest> getAll() {
        return leaveRequestService.getAllRequests();
    }

    @PostMapping
    public LeaveRequest create(@RequestBody LeaveRequest request) {
        return leaveRequestService.saveRequest(request);
    }
}