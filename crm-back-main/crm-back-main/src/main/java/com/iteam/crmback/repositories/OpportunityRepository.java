package com.iteam.crmback.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.iteam.crmback.models.Opportunity;

@Repository
public interface OpportunityRepository extends JpaRepository<Opportunity, Long> {
}