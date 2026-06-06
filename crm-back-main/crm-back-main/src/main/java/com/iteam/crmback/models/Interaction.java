package com.iteam.crmback.models;

import jakarta.persistence.*; // Hatha lel @Entity, @ManyToOne, @Temporal
import lombok.*;
import java.util.Date; // Hatha lel les dates
import java.util.Set; // Lel relations ManyToMany
import java.util.HashSet; // Lel relations ManyToMany


@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Interaction extends BaseEntity {
    @Temporal(TemporalType.DATE)
    private Date interactiondate;
    private String type;
    private String comment;

    @ManyToOne
    @JoinColumn(name = "contact_id")
    private Contact contact;
}