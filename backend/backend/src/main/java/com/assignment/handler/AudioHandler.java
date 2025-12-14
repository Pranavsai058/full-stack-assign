package com.assignment.handler;

import com.assignment.service.GeminiService;
import org.springframework.web.socket.BinaryMessage;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.BinaryWebSocketHandler;
import java.io.IOException;

public class AudioHandler extends BinaryWebSocketHandler {

    private final GeminiService geminiService;

    public AudioHandler(GeminiService geminiService) {
        this.geminiService = geminiService;
    }

    @Override
    protected void handleBinaryMessage(WebSocketSession session, BinaryMessage message) {
        try {
            // 1. Receive Audio Chunk (Binary)
            byte[] audioData = message.getPayload().array();

            // 2. Process Audio (Send to Gemini)
            String transcription = geminiService.processAudioChunk(audioData);

            // 3. Send Transcription back to Client (Text)
            if (session.isOpen()) {
                session.sendMessage(new TextMessage(transcription));
            }
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}