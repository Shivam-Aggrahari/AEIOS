namespace AEIOS.API.DTOs;

public class AgentMetricDto
{
    public string AgentName { get; set; } = string.Empty;

    public double CpuUsage { get; set; }

    public double MemoryUsage { get; set; }

    public int QueueDepth { get; set; }
}