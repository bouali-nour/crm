package com.iteam.crmback.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iteam.crmback.models.Payroll;
import com.iteam.crmback.services.PayrollService;

@RestController
@RequestMapping("/api/payrolls")
@CrossOrigin(origins = "http://localhost:4200") // 7ader dima l-el Angular mte3na [cite: 15]
public class PayrollController {

    @Autowired
    private PayrollService payrollService;

    @GetMapping
    public List<Payroll> getAll() {
        return payrollService.getAllPayrolls();
    }

    @PostMapping
    public Payroll create(@RequestBody Payroll payroll) {
        return payrollService.savePayroll(payroll);
    }
}