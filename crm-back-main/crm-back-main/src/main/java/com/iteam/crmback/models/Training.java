package com.iteam.crmback.models;

import java.util.Date;
import java.util.HashSet;
import java.util.Set;

import jakarta.persistence.Entity;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.Temporal;
import jakarta.persistence.TemporalType;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter 
@Setter
@NoArgsConstructor
@AllArgsConstructor 
public class Training extends BaseEntity {

    @Temporal(TemporalType.DATE)
    private Date titleDate;

    @Temporal(TemporalType.DATE)
    private Date startDate;

    @Temporal(TemporalType.DATE)
    private Date endDate;

    private String description;

    @ManyToMany(mappedBy = "trainings") // Hne el esm lezem ykoun nafsou elli fil Employee
    private Set<Employee> employees = new HashSet<>();
}