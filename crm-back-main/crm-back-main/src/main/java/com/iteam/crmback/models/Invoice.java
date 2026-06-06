package com.iteam.crmback.models;

import jakarta.persistence.*;
import lombok.*;
import java.util.Date;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Invoice extends BaseEntity {

    private String invoiceNumber;
    
    @Temporal(TemporalType.DATE)
    private Date issueDate;
    
    @Temporal(TemporalType.DATE)
    private Date dueDate;
    
    private double totalAmount;
    private String status; // SENT, PAID, OVERDUE[cite: 1]

    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client; // Lezmek t-sna3 class Client zeda ba3d[cite: 1]
}