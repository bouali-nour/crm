package com.iteam.crmback.models;

import jakarta.persistence.*; // Hatha lel @Entity, @ManyToOne, @Temporal
import lombok.*;
import java.util.Date; // Hatha lel les dates
import java.util.Set; // Lel relations ManyToMany
import java.util.HashSet; // Lel relations ManyToMany


@Entity
public class Contract extends BaseEntity {
    private String contractType; // CDD, CDI, SIVP
    @Temporal(TemporalType.DATE)
    private Date startDate;
    @Temporal(TemporalType.DATE)
    private Date endDate;
    private double salary;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;
}