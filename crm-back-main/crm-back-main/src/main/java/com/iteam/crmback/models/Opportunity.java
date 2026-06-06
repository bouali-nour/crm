package com.iteam.crmback.models;

import jakarta.persistence.*;
import lombok.*;
import java.util.Date;

@Entity
@Getter @Setter  // Zid hathi mouhemma barcha
@NoArgsConstructor @AllArgsConstructor // W hathi zeda
public class Opportunity extends BaseEntity {
    private String title;
    private double amount;
    private String status;
    @Temporal(TemporalType.DATE)
    private Date expectedclosedate;

    @ManyToOne
    @JoinColumn(name = "client_id")
    private Client client;
}