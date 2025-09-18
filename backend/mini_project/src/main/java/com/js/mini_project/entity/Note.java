package com.js.mini_project.entity;


import jakarta.persistence.*;

@Entity
@Table(name = "notes")
public class Note {
 
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
 
    @Column(nullable = true)
    private String title;
 
    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;
 
    // Many notes belong to one user
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
 
    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
 
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
 
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
 
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}