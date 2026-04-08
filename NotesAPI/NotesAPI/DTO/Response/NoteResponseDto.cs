namespace NotesAPI.DTO.Response;

public class NoteResponseDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Color { get; set; } = "#FFFF08";
    public DateTime CreatedAt { get; set; }
}