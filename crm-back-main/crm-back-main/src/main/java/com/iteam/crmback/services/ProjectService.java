package com.iteam.crmback.services;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.iteam.crmback.models.Project;
import com.iteam.crmback.repositories.ProjectRepository;
@Service
public class ProjectService {
    @Autowired
    private ProjectRepository projectRepository;

    public List<Project> getAll() { return projectRepository.findAll(); }
    public Project save(Project p) { return projectRepository.save(p); }
    public void delete(Long id) { projectRepository.deleteById(id); }
}