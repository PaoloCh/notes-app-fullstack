using Microsoft.EntityFrameworkCore;
using NotesAPI.Data;
using NotesAPI.Interfaces;
using NotesAPI.Models;

namespace NotesAPI.Repositories;

public class UserRepository : IUserRepository
{
    private readonly AppDbContext _context;
    
    public UserRepository(AppDbContext context) => _context = context;
    
    public async Task<User?> GetByUsernameAsync(string username) => 
        await _context.Users.FirstOrDefaultAsync(u => u.Username == username);
    
    public async Task<bool> UserExistsAsync(string username) => 
        await _context.Users.AnyAsync(u => u.Username == username);

    public async Task AddUserAsync(User user)
    {
        await _context.Users.AddAsync(user);
        await _context.SaveChangesAsync();
    }
}