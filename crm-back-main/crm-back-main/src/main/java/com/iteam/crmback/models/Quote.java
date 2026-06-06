package com.iteam.crmback.models;

import jakarta.persistence.*; // Hatha lel @Entity, @ManyToOne, @Temporal
import lombok.*;
import java.util.Date; // Hatha lel les dates
import java.util.Set; // Lel relations ManyToMany
import java.util.HashSet; // Lel relations ManyToMany


@Entity
public class Quote extends BaseEntity {
    private String quotenumber;
    @Temporal(TemporalType.DATE)
    private Date issuedate;
    private double amount;
    private String status;

    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;
}