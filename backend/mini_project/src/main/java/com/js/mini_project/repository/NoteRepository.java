package com.js.mini_project.repository;

import com.js.mini_project.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
 
import java.util.List;
 
public interface NoteRepository extends JpaRepository<Note, Long> {
    List<Note> findByUserId(Long userId);
}
