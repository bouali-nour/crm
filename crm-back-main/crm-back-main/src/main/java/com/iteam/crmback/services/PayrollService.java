package com.iteam.crmback.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.iteam.crmback.models.Payroll;
import com.iteam.crmback.repositories.PayrollRepository;

@Service
public class PayrollService {

    @Autowired
    private PayrollRepository payrollRepository;

    public List<Payroll> getAllPayrolls() {
        return payrollRepository.findAll();
    }

    public Payroll savePayroll(Payroll payroll) {
        // El 7sba el s7iha 7asb el variables mte3ek:
        // netSalary = baseSalary + bonuses + overtimePay - deductions
        double finalNetSalary = payroll.getBaseSalary() + payroll.getBonuses() + payroll.getOvertimePay() - payroll.getDeductions();
        
        payroll.setNetSalary(finalNetSalary);
        payroll.setStatus("PENDING"); // Dima tabda en attente
        
        return payrollRepository.save(payroll);
    }
}