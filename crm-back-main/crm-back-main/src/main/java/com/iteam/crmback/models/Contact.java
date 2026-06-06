package com.iteam.crmback.models;

import jakarta.persistence.Entity;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(callSuper = true)
public class Contact extends BaseEntity {
    
    private String name;
    private String type;
    private String email;
    private String phonenumber;
    private String company;

    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;
}