package com.assignment.config;

import com.assignment.handler.AudioHandler;
import com.assignment.service.GeminiService;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.socket.config.annotation.EnableWebSocket;
import org.springframework.web.socket.config.annotation.WebSocketConfigurer;
import org.springframework.web.socket.config.annotation.WebSocketHandlerRegistry;

@Configuration
@EnableWebSocket
public class WebSocketConfig implements WebSocketConfigurer {

    @Override
    public void registerWebSocketHandlers(WebSocketHandlerRegistry registry) {
        // Expose endpoint at ws://localhost:8080/audio-stream
        registry.addHandler(audioHandler(), "/audio-stream")
                .setAllowedOrigins("*"); 
    }

    @Bean
    public AudioHandler audioHandler() {
        return new AudioHandler(new GeminiService());
    }
}