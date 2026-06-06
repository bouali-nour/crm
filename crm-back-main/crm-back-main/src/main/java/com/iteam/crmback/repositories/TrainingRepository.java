package com.iteam.crmback.repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.iteam.crmback.models.Training;

@Repository
public interface TrainingRepository extends JpaRepository<Training, Long> {
}