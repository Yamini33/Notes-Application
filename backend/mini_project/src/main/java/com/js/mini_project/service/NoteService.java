package com.js.mini_project.service;

import com.js.mini_project.dto.NoteRequest;
import com.js.mini_project.dto.NoteResponse;
import com.js.mini_project.entity.Note;
import com.js.mini_project.entity.User;
import com.js.mini_project.repository.NoteRepository;
import com.js.mini_project.repository.UserRepository;

import org.springframework.stereotype.Service;
 
import java.util.List;
import java.util.stream.Collectors;
 
@Service
public class NoteService {
    private final NoteRepository noteRepository;
    private final UserRepository userRepository;
 
    public NoteService(NoteRepository noteRepository, UserRepository userRepository) {
        this.noteRepository = noteRepository;
        this.userRepository = userRepository;
    }
 
    public NoteResponse addNote(NoteRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
 
        Note note = new Note();
        note.setTitle(request.getTitle());
        note.setContent(request.getContent());
        note.setUser(user);
 
        Note saved = noteRepository.save(note);
        return new NoteResponse(saved.getId(), saved.getTitle(), saved.getContent(), saved.getUser().getId());

    }
 
    public List<NoteResponse> getNotesByUser(Long userId) {
        return noteRepository.findByUserId(userId)
                .stream()
                .map(note -> new NoteResponse(note.getId(),note.getTitle(), note.getContent(), note.getUser().getId()))
                .collect(Collectors.toList());
    }
 
    public void deleteNote(Long noteId) {
        noteRepository.deleteById(noteId);
    }
}