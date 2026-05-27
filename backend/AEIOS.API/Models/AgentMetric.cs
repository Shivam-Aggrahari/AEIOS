namespace AEIOS.API.Models;

public class AgentMetric
{
    public Guid Id { get; set; }

    public string AgentName { get; set; } = string.Empty;

    public double CpuUsage { get; set; }

    public double MemoryUsage { get; set; }

    public int QueueDepth { get; set; }

    public DateTime Timestamp { get; set; }
}