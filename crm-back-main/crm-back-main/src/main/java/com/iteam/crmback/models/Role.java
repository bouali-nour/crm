package com.iteam.crmback.models;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "roles")
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class Role extends BaseEntity {
@Column(length = 60, unique = true, nullable = false)
    private String name; // Masalan: "ROLE_ADMIN" wala "ROLE_EMPLOYEE"
    private String description;
}