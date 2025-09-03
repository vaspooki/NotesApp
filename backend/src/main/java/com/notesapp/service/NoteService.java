package com.notesapp.service;

import com.notesapp.dto.NoteDto;
import com.notesapp.model.Note;
import com.notesapp.repository.NoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class NoteService {
    
    @Autowired
    private NoteRepository noteRepository;
    
    public List<NoteDto> getAllNotes() {
        return noteRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }
    
    public Optional<NoteDto> getNoteById(UUID id) {
        return noteRepository.findById(id)
                .map(this::convertToDto);
    }
    
    public Optional<NoteDto> getNoteByShareId(String shareId) {
        return noteRepository.findByShareId(shareId)
                .map(this::convertToDto);
    }
    
    public NoteDto createNote(NoteDto noteDto) {
        Note note = new Note();
        note.setTitle(noteDto.getTitle());
        note.setContent(noteDto.getContent());
        note.setShared(noteDto.isShared());
        
        Note savedNote = noteRepository.save(note);
        return convertToDto(savedNote);
    }
    
    public Optional<NoteDto> updateNote(UUID id, NoteDto noteDto) {
        return noteRepository.findById(id)
                .map(existingNote -> {
                    existingNote.setTitle(noteDto.getTitle());
                    existingNote.setContent(noteDto.getContent());
                    existingNote.setShared(noteDto.isShared());
                    return convertToDto(noteRepository.save(existingNote));
                });
    }
    
    public boolean deleteNote(UUID id) {
        if (noteRepository.existsById(id)) {
            noteRepository.deleteById(id);
            return true;
        }
        return false;
    }
    
    public Optional<NoteDto> toggleShareStatus(UUID id) {
        return noteRepository.findById(id)
                .map(existingNote -> {
                    existingNote.setShared(!existingNote.isShared());
                    return convertToDto(noteRepository.save(existingNote));
                });
    }
    
    private NoteDto convertToDto(Note note) {
        NoteDto dto = new NoteDto();
        dto.setId(note.getId());
        dto.setTitle(note.getTitle());
        dto.setContent(note.getContent());
        dto.setCreatedAt(note.getCreatedAt());
        dto.setUpdatedAt(note.getUpdatedAt());
        dto.setShareId(note.getShareId());
        dto.setShared(note.isShared());
        return dto;
    }
}
