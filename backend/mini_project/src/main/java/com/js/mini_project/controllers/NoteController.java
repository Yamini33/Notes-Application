//package com.js.mini_project.controllers;
//
//import com.js.mini_project.dto.NoteRequest;
//import com.js.mini_project.dto.NoteResponse;
//import com.js.mini_project.service.NoteService;
//
//import org.springframework.web.bind.annotation.*;
// 
//import java.util.List;
//
//@CrossOrigin(origins = "http://localhost:5173")
//@RestController
//@RequestMapping("/api/notes")
//public class NoteController {
//    private final NoteService noteService;
// 
//    public NoteController(NoteService noteService) {
//        this.noteService = noteService;
//    }
// 
//    @PostMapping
//    public NoteResponse addNote(@RequestBody NoteRequest request) {
//        return noteService.addNote(request);
//    }
// 
//    @GetMapping("/{userId}")
//    public List<NoteResponse> getNotesByUser(@PathVariable Long userId) {
//        return noteService.getNotesByUser(userId);
//    }
// 
//    @DeleteMapping("/{noteId}")
//    public void deleteNote(@PathVariable Long noteId) {
//        noteService.deleteNote(noteId);
//    }
//}
package com.js.mini_project.controllers;

import com.js.mini_project.dto.NoteRequest;
import com.js.mini_project.dto.NoteResponse;
import com.js.mini_project.service.NoteService;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/notes")
public class NoteController {

    @Autowired
    private NoteService noteService;

    @PostMapping
    public ResponseEntity<NoteResponse> addNote(@Valid @RequestBody NoteRequest request) {
        NoteResponse response = noteService.addNote(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<List<NoteResponse>> getNotesByUser(@Valid @PathVariable Long userId) {
        List<NoteResponse> notes = noteService.getNotesByUser(userId);
        return ResponseEntity.ok(notes);
    }

    @DeleteMapping("/{noteId}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long noteId) {
        noteService.deleteNote(noteId);
        return ResponseEntity.noContent().build();
    }
}
