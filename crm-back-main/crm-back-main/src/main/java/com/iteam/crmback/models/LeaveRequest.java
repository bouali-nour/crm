package com.iteam.crmback.models;

import jakarta.persistence.*;
import lombok.*;
import java.util.Date;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
public class LeaveRequest extends BaseEntity {

    @Temporal(TemporalType.DATE)
    private Date startDate;
    
    @Temporal(TemporalType.DATE)
    private Date endDate;

    private String leaveType; 
    private String status;    
    private String reason; 
    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;
}