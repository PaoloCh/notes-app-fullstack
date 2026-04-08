namespace NotesAPI.DTO.Request;

public class SaveNoteRequestDto
{
    public string Title { get; set; } = string.Empty;
    public string Content { get; set; } = string.Empty;
    public string Color { get; set; } = "#FFFF08";
}