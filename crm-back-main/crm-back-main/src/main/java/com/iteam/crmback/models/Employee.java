package com.iteam.crmback.models;

import java.util.Date;
import java.util.HashSet;
import java.util.Set;

import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Table;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "employees")
@Getter 
@Setter
@NoArgsConstructor
@AllArgsConstructor 
public class Employee extends BaseEntity {
    
    private String firstName;
    private String lastName;
    private String email;
    private String employee;
    private String phonenumber;
    private double baseSalary;
    private String status;

    @Temporal(TemporalType.DATE)
    private Date hireDate;

    // HATHI HIYA EL NA9SA:
    @ManyToMany
    @JoinTable(
      name = "employee_training", 
      joinColumns = @JoinColumn(name = "employee_id"), 
      inverseJoinColumns = @JoinColumn(name = "training_id")
    )
    private Set<Training> trainings = new HashSet<>();
}