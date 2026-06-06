package com.iteam.crmback.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.iteam.crmback.models.Employee;
import com.iteam.crmback.repositories.EmployeeRepository;
@Service
public class EmployeeService {

    @Autowired
    private EmployeeRepository employeeRepository;

    public List<Employee> getAllEmployees() {
        return employeeRepository.findAll();
    }

    public Employee saveEmployee(Employee employee) {
        return employeeRepository.save(employee);
    }

    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }

    public Employee updateEmployee(Long id, Employee details) {
        return employeeRepository.findById(id).map(existingEmployee -> {
            // HNE EL GHALTA EL MOMKNA: 
            // Thabbet: ken el Entity fiha "name" t-7ott setName. 
            // Ken fiha "firstName" t-7ott setFirstName.
            
            // Ena bech n-7ott les noms les plus courants:
            existingEmployee.setFirstName(details.getFirstName()); 
            existingEmployee.setLastName(details.getLastName());
            existingEmployee.setEmail(details.getEmail());
            
            return employeeRepository.save(existingEmployee);
        }).orElse(null); 
    }
}