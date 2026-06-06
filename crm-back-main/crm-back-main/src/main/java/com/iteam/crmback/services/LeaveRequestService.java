package com.iteam.crmback.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.iteam.crmback.models.LeaveRequest;
import com.iteam.crmback.repositories.LeaveRequestRepository;

@Service
public class LeaveRequestService {

    @Autowired
    private LeaveRequestRepository leaveRequestRepository;

    public List<LeaveRequest> getAllRequests() {
        return leaveRequestRepository.findAll();
    }

    public LeaveRequest saveRequest(LeaveRequest request) {
        request.setStatus("PENDING"); // Dima ay congé jdid yabda en attente
        return leaveRequestRepository.save(request);
    }
}