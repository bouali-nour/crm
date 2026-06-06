package com.iteam.crmback.models;

import jakarta.persistence.*; // Hatha lel @Entity, @ManyToOne, @Temporal
import lombok.*;
import java.util.Date; // Hatha lel les dates
import java.util.Set; // Lel relations ManyToMany
import java.util.HashSet; // Lel relations ManyToMany

@Entity
public class Document extends BaseEntity {
    private String filename;
    private String filetype;
    private String filepath;
    @Temporal(TemporalType.DATE)
    private Date uploaddate;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;
}