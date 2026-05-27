namespace AEIOS.API.Models;

public class SystemEvent
{
    public Guid Id { get; set; }

    public string Service { get; set; } = string.Empty;

    public string EventType { get; set; } = string.Empty;

    public string Severity { get; set; } = string.Empty;

    public DateTime Timestamp { get; set; }
}