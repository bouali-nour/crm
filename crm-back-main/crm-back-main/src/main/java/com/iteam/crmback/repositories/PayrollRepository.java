package com.iteam.crmback.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.iteam.crmback.models.Payroll;

@Repository
public interface PayrollRepository extends JpaRepository<Payroll, Long> {
}