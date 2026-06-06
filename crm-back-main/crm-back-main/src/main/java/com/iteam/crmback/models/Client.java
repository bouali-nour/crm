package com.iteam.crmback.models;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "clients")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Client extends BaseEntity {

    private String name;
    private String email;
    private String phonenumber;
    private String address;
}