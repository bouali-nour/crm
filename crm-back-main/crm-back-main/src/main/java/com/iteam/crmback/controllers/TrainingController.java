package com.iteam.crmback.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iteam.crmback.models.Training;
import com.iteam.crmback.repositories.TrainingRepository;

@RestController
@RequestMapping("/api/trainings")
@CrossOrigin("*")
public class TrainingController {

    @Autowired
    private TrainingRepository trainingRepository;

    @GetMapping
    public List<Training> getAllTrainings() {
        return trainingRepository.findAll();
    }

    @PostMapping
    public Training createTraining(@RequestBody Training training) {
        return trainingRepository.save(training);
    }
}