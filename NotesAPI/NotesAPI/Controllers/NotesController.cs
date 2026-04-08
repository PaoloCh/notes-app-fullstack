using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using NotesAPI.DTO.Request;
using NotesAPI.DTO.Response;
using NotesAPI.Interfaces;
using NotesAPI.Models;

namespace NotesAPI.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class NotesController : ControllerBase
{
    private readonly INoteRepository _noteRepository;

    public NotesController(INoteRepository noteRepository)
    {
        _noteRepository = noteRepository;
    }

    private int GetUserId() => int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)!.Value);
    
    [HttpGet]
    public async Task<IActionResult> GetNotes()
    {
        var notes = await _noteRepository.GetAllByUserIdAsync(GetUserId());
        
        var response = notes.Select(n => new NoteResponseDto 
        {
            Id = n.Id, Title = n.Title, Content = n.Content, Color = n.Color, CreatedAt = n.CreatedAt
        });

        return Ok(response);
    }
    
    [HttpPost]
    public async Task<IActionResult> CreateNote(SaveNoteRequestDto request)
    {
        
        if (string.IsNullOrWhiteSpace(request.Title) || string.IsNullOrWhiteSpace(request.Content))
        {
            return BadRequest(new { message = "El título y el contenido son obligatorios." });
        }
        
        var note = new Note 
        { 
            Title = request.Title, 
            Content = request.Content, 
            Color = request.Color, 
            UserId = GetUserId() 
        };
        
        var createdNote = await _noteRepository.AddNoteAsync(note);

        return Ok(new NoteResponseDto() 
        { 
            Id = createdNote.Id, Title = createdNote.Title, Content = createdNote.Content, Color = createdNote.Color, CreatedAt = createdNote.CreatedAt 
        });
    }
    
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateNote(int id, SaveNoteRequestDto request)
    {
        if (string.IsNullOrWhiteSpace(request.Title) || string.IsNullOrWhiteSpace(request.Content))
        {
            return BadRequest(new { message = "No puedes dejar la nota vacía al editar." });
        }
        
        var note = await _noteRepository.GetByIdAndUserIdAsync(id, GetUserId());
        if (note == null) return NotFound(new { message = "Nota no encontrada." });

        note.Title = request.Title;
        note.Content = request.Content;
        note.Color = request.Color;
        
        await _noteRepository.UpdateNoteAsync(note);
        return Ok(new { message = "Nota actualizada." });
    }
    
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteNote(int id)
    {
        var note = await _noteRepository.GetByIdAndUserIdAsync(id, GetUserId());
        if (note == null) return NotFound(new { message = "Nota no encontrada." });

        await _noteRepository.DeleteNoteAsync(note);
        return NoContent();
    }

}