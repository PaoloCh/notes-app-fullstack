using Microsoft.EntityFrameworkCore;
using NotesAPI.Data;
using NotesAPI.Interfaces;
using NotesAPI.Models;

namespace NotesAPI.Repositories;

public class NoteRepository : INoteRepository
{
    private readonly AppDbContext _context;
    
    public NoteRepository(AppDbContext context) => _context = context;
    
    public async Task<IEnumerable<Note>> GetAllByUserIdAsync(int userId) => 
        await _context.Notes.Where(n => n.UserId == userId).ToListAsync();
    
    public async Task<Note?> GetByIdAndUserIdAsync(int id, int userId) => 
        await _context.Notes.FirstOrDefaultAsync(n => n.Id == id && n.UserId == userId);

    public async Task<Note> AddNoteAsync(Note note)
    {
        await _context.Notes.AddAsync(note);
        await _context.SaveChangesAsync();
        return note;
    }
    
    public async Task UpdateNoteAsync(Note note)
    {
        _context.Notes.Update(note);
        await _context.SaveChangesAsync();
    }
    
    public async Task DeleteNoteAsync(Note note)
    {
        _context.Notes.Remove(note);
        await _context.SaveChangesAsync();
    }
}