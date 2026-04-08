using NotesAPI.Models;

namespace NotesAPI.Interfaces;

public interface IUserRepository
{
    Task<User?> GetByUsernameAsync(string username);
    Task<bool> UserExistsAsync(string username);
    Task AddUserAsync(User user);
}