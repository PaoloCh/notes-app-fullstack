using NotesAPI.Models;

namespace NotesAPI.Interfaces;

public interface INoteRepository
{
    Task<IEnumerable<Note>> GetAllByUserIdAsync(int userId);
    Task<Note?> GetByIdAndUserIdAsync(int id, int userId);
    Task<Note> AddNoteAsync(Note note);
    Task UpdateNoteAsync(Note note);
    Task DeleteNoteAsync(Note note);
}