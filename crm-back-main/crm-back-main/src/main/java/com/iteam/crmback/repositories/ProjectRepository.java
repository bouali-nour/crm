package com.iteam.crmback.repositories;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.iteam.crmback.models.Project;
@Repository
public interface ProjectRepository extends JpaRepository<Project, Long> {}