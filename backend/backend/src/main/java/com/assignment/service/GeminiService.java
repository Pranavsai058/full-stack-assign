package com.assignment.service;

import org.springframework.stereotype.Service;

@Service
public class GeminiService {
    
    // In a real app, this would use WebClient to stream data to Google's API
    public String processAudioChunk(byte[] audioData) {
        // Mock processing delay
        try {
            Thread.sleep(50); 
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
        
        // Mock Response
        return "Transcribed chunk (" + audioData.length + " bytes processed)";
    }
}